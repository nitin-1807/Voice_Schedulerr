import { useCreateTask } from "./use-tasks";
import { useCreateEvent } from "./use-events";
import { parse, addDays, addHours, setHours, setMinutes } from "date-fns";

interface ParsedCommand {
  type: "task" | "event" | "unknown";
  data?: any;
  error?: string;
}

export function useVoiceCommands() {
  const createTask = useCreateTask();
  const createEvent = useCreateEvent();

  const parseVoiceCommand = (transcript: string): ParsedCommand => {
    const lowerTranscript = transcript.toLowerCase().trim();

    // Parse task commands
    if (
      lowerTranscript.includes("add task") ||
      lowerTranscript.includes("create task") ||
      lowerTranscript.includes("remind me")
    ) {
      return parseTaskCommand(transcript);
    }

    // Parse event commands
    if (
      lowerTranscript.includes("schedule") ||
      lowerTranscript.includes("add event") ||
      lowerTranscript.includes("meeting")
    ) {
      return parseEventCommand(transcript);
    }

    return { type: "unknown", error: "Could not understand command" };
  };

  const parseTaskCommand = (transcript: string): ParsedCommand => {
    const lowerTranscript = transcript.toLowerCase();
    
    // Extract task title
    let title = transcript;
    let dueDate: Date | undefined;
    let priority = 0;

    // Remove command prefix
    if (lowerTranscript.includes("add task")) {
      title = transcript.replace(/add task:?/i, "").trim();
    } else if (lowerTranscript.includes("create task")) {
      title = transcript.replace(/create task:?/i, "").trim();
    } else if (lowerTranscript.includes("remind me to")) {
      title = transcript.replace(/remind me to/i, "").trim();
    }

    // Parse time references
    if (lowerTranscript.includes("tomorrow")) {
      dueDate = addDays(new Date(), 1);
      title = title.replace(/tomorrow/i, "").trim();
    } else if (lowerTranscript.includes("today")) {
      dueDate = new Date();
      title = title.replace(/today/i, "").trim();
    } else if (lowerTranscript.includes("next week")) {
      dueDate = addDays(new Date(), 7);
      title = title.replace(/next week/i, "").trim();
    }

    // Parse time (e.g., "at 3pm", "at 15:00")
    const timeMatch = title.match(/at (\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i);
    if (timeMatch && dueDate) {
      let hours = parseInt(timeMatch[1]);
      const minutes = timeMatch[2] ? parseInt(timeMatch[2]) : 0;
      const meridiem = timeMatch[3]?.toLowerCase();

      if (meridiem === "pm" && hours < 12) hours += 12;
      if (meridiem === "am" && hours === 12) hours = 0;

      dueDate = setHours(setMinutes(dueDate, minutes), hours);
      title = title.replace(/at \d{1,2}(?::\d{2})?\s*(am|pm)?/i, "").trim();
    }

    // Parse priority
    if (lowerTranscript.includes("high priority") || lowerTranscript.includes("important")) {
      priority = 3;
      title = title.replace(/high priority|important/i, "").trim();
    } else if (lowerTranscript.includes("medium priority")) {
      priority = 2;
      title = title.replace(/medium priority/i, "").trim();
    } else if (lowerTranscript.includes("low priority")) {
      priority = 1;
      title = title.replace(/low priority/i, "").trim();
    }

    // Clean up title
    title = title.replace(/^\s*(to|:)\s*/i, "").trim();

    if (!title) {
      return { type: "unknown", error: "Could not extract task title" };
    }

    return {
      type: "task",
      data: {
        title,
        dueDate: dueDate || null,
        priority,
        completed: false,
        description: null,
        reminderTime: null,
      },
    };
  };

  const parseEventCommand = (transcript: string): ParsedCommand => {
    const lowerTranscript = transcript.toLowerCase();
    
    let title = transcript;
    let startTime: Date = new Date();
    let endTime: Date = addHours(new Date(), 1);

    // Remove command prefix
    if (lowerTranscript.includes("schedule")) {
      title = transcript.replace(/schedule/i, "").trim();
    } else if (lowerTranscript.includes("add event")) {
      title = transcript.replace(/add event:?/i, "").trim();
    }

    // Parse time references
    const timeMatch = title.match(/at (\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i);
    if (timeMatch) {
      let hours = parseInt(timeMatch[1]);
      const minutes = timeMatch[2] ? parseInt(timeMatch[2]) : 0;
      const meridiem = timeMatch[3]?.toLowerCase();

      if (meridiem === "pm" && hours < 12) hours += 12;
      if (meridiem === "am" && hours === 12) hours = 0;

      startTime = setHours(setMinutes(new Date(), minutes), hours);
      endTime = addHours(startTime, 1);
      
      title = title.replace(/at \d{1,2}(?::\d{2})?\s*(am|pm)?/i, "").trim();
    }

    // Parse date references
    if (lowerTranscript.includes("tomorrow")) {
      startTime = addDays(startTime, 1);
      endTime = addDays(endTime, 1);
      title = title.replace(/tomorrow/i, "").trim();
    } else if (lowerTranscript.includes("next week")) {
      startTime = addDays(startTime, 7);
      endTime = addDays(endTime, 7);
      title = title.replace(/next week/i, "").trim();
    }

    // Clean up title
    title = title.replace(/^\s*(to|:)\s*/i, "").trim();

    if (!title) {
      return { type: "unknown", error: "Could not extract event title" };
    }

    return {
      type: "event",
      data: {
        title,
        startTime,
        endTime,
        description: null,
        location: null,
      },
    };
  };

  const processVoiceCommand = async (transcript: string): Promise<boolean> => {
    const parsed = parseVoiceCommand(transcript);

    if (parsed.type === "task" && parsed.data) {
      await createTask.mutateAsync(parsed.data);
      return true;
    }

    if (parsed.type === "event" && parsed.data) {
      await createEvent.mutateAsync(parsed.data);
      return true;
    }

    return false;
  };

  return {
    parseVoiceCommand,
    processVoiceCommand,
    isProcessing: createTask.isPending || createEvent.isPending,
  };
}
