import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTodoStore } from '../store/useTodoStore';

export const TodoInput: React.FC = () => {
    const [text, setText] = useState('');
    const addTodo = useTodoStore((state) => state.addTodo);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            addTodo(text.trim());
            setText('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2 w-full mb-8 relative group z-20">
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Add a new task..."
                className="w-full h-14 pl-5 pr-14 rounded-2xl glass-input text-lg font-light placeholder:text-muted-foreground transition-all duration-300 focus:ring-2 focus:ring-primary/30 focus:shadow-[0_0_20px_rgba(124,58,237,0.1)]"
            />
            <button
                type="submit"
                disabled={!text.trim()}
                className="absolute right-2 top-2 h-10 w-10 flex items-center justify-center rounded-xl bg-primary text-primary-foreground hover:bg-accent disabled:opacity-0 disabled:scale-75 disabled:pointer-events-none transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-primary/20"
            >
                <Plus size={24} strokeWidth={2.5} />
            </button>
        </form>
    );
};
