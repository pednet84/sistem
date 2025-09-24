import os
import uuid
from datetime import timedelta
from flask import Flask, request, session, send_file, jsonify, url_for
from werkzeug.utils import secure_filename
from carvekit.api.high import HiInterface
from models.database import db, User, ProcessedImage
from flask_cors import CORS

# =========================
# Diretórios base do projeto
# =========================
BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")
PROCESSED_FOLDER = os.path.join(BASE_DIR, "processed")

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(PROCESSED_FOLDER, exist_ok=True)

# =========================
# Inicialização do app Flask
# =========================
app = Flask(__name__)

# Habilita CORS com cookies (essencial p/ login cross-origin)
# OBS: especifique aqui as origens que você usa (dev + IP)
CORS(app, supports_credentials=True, origins=[
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://192.168.1.22:5173",
    "http://0.0.0.0:5173"
])


# Chave secreta
app.secret_key = os.environ.get("SESSION_SECRET") or "your-super-secret-key-change-this-in-production"

# Configuração do banco de dados
database_url = os.environ.get("DATABASE_URL") or "postgresql://pedro:2009Piter%40@localhost:5432/bg_remover"
app.config["SQLALCHEMY_DATABASE_URI"] = database_url
app.config["SQLALCHEMY_ENGINE_OPTIONS"] = {"pool_recycle": 300, "pool_pre_ping": True}

# =========================
# Configurações de sessão e cookies (para cross-origin dev/mobile)
# =========================
# Sessão permanente por 7 dias (ajuste se quiser)
app.config["PERMANENT_SESSION_LIFETIME"] = timedelta(days=7)

# Cookie compatível com cross-site (necessário SameSite=None)
# NOTE: em produção com HTTPS coloque SESSION_COOKIE_SECURE = True
# Configurações de sessão (para cross-origin)
app.config.update(
    SESSION_COOKIE_SAMESITE="Lax",   # funciona tanto local quanto mobile em HTTP
    SESSION_COOKIE_SECURE=False,     # mantenha False em dev
    SESSION_COOKIE_DOMAIN=None       # deixa o navegador assumir o domínio correto
)
# =========================
# Configuração de uploads
# =========================
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["PROCESSED_FOLDER"] = PROCESSED_FOLDER
app.config["MAX_CONTENT_LENGTH"] = 16 * 1024 * 1024  # 16MB

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "gif", "bmp", "webp"}

# Inicializa SQLAlchemy
db.init_app(app)

# =========================
# Inicializa CarveKit (HiInterface otimizado p/ CPU)
# =========================
bg_processor = HiInterface(
    object_type="object",
    batch_size_seg=1,
    batch_size_matting=1,
    seg_mask_size=640,
    matting_mask_size=1024,
    trimap_prob_threshold=231,
    trimap_dilation=30,
    trimap_erosion_iters=5,
    device="cpu",
)

# =========================
# Funções auxiliares
# =========================
def allowed_file(filename: str) -> bool:
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


def remove_background(input_path: str, output_path: str) -> str:
    """Remove o fundo da imagem com CarveKit (retorna output_path)."""
    result = bg_processor([input_path])
    if result:
        img = result[0]
        img.save(output_path, format="PNG")
    return output_path

# =========================
# Rotas
# =========================
@app.route("/login", methods=["POST"])
def login():
    # espera JSON { username, password }
    if not request.is_json:
        return jsonify({"success": False, "message": "Formato inválido, esperado JSON."}), 400

    data = request.get_json()
    username = data.get("username")
    password = data.get("password")

    if not username or not password:
        return jsonify({"success": False, "message": "Usuário e senha são obrigatórios."}), 400

    user = db.session.query(User).filter_by(username=username).first()

    if user and user.check_password(password):
        session.permanent = True  # usa PERMANENT_SESSION_LIFETIME
        session["user_id"] = user.id
        session["username"] = user.username
        return jsonify({"success": True, "message": "Login realizado com sucesso!"}), 200
    else:
        return jsonify({"success": False, "message": "Usuário ou senha incorretos!"}), 401


@app.route("/register", methods=["POST"])
def register():
    if not request.is_json:
        return jsonify({"success": False, "message": "Formato inválido, esperado JSON."}), 400

    data = request.get_json()
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    if not username or not email or not password:
        return jsonify({"success": False, "message": "Todos os campos são obrigatórios."}), 400

    if db.session.query(User).filter_by(username=username).first():
        return jsonify({"success": False, "message": "Usuário já existe!"}), 400

    if db.session.query(User).filter_by(email=email).first():
        return jsonify({"success": False, "message": "Email já cadastrado!"}), 400

    user = User(username=username, email=email, password_hash="")
    user.set_password(password)

    db.session.add(user)
    db.session.commit()

    return jsonify({"success": True, "message": "Registro realizado com sucesso!"}), 201


