import { setupServer } from "msw/node";
import { todosHandlers } from "./handlers/todos";


export const server = setupServer(
    ...todosHandlers

);
