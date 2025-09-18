import { setupWorker } from "msw/browser";
import { todosHandlers } from "@/mocks/handlers/todos";
import { authHandlers } from "@/mocks/handlers/auths";

export const worker = setupWorker(
  ...authHandlers,
  ...todosHandlers

);
