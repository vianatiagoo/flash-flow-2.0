import { useEffect, useState } from "react";
import { CATEGORIES, type Category, type Flashcard } from "../types/flashcard";
import type { FlashcardInput } from "../services/api";

interface FlashcardFormProps {
  editingFlashcard: Flashcard | null;
  onSubmit: (data: FlashcardInput) => Promise<void>;
  onCancelEdit: () => void;
}

export function FlashcardForm({
  editingFlashcard,
  onSubmit,
  onCancelEdit,
}: FlashcardFormProps) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [category, setCategory] = useState<Category>(CATEGORIES[0]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editingFlashcard) {
      setQuestion(editingFlashcard.question);
      setAnswer(editingFlashcard.answer);
      setCategory(editingFlashcard.category);
    } else {
      setQuestion("");
      setAnswer("");
      setCategory(CATEGORIES[0]);
    }
  }, [editingFlashcard]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!question.trim() || !answer.trim()) return;

    setSaving(true);
    try {
      await onSubmit({
        question: question.trim(),
        answer: answer.trim(),
        category,
      });
      if (!editingFlashcard) {
        setQuestion("");
        setAnswer("");
        setCategory(CATEGORIES[0]);
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        border: "1px solid #d1d5db",
        borderRadius: "10px",
        padding: "16px",
        backgroundColor: "#f9fafb",
        color: "#111827",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      <h2 style={{ margin: 0, fontSize: "18px" }}>
        {editingFlashcard ? "Editar flashcard" : "Novo flashcard"}
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        <label htmlFor="question">Pergunta</label>
        <textarea
          id="question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ex: O que é uma closure em JavaScript?"
          required
          rows={2}
          style={{ padding: "8px", borderRadius: "6px", border: "1px solid #9ca3af" }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        <label htmlFor="answer">Resposta</label>
        <textarea
          id="answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Ex: É uma função que lembra do escopo onde foi criada."
          required
          rows={2}
          style={{ padding: "8px", borderRadius: "6px", border: "1px solid #9ca3af" }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        <label htmlFor="category">Categoria</label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
          style={{ padding: "8px", borderRadius: "6px", border: "1px solid #9ca3af" }}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div style={{ display: "flex", gap: "8px" }}>
        <button
          type="submit"
          disabled={saving}
          style={{
            cursor: "pointer",
            padding: "8px 16px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#4f46e5",
            color: "#ffffff",
            fontWeight: 600,
          }}
        >
          {saving ? "Salvando..." : editingFlashcard ? "Salvar alterações" : "Criar flashcard"}
        </button>

        {editingFlashcard && (
          <button
            type="button"
            onClick={onCancelEdit}
            style={{
              cursor: "pointer",
              padding: "8px 16px",
              borderRadius: "6px",
              border: "1px solid #9ca3af",
              backgroundColor: "#ffffff",
              color: "#111827",
            }}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}