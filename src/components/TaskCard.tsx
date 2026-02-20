import { Task } from "@/hooks/useTasks";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, Calendar, Circle, Loader, CheckCircle2 } from "lucide-react";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task["status"]) => void;
}

const priorityConfig = {
  low: { label: "Low", className: "bg-muted text-muted-foreground border-border" },
  medium: { label: "Medium", className: "bg-amber-500/10 text-amber-400 border-amber-500/20" },
  high: { label: "High", className: "bg-destructive/10 text-red-400 border-destructive/20" },
};

const statusConfig = {
  todo: { label: "To Do", icon: Circle, className: "text-muted-foreground" },
  in_progress: { label: "In Progress", icon: Loader, className: "text-primary" },
  done: { label: "Done", icon: CheckCircle2, className: "text-emerald-400" },
};

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) => {
  const priority = priorityConfig[task.priority];
  const status = statusConfig[task.status];
  const StatusIcon = status.icon;

  const nextStatus = (): Task["status"] => {
    if (task.status === "todo") return "in_progress";
    if (task.status === "in_progress") return "done";
    return "todo";
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const isOverdue = task.dueDate && task.status !== "done" && new Date(task.dueDate) < new Date();

  return (
    <div className={`glass rounded-xl p-4 card-shadow transition-all duration-200 hover:border-primary/30 animate-fade-in group ${task.status === "done" ? "opacity-70" : ""}`}>
      <div className="flex items-start gap-3">
        {/* Status toggle button */}
        <button
          onClick={() => onStatusChange(task.id, nextStatus())}
          className={`mt-0.5 flex-shrink-0 transition-all duration-200 hover:scale-110 ${status.className}`}
          title="Click to advance status"
        >
          <StatusIcon className={`w-5 h-5 ${task.status === "in_progress" ? "animate-spin" : ""}`} />
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className={`font-medium text-foreground leading-snug ${task.status === "done" ? "line-through text-muted-foreground" : ""}`}>
              {task.title}
            </h3>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onEdit(task)}
                className="h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-secondary"
              >
                <Pencil className="w-3.5 h-3.5" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onDelete(task.id)}
                className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>

          {task.description && (
            <p className="text-muted-foreground text-sm mt-1 line-clamp-2">{task.description}</p>
          )}

          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <Badge variant="outline" className={`text-xs px-2 py-0.5 ${priority.className}`}>
              {priority.label}
            </Badge>
            <Badge variant="outline" className={`text-xs px-2 py-0.5 ${status.className} border-current/20`}>
              {status.label}
            </Badge>
            {task.dueDate && (
              <span className={`flex items-center gap-1 text-xs ${isOverdue ? "text-destructive" : "text-muted-foreground"}`}>
                <Calendar className="w-3 h-3" />
                {formatDate(task.dueDate)}
                {isOverdue && " · Overdue"}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
