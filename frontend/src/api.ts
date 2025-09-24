// src/api.ts
const API_BASE = "http://192.168.1.22:5000"; // sempre use o IP


/**
 * Normaliza a resposta do fetch. Retorna { ok, status, data }.
 * data será JSON (parsed) quando possível, caso contrário será texto.
 */
async function handleResponse(res: Response) {
    const text = await res.text();
    try {
        return { ok: res.ok, status: res.status, data: JSON.parse(text) };
    } catch {
        return { ok: res.ok, status: res.status, data: text };
    }
}

export async function postJSON(path: string, body: any) {
    const res = await fetch(`${API_BASE}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // mantém cookies (essencial para sessão)
    body: JSON.stringify(body),
    });
    return handleResponse(res);
}

export async function getJSON(path: string) {
    const res = await fetch(`${API_BASE}${path}`, {
        credentials: "include",
    });
    return handleResponse(res);
}

export async function postForm(path: string, form: FormData) {
    const res = await fetch(`${API_BASE}${path}`, {
        method: "POST",
        credentials: "include",
        body: form,
    });
    return handleResponse(res);
}
