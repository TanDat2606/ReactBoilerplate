import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

type Todo = { id: string; title: string; done: boolean };

export default function Todos() {
  const { t } = useTranslation("common");
  const qc = useQueryClient();
  const { data: todos = [] } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: () => fetch("/api/todos").then((r) => r.json()),
  });

  const add = useMutation({
    mutationFn: (title: string) =>
      fetch("/api/todos", {
        method: "POST",
        body: JSON.stringify({ title }),
      }).then((r) => r.json()),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todos"] }),
  });

  const toggle = useMutation({
    mutationFn: (todo: Todo) =>
      fetch(`/api/todos/${todo.id}`, {
        method: "PATCH",
        body: JSON.stringify({ done: !todo.done }),
      }).then((r) => r.json()),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todos"] }),
  });

  const update = useMutation({
    mutationFn: ({ id, title }: { id: string; title: string }) =>
      fetch(`/api/todos/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ title }),
      }).then((r) => r.json()),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todos"] }),
  });

  const del = useMutation({
    mutationFn: (id: string) =>
      fetch(`/api/todos/${id}`, { method: "DELETE" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todos"] }),
  });

  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");

  return (
    <section className="max-w-md mx-auto p-4 space-y-4">
      <h2 className="text-xl font-semibold">{t("nav.todos", "Todos")}</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim()) return;
          add.mutate(title);
          setTitle("");
        }}
        className="flex gap-2"
      >
        <input
          className="flex-1 border px-2 py-1 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New todo"
        />
        <button className="px-3 py-1 bg-blue-600 text-white rounded">
          Add
        </button>
      </form>

      {/* List */}
      <ul className="space-y-2">
        {todos.map((t) => (
          <li
            key={t.id}
            className="flex justify-between items-center border rounded px-3 py-1"
          >
            {editingId === t.id ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!editTitle.trim()) return;
                  update.mutate({ id: t.id, title: editTitle });
                  setEditingId(null);
                }}
                className="flex flex-1 gap-2"
              >
                <input
                  className="flex-1 border px-2 py-1 rounded"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  autoFocus
                />
                <button className="px-2 py-1 bg-green-600 text-white rounded">
                  Save
                </button>
                <button
                  type="button"
                  className="px-2 py-1 border rounded"
                  onClick={() => setEditingId(null)}
                >
                  Cancel
                </button>
              </form>
            ) : (
              <>
                <label className="flex gap-2 items-center flex-1">
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() => toggle.mutate(t)}
                  />
                  <span
                    className={
                      t.done ? "line-through text-slate-500" : ""
                    }
                  >
                    {t.title}
                  </span>
                </label>
                <div className="flex gap-2 text-sm">
                  <button
                    onClick={() => {
                      setEditingId(t.id);
                      setEditTitle(t.title);
                    }}
                    className="text-blue-600 underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => del.mutate(t.id)}
                    className="text-red-600 underline"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
