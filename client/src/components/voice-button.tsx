import { Mic, Square } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VoiceButtonProps {
  isListening: boolean;
  onClick: () => void;
  className?: string;
}

export function VoiceButton({ isListening, onClick, className }: VoiceButtonProps) {
  return (
    <Button
      size="icon"
      variant={isListening ? "destructive" : "default"}
      onClick={onClick}
      className={`w-16 h-16 rounded-full shadow-lg transition-all duration-300 ${
        isListening ? "animate-pulse" : ""
      } ${className || ""}`}
      data-testid={isListening ? "button-stop-voice" : "button-start-voice"}
      aria-label={isListening ? "Stop voice input" : "Start voice input"}
    >
      {isListening ? (
        <Square className="w-6 h-6" fill="currentColor" />
      ) : (
        <Mic className="w-6 h-6" />
      )}
    </Button>
  );
}
