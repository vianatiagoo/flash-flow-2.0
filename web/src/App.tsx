import { useEffect, useState } from "react";
import { FlashcardForm } from "./components/FlashcardForm";
import { FlashcardItem } from "./components/FlashcardItem";
import {
  createFlashcard,
  deleteFlashcard,
  getFlashcards,
  updateFlashcard,
  type FlashcardInput,
} from "./services/api";
import { CATEGORIES, type Flashcard } from "./types/flashcard";

export function App() {
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [editingFlashcard, setEditingFlashcard] = useState<Flashcard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadFlashcards(category?: string) {
    setLoading(true);
    setError(null);
    try {
      const data = await getFlashcards(category);
      setFlashcards(data);
    } catch {
      setError("Não foi possível carregar os flashcards. Verifique se o servidor está rodando.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFlashcards(selectedCategory || undefined);
  }, [selectedCategory]);

  async function handleSubmit(data: FlashcardInput) {
    setError(null);
    try {
      if (editingFlashcard) {
        await updateFlashcard(editingFlashcard.id, data);
        setEditingFlashcard(null);
      } else {
        await createFlashcard(data);
      }
      await loadFlashcards(selectedCategory || undefined);
    } catch {
      setError("Erro ao salvar o flashcard.");
    }
  }

  async function handleDelete(id: string) {
    const confirmed = window.confirm("Tem certeza que deseja excluir este flashcard?");
    if (!confirmed) return;

    setError(null);
    try {
      await deleteFlashcard(id);
      if (editingFlashcard?.id === id) {
        setEditingFlashcard(null);
      }
      await loadFlashcards(selectedCategory || undefined);
    } catch {
      setError("Erro ao excluir o flashcard.");
    }
  }

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "24px 16px",
        fontFamily: "system-ui, sans-serif",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
      }}
    >
      <header>
        <h1 style={{ margin: "0 0 4px", fontSize: "28px" }}>Flash Flow 2.0</h1>
        <p style={{ margin: 0, color: "#e0e7ff" }}>
          Crie, organize e revise seus flashcards por categoria.
        </p>
      </header>

      <FlashcardForm
        editingFlashcard={editingFlashcard}
        onSubmit={handleSubmit}
        onCancelEdit={() => setEditingFlashcard(null)}
      />

      <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <h2 style={{ margin: 0, fontSize: "20px" }}>
            Seus flashcards ({flashcards.length})
          </h2>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{ padding: "8px", borderRadius: "6px", border: "1px solid #9ca3af" }}
          >
            <option value="">Todas as categorias</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <p style={{ color: "#b91c1c", margin: 0, fontWeight: 500 }}>{error}</p>
        )}

        {loading ? (
          <p style={{ color: "#6b7280", margin: 0 }}>Carregando flashcards...</p>
        ) : flashcards.length === 0 ? (
          <p style={{ color: "#e0e7ff", margin: 0 }}>
            Nenhum flashcard encontrado. Crie o primeiro acima!
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {flashcards.map((flashcard) => (
              <FlashcardItem
                key={flashcard.id}
                flashcard={flashcard}
                onEdit={setEditingFlashcard}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;