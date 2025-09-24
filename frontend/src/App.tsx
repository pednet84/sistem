// src/App.tsx
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <BrowserRouter>
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] to-[#1f2937] text-white">
    <header className="w-full border-b border-white/10">
    <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
    <Link to="/" className="flex items-center gap-3">
    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-indigo-500 flex items-center justify-center shadow-lg">🎨</div>
    <span className="font-bold text-xl">BG Remover Pro</span>
    </Link>
    <nav className="space-x-4">
    <Link to="/" className="hover:underline">Home</Link>
    <Link to="/login" className="hover:underline">Login</Link>
    <Link to="/register" className="hover:underline">Registrar</Link>
    <Link to="/dashboard" className="hover:underline">Dashboard</Link>
    </nav>
    </div>
    </header>

    <main className="max-w-7xl mx-auto px-4 py-10">
    <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
    </main>
    </div>
    </BrowserRouter>
  );
}
