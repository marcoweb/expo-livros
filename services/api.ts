// import { Platform } from "react-native"

import { ApiErrorResponse } from "../types/apiErrorResponse";
import { Genero } from "../types/genero";
import { GeneroInput } from "../types/generoInput";
import { HealthResponse } from "../types/healthResponse";
import { Livro } from "../types/livro";
import { LivroInput } from "../types/livroInput";

// const API_BASE_URL = Platform.OS === "android" ?
//     "http://192.168.1.26:3000" :
//     "http://localhost:3000";

const API_BASE_URL = "http://192.168.1.26:3000";

async function request<T>(path: string, init? : RequestInit): Promise<T> {
    const response = await fetch(
        `${API_BASE_URL}${path}`,
        {
            headers : {
                "Content-Type" : "application/json",
                ...(init?.headers ?? {})
            },
            ...init
        },
    );

    if(!response.ok) {
        let mensagem = "Não foi possivel completar a requisição";

        try {
            const data = (await response.json()) as ApiErrorResponse;
            if(typeof data.message === "string") {
                mensagem = data.message;
            }
        } catch {
            // Mantem a mensagem original
        }

        throw new Error(mensagem);
    }

    return (await response.json()) as T;
}

export function getHealth() {
    return request<HealthResponse>("/api/health");
}

export function getGeneros() {
    return request<Genero[]>("/api/generos");
}

export function createGenero(input : GeneroInput) {
    return request<Genero>("/api/generos", {
        method: "POST",
        body: JSON.stringify(input)
    });
}

export function deleteGenero(id: number) {
    return request<void>(`/api/generos/${id}`, {
        method: "DELETE"
    });
}

export function getLivros() {
    return request<Livro[]>("/api/livros");
}

export function createLivro(input: LivroInput) {
    return request<Livro>("/api/livros", {
        method: "POST",
        body: JSON.stringify(input)
    });
}

export function updateLivroStatus(id: number, lido: boolean) {
    return request<Livro>(`/api/livros/${id}/lido`, {
        method: "PATCH",
        body: JSON.stringify({lido})
    });
}

export function deleteLivro(id: number) {
    return request<void>(`/api/livros/${id}`, {
        method: "DELETE"
    });
}