import { useContext,createContext } from "react";

export const TodoContext = createContext({
    todos: [
        {
            id: 1,
        },
    ],
    addTodo: (todo) => {},
    deleteTodo: (id) => {},
    toggleComplete: (id) => {},
    updateTodo: (id, todo) => {},


});
export function useTodo() {
    return useContext(TodoContext);
}
export const TodoProvider = TodoContext.Provider;
