import { useState } from "react";
import type { Flashcard } from "../types/flashcard";

const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  JavaScript: { bg: "#fef08a", text: "#854d0e" },
  React: { bg: "#bae6fd", text: "#075985" },
  "Tailwind CSS": { bg: "#99f6e4", text: "#115e59" },
  TypeScript: { bg: "#bfdbfe", text: "#1e3a8a" },
  "Node.js": { bg: "#bbf7d0", text: "#166534" },
};

interface FlashcardItemProps {
  flashcard: Flashcard;
  onEdit: (flashcard: Flashcard) => void;
  onDelete: (id: string) => void;
}

export function FlashcardItem({ flashcard, onEdit, onDelete }: FlashcardItemProps) {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div
      style={{
        border: "1px solid #d1d5db",
        borderRadius: "10px",
        padding: "16px",
        backgroundColor: "#ffffff",
        color: "#111827",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            fontSize: "12px",
            fontWeight: 600,
            padding: "4px 8px",
            borderRadius: "999px",
            backgroundColor: CATEGORY_COLORS[flashcard.category]?.bg ?? "#e0e7ff",
            color: CATEGORY_COLORS[flashcard.category]?.text ?? "#3730a3",
          }}
        >
          {flashcard.category}
        </span>

        <div style={{ display: "flex", gap: "8px" }}>
          <button onClick={() => onEdit(flashcard)} style={{ cursor: "pointer" }}>
            Editar
          </button>
          <button
            onClick={() => onDelete(flashcard.id)}
            style={{ cursor: "pointer", color: "#b91c1c" }}
          >
            Excluir
          </button>
        </div>
      </div>

      <div>
        <p style={{ fontSize: "14px", color: "#6b7280", margin: "0 0 4px" }}>
          {showAnswer ? "Resposta" : "Pergunta"}
        </p>
        <p style={{ fontSize: "16px", fontWeight: 500, margin: 0 }}>
          {showAnswer ? flashcard.answer : flashcard.question}
        </p>
      </div>

      <button
        onClick={() => setShowAnswer((prev) => !prev)}
        style={{
          cursor: "pointer",
          padding: "8px 12px",
          borderRadius: "6px",
          border: "1px solid #9ca3af",
          backgroundColor: "#f9fafb",
          color: "#111827",
        }}
      >
        {showAnswer ? "Ver pergunta" : "Ver resposta"}
      </button>
    </div>
  );
}