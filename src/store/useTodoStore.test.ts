import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useTodoStore } from './useTodoStore';

describe('useTodoStore', () => {
    beforeEach(() => {
        useTodoStore.setState({ todos: [], lastCompletedId: null });

        // Mock crypto if not available (JSDOM usually has it but just in case)
        if (!global.crypto) {
            Object.defineProperty(global, 'crypto', {
                value: {
                    randomUUID: () => 'test-uuid-' + Math.random()
                },
                writable: true
            });
        }
    });

    it('should add a todo', () => {
        const { addTodo } = useTodoStore.getState();
        addTodo('Test Todo');
        const { todos } = useTodoStore.getState();
        expect(todos).toHaveLength(1);
        expect(todos[0].text).toBe('Test Todo');
        expect(todos[0].completed).toBe(false);
    });

    it('should toggle a todo and update lastCompletedId', () => {
        const { addTodo } = useTodoStore.getState();
        addTodo('Test Toggle');
        const todoId = useTodoStore.getState().todos[0].id;

        const { toggleTodo } = useTodoStore.getState();
        toggleTodo(todoId);

        const state = useTodoStore.getState();
        expect(state.todos[0].completed).toBe(true);
        // Should set trigger when completing
        expect(state.lastCompletedId).toBe(todoId);
    });

    it('should NOT update lastCompletedId when un-completing', () => {
        const { addTodo, toggleTodo } = useTodoStore.getState();
        addTodo('Test Untoggle');
        const todoId = useTodoStore.getState().todos[0].id;

        toggleTodo(todoId); // Complete it
        useTodoStore.setState({ lastCompletedId: null }); // Reset trigger

        toggleTodo(todoId); // Uncheck it

        const state = useTodoStore.getState();
        expect(state.todos[0].completed).toBe(false);
        expect(state.lastCompletedId).toBeNull();
    });

    it('should remove a todo', () => {
        const { addTodo, removeTodo } = useTodoStore.getState();
        addTodo('To Remove');
        const todoId = useTodoStore.getState().todos[0].id;

        removeTodo(todoId);
        expect(useTodoStore.getState().todos).toHaveLength(0);
    });
});
