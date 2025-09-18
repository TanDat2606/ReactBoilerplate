import { http, HttpResponse } from "msw";

type Todo = { id: string; title: string; done: boolean };

let todos: Todo[] = [
    { id: "1", title: "Learn Tailwind", done: false },
    { id: "2", title: "Build Todos", done: true },
];

export const todosHandlers = [
    http.get("/api/todos", () => HttpResponse.json(todos)),

    http.post("/api/todos", async ({ request }) => {
        const body = (await request.json()) as { title: string };
        const todo: Todo = { id: Date.now().toString(), title: body.title, done: false };
        todos = [todo, ...todos];
        return HttpResponse.json(todo, { status: 201 });
    }),

    http.patch("/api/todos/:id", async ({ params, request }) => {
        const { id } = params as { id: string };
        const patch = (await request.json()) as Partial<Todo>;
        todos = todos.map((t) => (t.id === id ? { ...t, ...patch } : t));
        return HttpResponse.json(todos.find((t) => t.id === id));
    }),

    http.delete("/api/todos/:id", ({ params }) => {
        const { id } = params as { id: string };
        todos = todos.filter((t) => t.id !== id);
        return HttpResponse.json({ ok: true });
    }),
];
