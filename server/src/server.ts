import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import crypto from "node:crypto";
import { z } from "zod";
import { db } from "./database/sqlite";
import { CATEGORIES } from "./constants/categories";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3333;

app.use(cors());
app.use(express.json());

// Regras de validação com Zod
const flashcardSchema = z.object({
  question: z.string().trim().min(1, "A pergunta é obrigatória."),
  answer: z.string().trim().min(1, "A resposta é obrigatória."),
  category: z.enum(CATEGORIES, {
    message: "Categoria inválida.",
  }),
});

// 1. Listar todos os flashcards (GET /flashcards)
app.get("/flashcards", (req, res) => {
  const { category } = req.query;

  if (typeof category === "string" && category.trim() !== "") {
    const flashcards = db
      .prepare("SELECT * FROM flashcards WHERE category = ? ORDER BY created_at DESC")
      .all(category);
    return res.json(flashcards);
  }

  const flashcards = db
    .prepare("SELECT * FROM flashcards ORDER BY created_at DESC")
    .all();

  return res.json(flashcards);
});

// 2. Criar um flashcard (POST /flashcards)
app.post("/flashcards", (req, res) => {
  const parsed = flashcardSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      error: "Dados inválidos.",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const { question, answer, category } = parsed.data;
  const id = crypto.randomUUID();
  const created_at = new Date().toISOString();

  db.prepare(
    "INSERT INTO flashcards (id, question, answer, category, created_at) VALUES (?, ?, ?, ?, ?)"
  ).run(id, question, answer, category, created_at);

  return res.status(201).json({
    id,
    question,
    answer,
    category,
    created_at,
  });
});

// 3. Editar um flashcard (PUT /flashcards/:id)
app.put("/flashcards/:id", (req, res) => {
  const { id } = req.params;

  const existing = db.prepare("SELECT * FROM flashcards WHERE id = ?").get(id);
  if (!existing) {
    return res.status(404).json({ error: "Flashcard não encontrado." });
  }

  const parsed = flashcardSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Dados inválidos.",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const { question, answer, category } = parsed.data;

  db.prepare(
    "UPDATE flashcards SET question = ?, answer = ?, category = ? WHERE id = ?"
  ).run(question, answer, category, id);

  const updated = db.prepare("SELECT * FROM flashcards WHERE id = ?").get(id);
  return res.json(updated);
});

// 4. Deletar um flashcard (DELETE /flashcards/:id)
app.delete("/flashcards/:id", (req, res) => {
  const { id } = req.params;

  const result = db.prepare("DELETE FROM flashcards WHERE id = ?").run(id);

  if (result.changes === 0) {
    return res.status(404).json({ error: "Flashcard não encontrado." });
  }

  return res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});