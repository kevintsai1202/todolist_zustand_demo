import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { TodoItem } from './TodoItem';
import { type Todo } from '../store/useTodoStore';

// Mock functions
const mockToggle = vi.fn();
const mockRemove = vi.fn();

// Mock Zustand store
vi.mock('../store/useTodoStore', () => ({
    useTodoStore: () => ({
        toggleTodo: mockToggle,
        removeTodo: mockRemove,
    }),
}));

describe('TodoItem', () => {
    const todo: Todo = {
        id: '1',
        text: 'Test Task',
        completed: false,
        createdAt: 12345
    };

    it('renders text correctly', () => {
        render(<TodoItem todo={todo} />);
        expect(screen.getByText('Test Task')).toBeInTheDocument();
    });

    it('calls toggleTodo when clicked', () => {
        render(<TodoItem todo={todo} />);
        fireEvent.click(screen.getByText('Test Task'));
        expect(mockToggle).toHaveBeenCalledWith('1');
    });

    it('calls removeTodo when delete button clicked', () => {
        render(<TodoItem todo={todo} />);
        const deleteBtn = screen.getByLabelText('Delete');
        fireEvent.click(deleteBtn);
        expect(mockRemove).toHaveBeenCalledWith('1');
    });
});
