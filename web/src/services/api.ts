import type { Category, Flashcard } from "../types/flashcard";

const API_URL = "http://localhost:3333/flashcards";

export interface FlashcardInput {
  question: string;
  answer: string;
  category: Category;
}

export async function getFlashcards(category?: string): Promise<Flashcard[]> {
  const url = category ? `${API_URL}?category=${encodeURIComponent(category)}` : API_URL;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Erro ao buscar flashcards.");
  }
  return response.json();
}

export async function createFlashcard(data: FlashcardInput): Promise<Flashcard> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Erro ao criar flashcard.");
  }
  return response.json();
}

export async function updateFlashcard(id: string, data: FlashcardInput): Promise<Flashcard> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Erro ao atualizar flashcard.");
  }
  return response.json();
}

export async function deleteFlashcard(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Erro ao deletar flashcard.");
  }
}