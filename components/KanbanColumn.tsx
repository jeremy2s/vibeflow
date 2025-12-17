"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Plus, X, Flag } from "lucide-react";
import { Task, TaskStatus, Priority, PRIORITY_CONFIG } from "@/types";
import { KanbanCard } from "./KanbanCard";
import { useState } from "react";

interface KanbanColumnProps {
  id: TaskStatus;
  title: string;
  tasks: Task[];
  onAddTask: (status: TaskStatus, title: string, description?: string, priority?: Priority) => void;
  onEditTask: (task: Task) => void;
}

export function KanbanColumn({
  id,
  title,
  tasks,
  onAddTask,
  onEditTask,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id });
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newPriority, setNewPriority] = useState<Priority>("medium");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTitle.trim()) {
      onAddTask(id, newTitle.trim(), newDescription.trim() || undefined, newPriority);
      setNewTitle("");
      setNewDescription("");
      setNewPriority("medium");
      setIsAdding(false);
    }
  };

  const handleCancel = () => {
    setNewTitle("");
    setNewDescription("");
    setNewPriority("medium");
    setIsAdding(false);
  };

  return (
    <div className="flex-shrink-0 w-[280px] sm:w-[300px] lg:w-auto lg:flex-1 lg:min-w-[280px] lg:max-w-[380px]">
      {/* Column Header */}
      <div className="flex items-baseline justify-between mb-3 sm:mb-4 px-1">
        <h2 className="font-display text-lg sm:text-xl text-content-primary tracking-tight">
          {title}
        </h2>
        <span className="text-content-muted text-sm tabular-nums">
          {tasks.length}
        </span>
      </div>

      {/* Drop Zone */}
      <div
        ref={setNodeRef}
        className={`
          min-h-[250px] sm:min-h-[300px]
          p-2 sm:p-3
          rounded-lg
          border border-dashed
          transition-all duration-200
          ${isOver
            ? "border-accent bg-accent-subtle"
            : "border-border-subtle bg-surface-base/50"
          }
        `}
      >
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2 sm:space-y-3">
            {tasks.map((task, index) => (
              <div
                key={task.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.03}s` }}
              >
                <KanbanCard task={task} onEdit={onEditTask} />
              </div>
            ))}
          </div>
        </SortableContext>

        {/* Add Task Form */}
        {isAdding ? (
          <form
            onSubmit={handleSubmit}
            className="mt-2 sm:mt-3 animate-scale-in"
          >
            <div className="bg-surface-card border border-border-subtle rounded-md p-2.5 sm:p-3">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="What needs to be done?"
                className="
                  w-full
                  bg-transparent
                  text-content-primary text-sm sm:text-[15px]
                  placeholder-content-muted
                  focus:outline-none
                "
                autoFocus
              />
              <textarea
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder="Add a description..."
                rows={2}
                className="
                  w-full mt-2
                  bg-transparent
                  text-content-secondary text-xs sm:text-[13px]
                  placeholder-content-muted
                  focus:outline-none
                  resize-none
                "
              />

              {/* Priority selector */}
              <div className="mt-3 pt-2 border-t border-border-subtle">
                <label className="flex items-center gap-1 text-[11px] text-content-muted mb-2">
                  <Flag size={10} />
                  Priority
                </label>
                <div className="flex gap-1.5">
                  {(["low", "medium", "high"] as Priority[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setNewPriority(p)}
                      className={`
                        flex-1 py-1.5 px-2 rounded text-xs font-medium
                        border transition-all duration-150
                        ${newPriority === p
                          ? "border-transparent"
                          : "border-border-subtle bg-surface-elevated text-content-muted hover:border-border"
                        }
                      `}
                      style={
                        newPriority === p
                          ? {
                              backgroundColor: PRIORITY_CONFIG[p].bgColor,
                              color: PRIORITY_CONFIG[p].color,
                            }
                          : undefined
                      }
                    >
                      {PRIORITY_CONFIG[p].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 mt-3 pt-2 border-t border-border-subtle">
                <button
                  type="submit"
                  className="
                    flex-1
                    bg-accent hover:bg-accent-hover
                    text-surface-deep font-medium
                    text-sm py-2 px-3 sm:px-4
                    rounded
                    transition-colors duration-150
                  "
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="
                    p-2
                    text-content-muted hover:text-content-primary
                    hover:bg-surface-elevated
                    rounded
                    transition-colors duration-150
                  "
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="
              w-full mt-2 sm:mt-3
              flex items-center justify-center gap-2
              text-content-muted hover:text-content-secondary
              text-sm py-2.5 sm:py-3
              rounded-md
              border border-dashed border-transparent
              hover:border-border-subtle
              hover:bg-surface-elevated/50
              transition-all duration-150
            "
          >
            <Plus size={16} />
            <span>Add task</span>
          </button>
        )}
      </div>
    </div>
  );
}
