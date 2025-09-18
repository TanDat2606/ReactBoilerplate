export type Todo = { id: string; title: string; done: boolean; createdAt: string };
export type CreateTodo = { title: string };
export type UpdateTodo = Partial<Pick<Todo, "title" | "done">>;

import { apiGet, apiPost, apiPatch, apiDelete } from "./base";

const base = "/api/todos";

export const todosApi = {
  list: () => apiGet<Todo[]>(base),
  create: (body: CreateTodo) => apiPost<Todo>(base, body),
  update: (id: string, patch: UpdateTodo) => apiPatch<Todo>(`${base}/${id}`, patch),
  remove: (id: string) => apiDelete<{ ok: true }>(`${base}/${id}`)
};
