import React from 'react';
import { Trash2, Check } from 'lucide-react';
import { useTodoStore, type Todo } from '../store/useTodoStore';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface TodoItemProps {
    todo: Todo;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
    const { toggleTodo, removeTodo } = useTodoStore();

    return (
        <div
            className={twMerge(
                "group flex items-center justify-between p-4 mb-3 rounded-2xl transition-all duration-500 ease-out border border-white/5 backdrop-blur-sm",
                "bg-white/5 hover:bg-white/10 hover:shadow-lg hover:shadow-black/20 hover:-translate-y-0.5",
                todo.completed && "opacity-60 bg-transparent border-transparent hover:bg-white/5"
            )}
        >
            <button
                onClick={() => toggleTodo(todo.id)}
                className="flex items-center gap-4 flex-1 text-left min-w-0"
            >
                <div
                    className={clsx(
                        "shrink-0 h-6 w-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300 shadow-sm",
                        todo.completed
                            ? "bg-primary border-primary text-primary-foreground scale-100"
                            : "border-muted-foreground/30 hover:border-primary/50 bg-transparent"
                    )}
                >
                    <Check
                        size={14}
                        strokeWidth={4}
                        className={clsx(
                            "transition-transform duration-200",
                            todo.completed ? "scale-100" : "scale-0"
                        )}
                    />
                </div>
                <span
                    className={clsx(
                        "text-lg font-light transition-all duration-300 break-words w-full",
                        todo.completed ? "text-muted-foreground line-through decoration-primary/30 decoration-2" : "text-foreground"
                    )}
                >
                    {todo.text}
                </span>
            </button>

            <button
                onClick={(e) => {
                    e.stopPropagation();
                    removeTodo(todo.id);
                }}
                className="shrink-0 ml-2 p-2 rounded-lg text-muted-foreground/40 opacity-0 group-hover:opacity-100 hover:text-destructive hover:bg-destructive/10 transition-all duration-200 focus:opacity-100"
                aria-label="Delete"
            >
                <Trash2 size={18} />
            </button>
        </div>
    );
};