@app.route("/logout", methods=["POST", "GET"])
def logout():
    session.clear()
    return jsonify({"success": True, "message": "Logout realizado com sucesso!"}), 200


@app.route("/dashboard", methods=["GET"])
def dashboard():
    if "user_id" not in session:
        return jsonify({"error": "Não autorizado"}), 401

    user_images = (
        db.session.query(ProcessedImage)
        .filter_by(user_id=session["user_id"])
        .order_by(ProcessedImage.processed_at.desc())
        .all()
    )

    images_data = [
        {
            "id": img.id,
            "original_filename": img.original_filename,
            "processed_filename": img.processed_filename,
            "processed_at": img.processed_at.isoformat(),
            "download_url": url_for("download_image", filename=img.processed_filename, _external=True),
        }
        for img in user_images
    ]

    return jsonify({"images": images_data})


@app.route("/process", methods=["POST"])
def process_image():
    if "user_id" not in session:
        return jsonify({"error": "Não autorizado"}), 401

    if "file" not in request.files:
        return jsonify({"error": "Nenhum arquivo selecionado"}), 400

    file = request.files["file"]

    if file.filename == "":
        return jsonify({"error": "Nenhum arquivo selecionado"}), 400

    if file and allowed_file(file.filename):
        try:
            # extensão original do arquivo
            file_extension = file.filename.rsplit(".", 1)[1].lower()

            # contador incremental por usuário
            last_img = (
                db.session.query(ProcessedImage)
                .filter_by(user_id=session["user_id"])
                .order_by(ProcessedImage.id.desc())
                .first()
            )
            count = (last_img.id if last_img else 0) + 1

            # cria nomes padronizados
            original_filename = f"bgremover_{count}.{file_extension}"
            input_filename = f"{uuid.uuid4()}_original.{file_extension}"
            output_filename = f"bgremover_{count}_processed.png"

            input_path = os.path.join(app.config["UPLOAD_FOLDER"], input_filename)
            output_path = os.path.join(app.config["PROCESSED_FOLDER"], output_filename)

            # salva e processa
            file.save(input_path)
            remove_background(input_path, output_path)

            # salva no banco
            processed_image = ProcessedImage(
                user_id=session["user_id"],
                original_filename=original_filename,   # 🔥 nome padronizado
                processed_filename=output_filename,
                file_path=output_path,
            )
            db.session.add(processed_image)
            db.session.commit()

            # remove original
            try:
                os.remove(input_path)
            except Exception:
                pass

            return (
                jsonify(
                    {
                        "success": True,
                        "processed_filename": output_filename,
                        "download_url": url_for("download_image", filename=output_filename, _external=True),
                    }
                ),
                201,
            )

        except Exception as e:
            return jsonify({"error": f"Erro ao processar imagem: {str(e)}"}), 500

    return jsonify({"error": "Tipo de arquivo não permitido"}), 400


@app.route("/download/<filename>", methods=["GET"])
def download_image(filename):
    if "user_id" not in session:
        return jsonify({"error": "Não autorizado"}), 401

    file_path = os.path.join(app.config["PROCESSED_FOLDER"], filename)

    if os.path.exists(file_path):
        return send_file(file_path, as_attachment=True)
    else:
        return jsonify({"error": "Arquivo não encontrado"}), 404

@app.route("/media/<filename>")
def media(filename):
    if "user_id" not in session:
        return jsonify({"error": "Não autorizado"}), 401

    file_path = os.path.join(app.config["PROCESSED_FOLDER"], filename)
    if os.path.exists(file_path):
        return send_file(file_path, mimetype="image/png")
    else:
        return jsonify({"error": "Arquivo não encontrado"}), 404



# =========================
# Inicialização do banco
# =========================
with app.app_context():
    try:
        db.create_all()
        print("Database tables created successfully!")
    except Exception as e:
        print(f"Error creating database tables: {e}")
        print("Make sure DATABASE_URL environment variable is set correctly")


if __name__ == "__main__":
    # DEBUG True em dev, mas não em produção
    app.run(host="0.0.0.0", port=5000, debug=True)
