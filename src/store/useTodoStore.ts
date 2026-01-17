import { create } from 'zustand';

export interface Todo {
    id: string;
    text: string;
    completed: boolean;
    createdAt: number;
}

interface TodoStore {
    todos: Todo[];
    lastCompletedId: string | null;
    addTodo: (text: string) => void;
    toggleTodo: (id: string) => void;
    removeTodo: (id: string) => void;
    resetEffectTrigger: () => void;
}

export const useTodoStore = create<TodoStore>((set) => ({
    todos: [],
    lastCompletedId: null,
    /**
     * 新增待辦事項
     * @param text 事項文字內容
     */
    addTodo: (text: string) => set((state) => ({
        todos: [
            ...state.todos,
            {
                id: crypto.randomUUID(),
                text,
                completed: false,
                createdAt: Date.now(),
            },
        ],
    })),
    /**
     * 切換待辦事項的完成狀態
     * @param id 事項 ID
     */
    toggleTodo: (id: string) => set((state) => {
        const todo = state.todos.find((t) => t.id === id);
        if (!todo) return {}; // No change

        const wasCompleted = todo.completed;
        const newTodos = state.todos.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
        );

        // If it WAS NOT completed and NOW IS completed, trigger effect
        const isNowCompleted = !wasCompleted;

        return {
            todos: newTodos,
            lastCompletedId: isNowCompleted ? id : state.lastCompletedId,
        };
    }),
    /**
     * 移除待辦事項
     * @param id 事項 ID
     */
    removeTodo: (id: string) => set((state) => ({
        todos: state.todos.filter((todo) => todo.id !== id),
    })),
    /**
     * 重置特效觸發標記 (由 UI 元件呼叫)
     */
    resetEffectTrigger: () => set({ lastCompletedId: null }),
}));
