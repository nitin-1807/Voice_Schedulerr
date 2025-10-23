import { Card } from "@/components/ui/card";

export function TaskSkeleton() {
  return (
    <Card className="p-4 border-l-4 border-l-transparent animate-pulse">
      <div className="flex items-start gap-3">
        <div className="w-5 h-5 bg-muted rounded mt-1" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-muted rounded w-3/4" />
          <div className="h-3 bg-muted rounded w-1/2" />
        </div>
      </div>
    </Card>
  );
}

export function EventSkeleton() {
  return (
    <Card className="p-4 border-l-4 border-l-primary animate-pulse">
      <div className="space-y-2">
        <div className="h-4 bg-muted rounded w-2/3" />
        <div className="h-3 bg-muted rounded w-1/2" />
        <div className="h-3 bg-muted rounded w-3/4" />
      </div>
    </Card>
  );
}

export function LoadingScreen() {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-center space-y-4">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}
