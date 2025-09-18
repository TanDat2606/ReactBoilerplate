import { useQuery } from "@tanstack/react-query";
import { todosApi } from "@/api/todos";

export function useTodos() {
    return useQuery({
        queryKey: ["todos"],
        queryFn: () => todosApi.list(),
    });
}
