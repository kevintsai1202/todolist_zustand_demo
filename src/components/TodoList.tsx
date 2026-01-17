import React from 'react';
import { useTodoStore } from '../store/useTodoStore';
import { TodoItem } from './TodoItem';

export const TodoList: React.FC = () => {
    const todos = useTodoStore((state) => state.todos);

    // Sorting: Active items first (newest top), then Completed (newest top)
    const sortedTodos = React.useMemo(() => {
        return [...todos].sort((a, b) => {
            if (a.completed === b.completed) {
                return b.createdAt - a.createdAt;
            }
            return a.completed ? 1 : -1;
        });
    }, [todos]);

    if (todos.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground/20 select-none z-0">
                <div className="text-6xl mb-4 opacity-20">📝</div>
                <p className="text-lg font-light tracking-widest uppercase">All Clear</p>
            </div>
        );
    }

    return (
        <div className="w-full pb-32 z-10 relative">
            {sortedTodos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
            ))}
        </div>
    );
};
