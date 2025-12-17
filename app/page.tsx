"use client";

import { KanbanBoard } from "@/components/KanbanBoard";
import { TodoList } from "@/components/TodoList";
import { NoteArea } from "@/components/NoteArea";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Task, TodoItem } from "@/types";
import { Sparkles } from "lucide-react";

export default function Home() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("kanban-tasks", []);
  const [todos, setTodos] = useLocalStorage<TodoItem[]>("quick-todos", []);
  const [notes, setNotes] = useLocalStorage<string>("notes", "");

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "complete").length;

  return (
    <main className="min-h-screen bg-surface-deep">
      {/* Header */}
      <header className="border-b border-border-subtle sticky top-0 bg-surface-deep/95 backdrop-blur-sm z-40">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 py-4 sm:py-5">
          <div className="flex items-center justify-between gap-4">
            {/* Logo & Title */}
            <div className="flex items-center gap-2.5 sm:gap-3 animate-fade-in">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                <Sparkles size={16} className="text-accent sm:w-[18px] sm:h-[18px]" />
              </div>
              <div>
                <h1 className="font-display text-xl sm:text-2xl text-content-primary tracking-tight">
                  vibeflow
                </h1>
                <p className="text-content-muted text-[10px] sm:text-xs hidden sm:block">
                  project management for vibe coders
                </p>
              </div>
            </div>

            {/* Stats */}
            {totalTasks > 0 && (
              <div className="flex items-center gap-3 sm:gap-6 animate-fade-in delay-1">
                <div className="text-right">
                  <p className="text-content-muted text-[10px] sm:text-xs uppercase tracking-wider hidden sm:block">
                    Progress
                  </p>
                  <p className="font-display text-lg sm:text-xl text-content-primary">
                    <span className="text-accent">{completedTasks}</span>
                    <span className="text-content-muted mx-1">/</span>
                    <span>{totalTasks}</span>
                  </p>
                </div>
                {/* Progress bar */}
                <div className="w-16 sm:w-32 h-1.5 bg-surface-elevated rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: `${totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 min-h-[calc(100vh-160px)]">
          {/* Kanban Board - Main Area */}
          <div className="flex-1 min-w-0 animate-slide-up order-1">
            <KanbanBoard tasks={tasks} setTasks={setTasks} />
          </div>

          {/* Sidebar - Stacks on mobile */}
          <aside className="w-full lg:w-[340px] flex flex-col sm:flex-row lg:flex-col gap-4 sm:gap-6 flex-shrink-0 animate-slide-up delay-2 order-2">
            <div className="flex-1 lg:flex-none">
              <TodoList todos={todos} setTodos={setTodos} />
            </div>
            <div className="flex-1 lg:flex-none lg:flex-1">
              <NoteArea notes={notes} setNotes={setNotes} />
            </div>
          </aside>
        </div>
      </div>

      {/* Subtle footer line */}
      <div className="fixed bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border-subtle to-transparent" />
    </main>
  );
}
