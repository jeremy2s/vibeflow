"use client";

import { useState } from "react";
import { Plus, Trash2, Check } from "lucide-react";
import { TodoItem } from "@/types";

interface TodoListProps {
  todos: TodoItem[];
  setTodos: (todos: TodoItem[] | ((prev: TodoItem[]) => TodoItem[])) => void;
}

export function TodoList({ todos, setTodos }: TodoListProps) {
  const [newTodo, setNewTodo] = useState("");

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodo.trim()) {
      const todo: TodoItem = {
        id: crypto.randomUUID(),
        text: newTodo.trim(),
        completed: false,
      };
      setTodos((prev) => [...prev, todo]);
      setNewTodo("");
    }
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="bg-surface-base border border-border-subtle rounded-lg overflow-hidden animate-slide-up delay-3 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-baseline justify-between p-3 sm:p-4 border-b border-border-subtle">
        <h2 className="font-display text-base sm:text-lg text-content-primary">
          Quick Tasks
        </h2>
        {todos.length > 0 && (
          <span className="text-content-muted text-xs sm:text-sm">
            <span className="text-accent">{completedCount}</span>
            <span className="mx-1">/</span>
            <span>{todos.length}</span>
          </span>
        )}
      </div>

      {/* Add Form */}
      <form onSubmit={addTodo} className="p-2.5 sm:p-3 border-b border-border-subtle">
        <div className="flex gap-2">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a quick task..."
            className="
              flex-1
              bg-surface-elevated
              border border-border-subtle
              rounded-md
              px-3 py-2
              text-sm text-content-primary
              placeholder-content-muted
              focus:outline-none focus:border-border
              transition-colors duration-150
            "
          />
          <button
            type="submit"
            className="
              bg-surface-elevated hover:bg-surface-card
              border border-border-subtle hover:border-border
              text-content-muted hover:text-content-primary
              p-2 rounded-md
              transition-all duration-150
              flex-shrink-0
            "
          >
            <Plus size={18} />
          </button>
        </div>
      </form>

      {/* Todo List */}
      <div className="flex-1 overflow-y-auto max-h-[200px] sm:max-h-[280px]">
        {todos.length === 0 ? (
          <div className="p-4 sm:p-6 text-center">
            <p className="text-content-muted text-sm italic">
              No tasks yet
            </p>
          </div>
        ) : (
          <div className="p-1.5 sm:p-2">
            {todos.map((todo, index) => (
              <div
                key={todo.id}
                className="
                  group flex items-center gap-2.5 sm:gap-3
                  py-2 sm:py-2.5 px-2.5 sm:px-3
                  rounded-md
                  hover:bg-surface-elevated
                  transition-colors duration-150
                  animate-fade-in
                "
                style={{ animationDelay: `${index * 0.02}s` }}
              >
                {/* Checkbox */}
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={`
                    w-5 h-5 rounded-full flex-shrink-0
                    border-2 flex items-center justify-center
                    transition-all duration-200
                    ${todo.completed
                      ? "bg-accent border-accent"
                      : "border-border hover:border-content-muted"
                    }
                  `}
                >
                  {todo.completed && (
                    <Check size={12} className="text-surface-deep" strokeWidth={3} />
                  )}
                </button>

                {/* Text */}
                <span
                  className={`
                    flex-1 text-sm leading-snug
                    transition-all duration-200
                    ${todo.completed
                      ? "text-content-muted line-through"
                      : "text-content-primary"
                    }
                  `}
                >
                  {todo.text}
                </span>

                {/* Delete - always visible on touch devices */}
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="
                    p-1.5 rounded flex-shrink-0
                    text-content-muted
                    sm:opacity-0 sm:group-hover:opacity-100
                    hover:text-red-400 hover:bg-red-400/10
                    transition-all duration-150
                  "
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
