// src/pages/Home.tsx
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Sparkles, Palette, Settings, BarChart3, Upload, ArrowRight, Star, Zap, Shield, Lock, Image, Download } from "lucide-react";

export default function Home() {
    return (
        <div className="min-h-screen relative overflow-hidden">
        {/* Ultra Advanced Animated Background */}
        <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-gradient-to-r from-purple-600/30 to-transparent blur-3xl ultra-float"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-gradient-to-r from-cyan-500/30 to-transparent blur-3xl ultra-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-gradient-to-r from-pink-500/20 to-transparent blur-3xl pulse-scale"></div>
        <div className="absolute top-1/4 right-1/4 w-48 h-48 rounded-full bg-gradient-to-r from-indigo-500/25 to-transparent blur-3xl ultra-float" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen p-8">
        {/* Ultra Modern Hero Section */}
        <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="space-y-8"
        >
        {/* Ultra Glassmorphism Hero Card */}
        <motion.div
        className="glass-ultra rounded-3xl p-12 relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 animated-bg"></div>

        <div className="relative z-10 space-y-8">
        {/* Ultra Hero Title with Animation */}
        <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        >
        <motion.h1
        className="text-6xl lg:text-7xl font-black gradient-text-primary mb-4 leading-tight"
        animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        >
        BG Remover Pro
        </motion.h1>

        <motion.div
        className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full mb-6"
        initial={{ width: 0 }}
        animate={{ width: 80 }}
        transition={{ duration: 1, delay: 0.6 }}
        ></motion.div>
        </motion.div>

        {/* Ultra Description */}
        <motion.p
        className="text-xl lg:text-2xl text-white/80 leading-relaxed mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        >
        Remova fundos automaticamente com <span className="gradient-text-primary font-bold">IA avançada</span>.
        Qualidade impressionante, <span className="text-cyan-400 font-bold">ultra rápido</span> e simples.
        </motion.p>

        {/* Ultra Feature Pills */}
        <motion.div
        className="flex flex-wrap gap-3 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        >
        {[
            { icon: <Zap className="w-5 h-5" />, text: "Ultra Rápido" },
            { icon: <Sparkles className="w-5 h-5" />, text: "IA Avançada" },
            { icon: <BarChart3 className="w-5 h-5" />, text: "Qualidade Pro" },
            { icon: <Shield className="w-5 h-5" />, text: "100% Seguro" }
        ].map((feature, i) => (
            <motion.div
            key={i}
            className="glass-medium px-4 py-2 rounded-2xl flex items-center gap-2 text-white/90"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 + (i * 0.1) }}
            whileHover={{ scale: 1.05 }}
            data-testid={`feature-pill-${i}`}
            >
            {feature.icon}
            <span className="font-semibold">{feature.text}</span>
            </motion.div>
        ))}
        </motion.div>

        {/* Ultra CTA Buttons */}
        <motion.div
        className="flex flex-col sm:flex-row gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        >
        <Link
        to="/register"
        className="btn-ultra text-xl px-10 py-5"
        data-testid="button-start"
        >
        <ArrowRight className="w-6 h-6" />
        Começar Agora
        </Link>

        <Link
        to="/dashboard"
        className="glass-strong px-8 py-5 rounded-2xl text-white font-bold hover-lift transition-all duration-300 text-xl flex items-center justify-center gap-3"
        data-testid="link-dashboard"
        >
        <Palette className="w-6 h-6" />
        Dashboard
        </Link>
        </motion.div>
        </div>
        </motion.div>
        </motion.div>

        {/* Ultra Modern Preview Section */}
        <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        className="space-y-8"
        >
        {/* Main Preview Card */}
        <motion.div
        className="glass-ultra rounded-3xl overflow-hidden relative"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        >
        {/* Ultra Animated Header */}
        <div className="relative h-80 animated-bg flex items-center justify-center overflow-hidden">
        {/* Floating Elements */}
        <motion.div
        className="absolute top-10 left-10 w-16 h-16 glass-strong rounded-2xl flex items-center justify-center"
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
        <Palette className="w-6 h-6 text-white" />
        </motion.div>

        <motion.div
        className="absolute top-20 right-16 w-12 h-12 glass-medium rounded-full flex items-center justify-center"
        animate={{ y: [10, -10, 10], rotate: [0, 180, 360] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
        <Sparkles className="w-5 h-5 text-white" />
        </motion.div>

        <motion.div
        className="absolute bottom-16 left-20 w-14 h-14 glass-light rounded-2xl flex items-center justify-center"
        animate={{ x: [-5, 5, -5], y: [5, -5, 5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
        <Upload className="w-6 h-6" />
        </motion.div>

        {/* Central Content */}
        <motion.div
        className="text-center space-y-4"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        >
        <motion.div
        className="w-24 h-24 mx-auto glass-ultra rounded-3xl flex items-center justify-center glow-primary mb-6"
        animate={{
            boxShadow: [
                "0 0 30px hsl(var(--primary) / 0.4)",
            "0 0 60px hsl(var(--primary) / 0.6)",
            "0 0 30px hsl(var(--primary) / 0.4)"
            ],
            scale: [1, 1.1, 1]
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
        <Star className="w-10 h-10 text-white" />
        </motion.div>

        <h3 className="text-3xl font-black gradient-text-primary">Preview & IA</h3>
        <p className="text-white/80 text-lg max-w-sm">Processamento em tempo real com visualização instantânea</p>
        </motion.div>
        </div>

        {/* Ultra Info Section */}
        <motion.div
        className="p-8 glass-medium"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        >
        <div className="grid grid-cols-2 gap-6">
        {[
            { icon: "🖼️", title: "Exemplos", desc: "Galeria de resultados" },
            { icon: "⚙️", title: "API", desc: "Integração simples" },
            { icon: "📂", title: "Histórico", desc: "Suas edições salvas" },
            { icon: "📥", title: "Download", desc: "Formatos múltiplos" }
        ].map((item, i) => (
            <motion.div
            key={i}
            className="text-center space-y-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 + (i * 0.1) }}
            >
            <div className="text-2xl">{item.icon}</div>
            <div className="font-bold text-white">{item.title}</div>
            <div className="text-sm text-white/70">{item.desc}</div>
            </motion.div>
        ))}
        </div>
        </motion.div>
        </motion.div>

        {/* Ultra Stats Cards */}
        <motion.div
        className="grid grid-cols-3 gap-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        >
        {[
            { number: "50M+", label: "Imagens", icon: "🖼️" },
            { number: "99.9%", label: "Precisão", icon: "🎯" },
            { number: "<2s", label: "Velocidade", icon: "⚡" }
        ].map((stat, i) => (
            <motion.div
            key={i}
            className="glass-ultra rounded-2xl p-6 text-center hover-lift"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.8 + (i * 0.1) }}
            whileHover={{ scale: 1.05 }}
            >
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-black gradient-text-primary">{stat.number}</div>
            <div className="text-white/70 text-sm">{stat.label}</div>
            </motion.div>
        ))}
        </motion.div>
        </motion.div>
        </div>
        </div>
    );
}
