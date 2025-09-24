// src/pages/Dashboard.tsx
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { getJSON, postForm } from "../api";
import {
    Upload,
    Image as IconImage,
    Download,
    Info,
    BarChart3,
    Palette,
    Settings,
    Clock,
    AlertTriangle,
    X,
    Sparkles,
    Folder,
} from "lucide-react";

type ImageItem = {
    id: number;
    original_filename: string;
    processed_filename: string;
    processed_at: string;
    download_url: string; // backend ideally fornece URL absoluta; tratamos relativo também
    preview_url?: string;
};

const PLACEHOLDER_DATA_URI =
"data:image/svg+xml;utf8," +
encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='160'><rect width='100%' height='100%' fill='#1f2937'/><text x='50%' y='50%' fill='#9ca3af' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='14'>Imagem indisponível</text></svg>`
);

/**
 * Normaliza o download_url vindo do backend:
 * - se já for uma URL completa (http/https) devolve como está
 * - se for relativo (começa com "/") junta com VITE_API_URL ou com origin do window
 */
function normalizeUrl(url: string) {
    if (!url) return PLACEHOLDER_DATA_URI;
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
        const base = (import.meta.env.VITE_API_URL as string) || window.location.origin;
    // remove duplicados de barra
    return `${base.replace(/\/$/, "")}/${url.replace(/^\//, "")}`;
}

export default function Dashboard(): JSX.Element {
    const [images, setImages] = useState<ImageItem[]>([]);
    const [selected, setSelected] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const navigate = useNavigate();

    // Buscar histórico de imagens
    const fetchImages = async () => {
        try {
            const res = await getJSON("/dashboard");
            if (!res.ok) {
                if (res.status === 401) {
                    setError("Não autorizado — por favor faça login.");
                    // redireciona para login após curta espera
                    setTimeout(() => navigate("/login"), 600);
                    return;
                }
                setError("Erro ao buscar imagens.");
                return;
            }
            setImages(res.data.images || []);
        } catch (err) {
            console.error("fetchImages error:", err);
            setError("Erro de conexão ao buscar imagens.");
        }
    };

    useEffect(() => {
        fetchImages();
        // cleanup on unmount
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
            // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleDrop = (ev: React.DragEvent) => {
        ev.preventDefault();
        const f = ev.dataTransfer.files?.[0];
        if (f) handleFile(f);
    };

        const handleFile = (f: File) => {
            setSelected(f);
            const url = URL.createObjectURL(f);
            // revoke do anterior (se existir)
            if (preview) URL.revokeObjectURL(preview);
            setPreview(url);
        };

        const handleChoose = () => inputRef.current?.click();

        // Upload + process
        const upload = async () => {
            if (!selected) return;
            setProcessing(true);
            setError(null);

            try {
                const form = new FormData();
                form.append("file", selected);
                const res = await postForm("/process", form);

                if (!res.ok) {
                    // backend pode retornar { error: '...' } ou outra estrutura
                    setError(res.data?.error || res.data?.message || "Erro no processamento");
                    return;
                }

                // backend envia processed_filename e download_url (preferível)
                const download_url = res.data?.download_url || res.data?.processed_filename;
                const newImage: ImageItem = {
                    id: Date.now(),
                    original_filename: selected.name,
                    processed_filename: res.data?.processed_filename || selected.name,
                    processed_at: new Date().toISOString(),
                    download_url: normalizeUrl(download_url),
                };

                setImages((s) => [newImage, ...s]);
                setSelected(null);
                if (preview) {
                    URL.revokeObjectURL(preview);
                    setPreview(null);
                }
            } catch (err) {
                console.error("upload error:", err);
                setError("Erro de conexão no upload.");
            } finally {
                setProcessing(false);
            }
        };

        const handleRemovePreview = () => {
            setSelected(null);
            if (preview) {
                URL.revokeObjectURL(preview);
                setPreview(null);
            }
        };

        // fallback quando image src falha
        const handleImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
            (e.target as HTMLImageElement).src = PLACEHOLDER_DATA_URI;
        };

        return (
            <div className="min-h-screen relative overflow-hidden pb-16">
            {/* background decorativo */}
            <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -left-28 -top-20 w-96 h-96 rounded-full bg-gradient-to-r from-purple-600/30 to-transparent blur-3xl"></div>
            <div className="absolute -right-28 bottom-10 w-80 h-80 rounded-full bg-gradient-to-r from-cyan-500/20 to-transparent blur-3xl"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto p-6">
            {/* Header */}
            <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
            >
            <h1 className="text-4xl md:text-5xl font-extrabold text-white">🎨 Dashboard</h1>
            <p className="text-gray-300 mt-2">Envie uma imagem para remover o fundo. Histórico e downloads ficam aqui.</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Upload area + results */}
            <div className="lg:col-span-2 space-y-6">
            <motion.div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl p-6 border border-white/6 bg-gradient-to-b from-white/2 to-transparent backdrop-blur-md"
            >
            {!preview ? (
                <div className="flex flex-col items-center justify-center gap-6 py-12">
                <div className="p-6 rounded-full bg-white/4">
                <Upload className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-white">Arraste sua imagem ou selecione um arquivo</h3>
                <p className="text-sm text-gray-300">Até 16MB. Formatos: png, jpg, jpeg, webp, gif, bmp.</p>

                <div className="mt-6">
                <button
                onClick={handleChoose}
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-pink-500 shadow-xl text-white hover:scale-105 transition"
                >
                Escolher arquivo
                </button>
                <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => e.target.files && handleFile(e.target.files[0])}
                />
                </div>
                </div>
            ) : (
                <div className="flex flex-col items-center gap-6">
                <div className="w-full max-w-2xl bg-white/5 p-4 rounded-xl flex items-center gap-4">
                <img
                src={preview}
                alt="preview"
                onError={handleImgError}
                className="max-h-44 object-contain rounded"
                />
                <div className="flex-1">
                <div className="font-semibold text-white break-words">{selected?.name}</div>
                <div className="text-sm text-gray-300 mt-1">Pronto para processar</div>
                <div className="mt-4 flex gap-3">
                <button
                onClick={upload}
                disabled={processing}
                className={`px-4 py-2 rounded-lg text-white font-medium shadow ${
                    processing ? "bg-gray-500" : "bg-green-500 hover:scale-105"
                } transition`}
                >
                {processing ? "Processando..." : "Processar imagem"}
                </button>
                <button
                onClick={handleRemovePreview}
                className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/6"
                >
                Cancelar
                </button>
                </div>
                </div>
                </div>
                </div>
            )}

            {error && (
                <div className="mt-4 text-red-400 flex items-center gap-2">
                <AlertTriangle /> <span>{error}</span>
                </div>
            )}
            </motion.div>

            {/* Lista de resultados */}
            <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="space-y-4"
            >
            <h2 className="text-xl font-bold text-white">📂 Resultados recentes</h2>

            {images.length === 0 ? (
                <div className="rounded-xl p-8 bg-white/3 text-center text-gray-300">
                Nenhuma imagem processada ainda — envie sua primeira imagem.
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {images.map((img, i) => (
                    <article
                    key={img.processed_filename}
                    className="flex items-center gap-4 p-4 rounded-xl border border-white/6 bg-white/2"
                    aria-labelledby={`img-title-${i}`}
                    >
                    <div className="w-24 h-16 rounded overflow-hidden bg-gray-800 flex items-center justify-center">
                    <img
                    src={normalizeUrl(img.download_url)}
                    alt={img.original_filename}
                    onError={handleImgError}
                    className="w-full h-full object-cover"
                    />
                    </div>

                    <div className="flex-1 min-w-0">
                    <div id={`img-title-${i}`} className="font-semibold text-white truncate">
                    {img.original_filename}
                    </div>
                    <div className="text-sm text-gray-300 mt-1">
                    {new Date(img.processed_at).toLocaleString()}
                    </div>
                    </div>

                    <div className="flex flex-col gap-2">
                    <a
                    href={normalizeUrl(img.download_url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
                    title="Baixar imagem"
                    >
                    <Download className="w-4 h-4 inline-block mr-2" />
                    Baixar
                    </a>
                    </div>
                    </article>
                ))}
                </div>
            )}
            </motion.section>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
            <div className="rounded-2xl p-6 bg-white/3 border border-white/6">
            <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded bg-white/5">
            <Info className="w-5 h-5" />
            </div>
            <div>
            <div className="font-semibold text-white">Informações</div>
            <div className="text-sm text-gray-300">Limite por arquivo: 16MB • Formatos: png/jpg/webp/gif/bmp</div>
            </div>
            </div>

            <div className="mt-2 space-y-2">
            <div className="text-sm text-white/80">Dicas rápidas</div>
            <ul className="text-sm text-gray-300 list-disc ml-5 mt-2 space-y-1">
            <li>Use imagens com contraste entre sujeito e fundo.</li>
            <li>Fotos maiores demoram mais para processar.</li>
            </ul>
            </div>
            </div>

            <div className="rounded-2xl p-6 bg-white/3 border border-white/6">
            <div className="flex items-center justify-between">
            <div>
            <div className="text-sm text-gray-300">Sessão</div>
            <div className="font-bold text-white text-lg">{images.length} imagens</div>
            </div>
            <div>
            <BarChart3 />
            </div>
            </div>
            </div>
            </aside>
            </div>
            </div>
            </div>
        );
}
