"use client";

import { useState, useEffect } from "react";
import { X, Calendar, Flag, Tag } from "lucide-react";
import { Task, Priority, DEFAULT_LABELS, PRIORITY_CONFIG } from "@/types";

interface EditTaskModalProps {
  task: Task;
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  onDelete: (id: string) => void;
}

export function EditTaskModal({
  task,
  isOpen,
  onClose,
  onSave,
  onDelete,
}: EditTaskModalProps) {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");
  const [priority, setPriority] = useState<Priority>(task.priority);
  const [dueDate, setDueDate] = useState(task.dueDate || "");
  const [labels, setLabels] = useState<string[]>(task.labels);

  useEffect(() => {
    setTitle(task.title);
    setDescription(task.description || "");
    setPriority(task.priority);
    setDueDate(task.dueDate || "");
    setLabels(task.labels);
  }, [task]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({
      ...task,
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      dueDate: dueDate || undefined,
      labels,
    });
    onClose();
  };

  const toggleLabel = (labelId: string) => {
    setLabels((prev) =>
      prev.includes(labelId)
        ? prev.filter((id) => id !== labelId)
        : [...prev, labelId]
    );
  };

  const handleDelete = () => {
    onDelete(task.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg bg-surface-base border border-border-subtle rounded-xl shadow-2xl animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border-subtle">
          <h2 className="font-display text-lg text-content-primary">
            Edit Task
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 text-content-muted hover:text-content-primary hover:bg-surface-elevated rounded transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto">
          {/* Title */}
          <div>
            <label className="block text-xs text-content-muted mb-1.5">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-surface-elevated border border-border-subtle rounded-md px-3 py-2 text-sm text-content-primary placeholder-content-muted focus:outline-none focus:border-border transition-colors"
              placeholder="Task title"
              autoFocus
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs text-content-muted mb-1.5">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full bg-surface-elevated border border-border-subtle rounded-md px-3 py-2 text-sm text-content-primary placeholder-content-muted focus:outline-none focus:border-border resize-none transition-colors"
              placeholder="Add a description..."
            />
          </div>

          {/* Priority */}
          <div>
            <label className="flex items-center gap-1.5 text-xs text-content-muted mb-2">
              <Flag size={12} />
              Priority
            </label>
            <div className="flex gap-2">
              {(["low", "medium", "high"] as Priority[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`
                    flex-1 py-2 px-3 rounded-md text-sm font-medium
                    border transition-all duration-150
                    ${priority === p
                      ? "border-transparent"
                      : "border-border-subtle bg-surface-elevated text-content-secondary hover:border-border"
                    }
                  `}
                  style={
                    priority === p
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

          {/* Due Date */}
          <div>
            <label className="flex items-center gap-1.5 text-xs text-content-muted mb-1.5">
              <Calendar size={12} />
              Due Date
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full bg-surface-elevated border border-border-subtle rounded-md px-3 py-2 text-sm text-content-primary focus:outline-none focus:border-border transition-colors [color-scheme:dark]"
            />
          </div>

          {/* Labels */}
          <div>
            <label className="flex items-center gap-1.5 text-xs text-content-muted mb-2">
              <Tag size={12} />
              Labels
            </label>
            <div className="flex flex-wrap gap-2">
              {DEFAULT_LABELS.map((label) => (
                <button
                  key={label.id}
                  type="button"
                  onClick={() => toggleLabel(label.id)}
                  className={`
                    px-3 py-1.5 rounded-full text-xs font-medium
                    border transition-all duration-150
                    ${labels.includes(label.id)
                      ? "border-transparent"
                      : "border-border-subtle bg-surface-elevated text-content-secondary hover:border-border"
                    }
                  `}
                  style={
                    labels.includes(label.id)
                      ? {
                          backgroundColor: `${label.color}25`,
                          color: label.color,
                          borderColor: `${label.color}50`,
                        }
                      : undefined
                  }
                >
                  {label.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-4 border-t border-border-subtle">
          <button
            onClick={handleDelete}
            className="px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-md transition-colors"
          >
            Delete task
          </button>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-content-secondary hover:text-content-primary bg-surface-elevated hover:bg-surface-card border border-border-subtle rounded-md transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!title.trim()}
              className="px-4 py-2 text-sm font-medium text-surface-deep bg-accent hover:bg-accent-hover rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Save changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
