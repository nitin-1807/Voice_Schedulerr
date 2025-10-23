import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { TaskCard } from "@/components/task-card";
import { EmptyState } from "@/components/empty-state";
import { TaskSkeleton } from "@/components/loading-skeleton";
import { VoiceButton } from "@/components/voice-button";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ListTodo, Plus } from "lucide-react";
import { useLocation } from "wouter";
import { format, isToday, isTomorrow, isFuture } from "date-fns";
import { useToggleTask } from "@/hooks/use-tasks";
import type { Task } from "@shared/schema";

type FilterType = "all" | "today" | "upcoming" | "completed";

export default function TasksPage() {
  const [, setLocation] = useLocation();
  const [filter, setFilter] = useState<FilterType>("all");

  const { data: tasks, isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const filteredTasks = tasks?.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "today") {
      return !task.completed && task.dueDate && isToday(new Date(task.dueDate));
    }
    if (filter === "upcoming") {
      return (
        !task.completed &&
        task.dueDate &&
        (isTomorrow(new Date(task.dueDate)) || isFuture(new Date(task.dueDate)))
      );
    }
    // "all" filter shows everything (both completed and incomplete)
    return true;
  }) || [];

  const toggleTask = useToggleTask();

  const handleToggleComplete = (id: string) => {
    toggleTask.mutate(id);
  };

  const today = format(new Date(), "EEEE, MMMM d");
  const greeting = (() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  })();

  const filters: { value: FilterType; label: string }[] = [
    { value: "all", label: "All" },
    { value: "today", label: "Today" },
    { value: "upcoming", label: "Upcoming" },
    { value: "completed", label: "Completed" },
  ];

  return (
    <div className="pb-24 px-4 max-w-2xl mx-auto">
      <div className="sticky top-0 z-10 bg-background pt-6 pb-4 -mx-4 px-4">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">{greeting}</h1>
            <p className="text-sm text-muted-foreground mt-1">{today}</p>
          </div>
          <VoiceButton
            isListening={false}
            onClick={() => setLocation("/voice")}
            className="w-12 h-12"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {filters.map((f) => (
            <Button
              key={f.value}
              variant={filter === f.value ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(f.value)}
              className="whitespace-nowrap"
              data-testid={`filter-${f.value}`}
            >
              {f.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-3 mt-4">
        {isLoading ? (
          <>
            <TaskSkeleton />
            <TaskSkeleton />
            <TaskSkeleton />
          </>
        ) : filteredTasks.length === 0 ? (
          <EmptyState
            icon={filter === "completed" ? CheckCircle2 : ListTodo}
            title={filter === "completed" ? "No completed tasks" : "No tasks yet"}
            description={
              filter === "completed"
                ? "Complete some tasks to see them here"
                : "Use the voice button to create your first task"
            }
            actionLabel="Create Task"
            onAction={() => setLocation("/voice")}
          />
        ) : (
          filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleComplete={handleToggleComplete}
              onClick={() => console.log("Task clicked:", task.id)}
            />
          ))
        )}
      </div>

      <Button
        size="icon"
        className="fixed bottom-24 right-6 w-14 h-14 rounded-full shadow-lg z-20"
        onClick={() => setLocation("/voice")}
        data-testid="button-add-task"
        aria-label="Add new task"
      >
        <Plus className="w-6 h-6" />
      </Button>
    </div>
  );
}
