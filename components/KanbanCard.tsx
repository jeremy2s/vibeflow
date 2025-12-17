"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Calendar, Flag } from "lucide-react";
import { Task, DEFAULT_LABELS, PRIORITY_CONFIG } from "@/types";

interface KanbanCardProps {
  task: Task;
  onEdit: (task: Task) => void;
}

export function KanbanCard({ task, onEdit }: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  // Handle backwards compatibility for old tasks
  const taskLabels = DEFAULT_LABELS.filter((l) => (task.labels || []).includes(l.id));
  const priority = task.priority || "medium";
  const priorityConfig = PRIORITY_CONFIG[priority];

  // Check if due date is overdue or today
  const getDueDateStatus = () => {
    if (!task.dueDate) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(task.dueDate);
    due.setHours(0, 0, 0, 0);

    const diffDays = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { label: "Overdue", color: "#ef4444" };
    if (diffDays === 0) return { label: "Today", color: "#f59e0b" };
    if (diffDays === 1) return { label: "Tomorrow", color: "#f59e0b" };
    return { label: formatDate(task.dueDate), color: "#6b7280" };
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const dueDateStatus = getDueDateStatus();

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => onEdit(task)}
      className={`
        group relative
        bg-surface-card
        border border-border-subtle
        rounded-md
        p-3 sm:p-4
        cursor-grab active:cursor-grabbing
        transition-all duration-200 ease-out
        hover:border-border hover:shadow-lg hover:shadow-black/20
        ${isDragging ? "opacity-60 scale-[1.02] shadow-2xl shadow-black/30 rotate-1" : ""}
      `}
    >
      {/* Priority indicator line */}
      <div
        className="absolute top-0 left-3 right-3 sm:left-4 sm:right-4 h-0.5 rounded-full"
        style={{ backgroundColor: priorityConfig.color, opacity: 0.6 }}
      />

      {/* Labels */}
      {taskLabels.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-2.5">
          {taskLabels.map((label) => (
            <span
              key={label.id}
              className="px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-medium"
              style={{
                backgroundColor: `${label.color}20`,
                color: label.color,
              }}
            >
              {label.name}
            </span>
          ))}
        </div>
      )}

      {/* Title & Description */}
      <div className="mb-2">
        <p className="text-content-primary text-sm sm:text-[15px] font-medium leading-snug">
          {task.title}
        </p>
        {task.description && (
          <p className="text-content-muted text-xs sm:text-[13px] mt-1.5 leading-relaxed line-clamp-2">
            {task.description}
          </p>
        )}
      </div>

      {/* Meta row - Priority & Due Date */}
      <div className="flex items-center gap-3 mt-3 pt-2.5 border-t border-border-subtle">
        {/* Priority */}
        <div
          className="flex items-center gap-1 text-[11px] font-medium"
          style={{ color: priorityConfig.color }}
        >
          <Flag size={11} />
          <span>{priorityConfig.label}</span>
        </div>

        {/* Due Date */}
        {dueDateStatus && (
          <div
            className="flex items-center gap-1 text-[11px]"
            style={{ color: dueDateStatus.color }}
          >
            <Calendar size={11} />
            <span>{dueDateStatus.label}</span>
          </div>
        )}
      </div>
    </div>
  );
}
