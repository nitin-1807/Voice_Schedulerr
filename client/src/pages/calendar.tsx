import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { EventCard } from "@/components/event-card";
import { EmptyState } from "@/components/empty-state";
import { EventSkeleton } from "@/components/loading-skeleton";
import { VoiceButton } from "@/components/voice-button";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, CalendarDays, Plus } from "lucide-react";
import { useLocation } from "wouter";
import {
  format,
  startOfWeek,
  addDays,
  isSameDay,
  isToday,
  startOfDay,
  endOfDay,
} from "date-fns";
import type { Event } from "@shared/schema";

export default function CalendarPage() {
  const [, setLocation] = useLocation();
  const [selectedDate, setSelectedDate] = useState(new Date());

  const { data: events, isLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const weekStart = startOfWeek(selectedDate, { weekStartsOn: 0 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const filteredEvents =
    events?.filter((event) => {
      const eventDate = new Date(event.startTime);
      return isSameDay(eventDate, selectedDate);
    }) || [];

  const goToPreviousWeek = () => {
    setSelectedDate(addDays(selectedDate, -7));
  };

  const goToNextWeek = () => {
    setSelectedDate(addDays(selectedDate, 7));
  };

  return (
    <div className="pb-24 px-4 max-w-2xl mx-auto">
      <div className="sticky top-0 z-10 bg-background pt-6 pb-4 -mx-4 px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-foreground">Calendar</h1>
          <VoiceButton
            isListening={false}
            onClick={() => setLocation("/voice")}
            className="w-12 h-12"
          />
        </div>

        <div className="bg-card rounded-xl p-4 border border-card-border">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={goToPreviousWeek}
              data-testid="button-prev-week"
              aria-label="Previous week"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <span className="text-sm font-semibold text-foreground">
              {format(weekStart, "MMMM yyyy")}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={goToNextWeek}
              data-testid="button-next-week"
              aria-label="Next week"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((day) => {
              const isSelected = isSameDay(day, selectedDate);
              const isCurrentDay = isToday(day);
              const hasEvents = events?.some((event) =>
                isSameDay(new Date(event.startTime), day)
              );

              return (
                <button
                  key={day.toISOString()}
                  onClick={() => setSelectedDate(day)}
                  className={`flex flex-col items-center p-2 rounded-lg transition-all hover-elevate active-elevate-2 ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground"
                  }`}
                  data-testid={`day-${format(day, "yyyy-MM-dd")}`}
                  aria-label={format(day, "EEEE, MMMM d")}
                  aria-current={isSelected ? "date" : undefined}
                >
                  <span className="text-xs font-medium mb-1">
                    {format(day, "EEE")}
                  </span>
                  <span
                    className={`text-lg font-semibold ${
                      isCurrentDay && !isSelected ? "text-primary" : ""
                    }`}
                  >
                    {format(day, "d")}
                  </span>
                  {hasEvents && !isSelected && (
                    <div className="w-1 h-1 bg-primary rounded-full mt-1" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4">
          <h2 className="text-lg font-semibold text-foreground mb-3">
            {isToday(selectedDate)
              ? "Today's Events"
              : format(selectedDate, "MMMM d, yyyy")}
          </h2>
        </div>
      </div>

      <div className="space-y-3">
        {isLoading ? (
          <>
            <EventSkeleton />
            <EventSkeleton />
          </>
        ) : filteredEvents.length === 0 ? (
          <EmptyState
            icon={CalendarDays}
            title="No events scheduled"
            description="Use the voice button to schedule an event for this day"
            actionLabel="Add Event"
            onAction={() => setLocation("/voice")}
          />
        ) : (
          filteredEvents
            .sort(
              (a, b) =>
                new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
            )
            .map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onClick={() => console.log("Event clicked:", event.id)}
              />
            ))
        )}
      </div>

      <Button
        size="icon"
        className="fixed bottom-24 right-6 w-14 h-14 rounded-full shadow-lg z-20"
        onClick={() => setLocation("/voice")}
        data-testid="button-add-event"
        aria-label="Add new event"
      >
        <Plus className="w-6 h-6" />
      </Button>
    </div>
  );
}
