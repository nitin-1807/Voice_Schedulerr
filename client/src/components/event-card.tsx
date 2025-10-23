import { type Event } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Clock, MapPin } from "lucide-react";
import { format } from "date-fns";

interface EventCardProps {
  event: Event;
  onClick?: () => void;
}

export function EventCard({ event, onClick }: EventCardProps) {
  const startTime = new Date(event.startTime);
  const endTime = new Date(event.endTime);
  
  const timeRange = `${format(startTime, "h:mm a")} - ${format(endTime, "h:mm a")}`;
  const duration = Math.round((endTime.getTime() - startTime.getTime()) / (1000 * 60));

  return (
    <Card
      className="p-4 hover-elevate active-elevate-2 transition-all cursor-pointer border-l-4 border-l-primary"
      onClick={onClick}
      data-testid={`card-event-${event.id}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-foreground">{event.title}</h3>
          {event.description && (
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {event.description}
            </p>
          )}
          <div className="flex flex-col gap-1 mt-2">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              <span>{timeRange} ({duration} min)</span>
            </div>
            {event.location && (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="w-3.5 h-3.5" />
                <span className="truncate">{event.location}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
