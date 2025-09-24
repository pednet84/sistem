// src/pages/Register.tsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { postJSON } from "../api";
import { Sparkles, User, Mail, Lock, Eye, EyeOff, ArrowRight, AlertTriangle } from "lucide-react";

export default function Register() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ username: "", email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const change = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const { ok, status, data } = await postJSON("/register", form);
            if (ok) {
                navigate("/login");
            } else {
                setError(data?.message || `Erro (${status})`);
            }
        } catch (err) {
            setError("Erro de comunicação com o servidor.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden p-6">
        {/* Ultra Animated Background */}
        <div className="absolute inset-0">
        <div className="absolute top-16 left-16 w-80 h-80 rounded-full bg-gradient-to-r from-cyan-500/20 to-transparent blur-3xl ultra-float"></div>
        <div className="absolute bottom-16 right-16 w-72 h-72 rounded-full bg-gradient-to-r from-purple-500/20 to-transparent blur-3xl ultra-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/4 w-56 h-56 rounded-full bg-gradient-to-r from-pink-500/15 to-transparent blur-3xl pulse-scale"></div>
        </div>

        <motion.form
        onSubmit={submit}
        className="glass-ultra rounded-3xl p-10 w-full max-w-lg relative z-10 overflow-hidden"
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        >
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10 animated-bg"></div>

        <div className="relative z-10">
        {/* Ultra Header */}
        <motion.div
        className="text-center space-y-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        >
        {/* Ultra Logo/Icon */}
        <motion.div
        className="w-20 h-20 mx-auto glass-strong rounded-3xl flex items-center justify-center glow-accent"
        animate={{
            boxShadow: [
                "0 0 20px hsl(var(--accent) / 0.3)",
            "0 0 40px hsl(var(--accent) / 0.5)",
            "0 0 20px hsl(var(--accent) / 0.3)"
            ],
            scale: [1, 1.05, 1]
        }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
        <Sparkles className="w-8 h-8 text-white" />
        </motion.div>

        <div>
        <h2 className="text-4xl font-black gradient-text-primary mb-3">Criar Conta</h2>
        <p className="text-white/70 text-lg leading-relaxed">
        Registre-se e comece sua jornada hoje
        </p>
        </div>
        </motion.div>

        {/* Ultra Form Fields */}
        <motion.div
        className="space-y-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        >
        <div className="space-y-3">
        <label className="block text-white/80 font-bold text-sm">
        <span className="flex items-center gap-2">
        <User className="w-4 h-4" /> Nome de Usuário
        </span>
        </label>
        <motion.input
        name="username"
        value={form.username}
        onChange={change}
        required
        placeholder="Digite seu usuário"
        className="w-full glass-medium rounded-2xl px-6 py-4 text-white placeholder-white/50 border-0 focus:ring-2 focus:ring-cyan-500/50 transition-all duration-300 text-lg font-medium"
        whileFocus={{ scale: 1.02 }}
        data-testid="input-register-username"
        />
        </div>

        <div className="space-y-3">
        <label className="block text-white/80 font-bold text-sm">
        <span className="flex items-center gap-2">
        <Mail className="w-4 h-4" /> Email
        </span>
        </label>
        <motion.input
        name="email"
        value={form.email}
        onChange={change}
        required
        placeholder="seu@email.com"
        type="email"
        className="w-full glass-medium rounded-2xl px-6 py-4 text-white placeholder-white/50 border-0 focus:ring-2 focus:ring-cyan-500/50 transition-all duration-300 text-lg font-medium"
        whileFocus={{ scale: 1.02 }}
        data-testid="input-register-email"
        />
        </div>

        <div className="space-y-3">
        <label className="block text-white/80 font-bold text-sm">
        <span className="flex items-center gap-2">
        <Lock className="w-4 h-4" /> Senha
        </span>
        </label>
        <motion.input
        name="password"
        value={form.password}
        onChange={change}
        required
        placeholder="Digite uma senha segura"
        type="password"
        className="w-full glass-medium rounded-2xl px-6 py-4 text-white placeholder-white/50 border-0 focus:ring-2 focus:ring-cyan-500/50 transition-all duration-300 text-lg font-medium"
        whileFocus={{ scale: 1.02 }}
        data-testid="input-register-password"
        />
        </div>
        </motion.div>

        {/* Ultra Error Display */}
        {error && (
            <motion.div
            className="glass-strong rounded-2xl p-6 border border-red-500/50 mb-6 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            >
            <div className="flex items-center justify-center gap-3">
            <AlertTriangle className="w-6 h-6 text-red-400" />
            <div className="text-red-300 font-semibold">{error}</div>
            </div>
            </motion.div>
        )}

        {/* Ultra Submit Button */}
        <motion.button
        type="submit"
        disabled={loading}
        className={`w-full btn-ultra py-5 text-xl relative overflow-hidden ${
            loading ? 'opacity-70 cursor-not-allowed' : ''
        }`}
        whileHover={!loading ? { scale: 1.02 } : {}}
        whileTap={!loading ? { scale: 0.98 } : {}}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        data-testid="button-register-submit"
        >
        {loading ? (
            <motion.div
            className="flex items-center justify-center gap-3"
            animate={{ opacity: [1, 0.7, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            >
            <motion.div
            className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <ArrowRight className="w-5 h-5" />
            Registrando...
            </motion.div>
        ) : (
            <><ArrowRight className="w-5 h-5" />
            Registrar</>
        )}
        </motion.button>

        {/* Ultra Footer */}
        <motion.div
        className="text-center mt-8 space-y-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        >
        {/* Divider */}
        <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-white/20"></div>
        <span className="text-white/60 text-sm">ou</span>
        <div className="flex-1 h-px bg-white/20"></div>
        </div>

        {/* Login Link */}
        <p className="text-white/70 text-lg">
        Já tem uma conta?{' '}
        <Link
        to="/login"
        className="gradient-text-primary font-bold hover:scale-105 inline-block transition-transform duration-300"
        data-testid="link-login"
        >
        Fazer Login
        </Link>
        </p>

        {/* Back to Home */}
        <Link
        to="/"
        className="glass-light px-6 py-3 rounded-2xl text-white/80 hover:text-white transition-all duration-300 inline-block hover-lift"
        data-testid="link-home"
        >
        ← Voltar ao Início
        </Link>
        </motion.div>
        </div>
        </motion.form>
        </div>
    );
}
