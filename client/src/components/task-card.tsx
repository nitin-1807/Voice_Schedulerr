import { type Task } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Clock, AlertCircle } from "lucide-react";
import { format, isToday, isTomorrow, isPast } from "date-fns";

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onClick?: () => void;
}

const priorityColors = {
  0: "border-l-transparent",
  1: "border-l-chart-2",
  2: "border-l-chart-3",
  3: "border-l-chart-4",
};

const priorityLabels = {
  0: "",
  1: "Low",
  2: "Medium",
  3: "High",
};

export function TaskCard({ task, onToggleComplete, onClick }: TaskCardProps) {
  const getDueDateLabel = () => {
    if (!task.dueDate) return null;
    
    const date = new Date(task.dueDate);
    if (isToday(date)) return "Today";
    if (isTomorrow(date)) return "Tomorrow";
    return format(date, "MMM d");
  };

  const isOverdue = task.dueDate && isPast(new Date(task.dueDate)) && !task.completed;
  const dueDateLabel = getDueDateLabel();

  return (
    <Card
      className={`p-4 border-l-4 ${priorityColors[task.priority as keyof typeof priorityColors]} hover-elevate active-elevate-2 transition-all cursor-pointer`}
      onClick={onClick}
      data-testid={`card-task-${task.id}`}
    >
      <div className="flex items-start gap-3">
        <Checkbox
          checked={task.completed}
          onCheckedChange={() => onToggleComplete(task.id)}
          onClick={(e) => e.stopPropagation()}
          className="mt-1"
          data-testid={`checkbox-task-${task.id}`}
          aria-label={`Mark "${task.title}" as ${task.completed ? "incomplete" : "complete"}`}
        />
        <div className="flex-1 min-w-0">
          <h3
            className={`text-base font-medium ${
              task.completed ? "line-through text-muted-foreground" : "text-foreground"
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {task.description}
            </p>
          )}
          <div className="flex items-center gap-4 mt-2">
            {dueDateLabel && (
              <div
                className={`flex items-center gap-1 text-xs ${
                  isOverdue ? "text-destructive font-medium" : "text-muted-foreground"
                }`}
              >
                {isOverdue ? <AlertCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                {dueDateLabel}
              </div>
            )}
            {task.priority > 0 && (
              <span className="text-xs text-muted-foreground">
                {priorityLabels[task.priority as keyof typeof priorityLabels]} priority
              </span>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
