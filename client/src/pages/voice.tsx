import { useState, useEffect } from "react";
import { useVoiceRecognition } from "@/hooks/use-voice-recognition";
import { useVoiceCommands } from "@/hooks/use-voice-commands";
import { VoiceButton } from "@/components/voice-button";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { X, Mic, AlertCircle, CheckCircle } from "lucide-react";
import { useLocation } from "wouter";

const suggestedCommands = [
  "Add task: Buy groceries tomorrow",
  "Schedule meeting at 3pm",
  "Remind me to call mom at 5pm",
  "Create task: Finish project by Friday",
  "Add event: Lunch with Sarah at noon",
];

export default function VoicePage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { isListening, transcript, isSupported, startListening, stopListening, resetTranscript } =
    useVoiceRecognition();
  const { processVoiceCommand, isProcessing } = useVoiceCommands();
  const [recentTranscripts, setRecentTranscripts] = useState<string[]>([]);
  const [processingTranscript, setProcessingTranscript] = useState(false);

  useEffect(() => {
    if (!isListening && transcript && !processingTranscript) {
      setProcessingTranscript(true);
      
      processVoiceCommand(transcript)
        .then((success) => {
          if (success) {
            toast({
              title: "Command processed",
              description: "Your task or event has been created",
            });
            setRecentTranscripts((prev) => [transcript, ...prev.slice(0, 4)]);
          } else {
            toast({
              title: "Command not recognized",
              description: "Try saying 'Add task' or 'Schedule event'",
              variant: "destructive",
            });
          }
        })
        .catch(() => {
          toast({
            title: "Error",
            description: "Failed to process command",
            variant: "destructive",
          });
        })
        .finally(() => {
          resetTranscript();
          setProcessingTranscript(false);
        });
    }
  }, [isListening, transcript, processVoiceCommand, toast, resetTranscript, processingTranscript]);

  const handleToggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  if (!isSupported) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-4">
        <div className="max-w-md text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
            <AlertCircle className="w-8 h-8 text-destructive" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">
            Voice Recognition Not Supported
          </h2>
          <p className="text-sm text-muted-foreground">
            Your browser doesn't support voice recognition. Please try using Chrome, Safari, or Edge on a device that supports speech input.
          </p>
          <Button onClick={() => setLocation("/")} className="mt-6">
            Back to Tasks
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 pb-24">
      <div className="px-4 max-w-2xl mx-auto pt-6">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-semibold text-foreground">Voice Input</h1>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/")}
            data-testid="button-close-voice"
            aria-label="Close voice input"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="flex flex-col items-center justify-center py-12">
          <div
            className={`relative mb-8 ${
              isListening ? "animate-pulse-subtle" : ""
            }`}
          >
            {isListening && (
              <>
                <div className="absolute inset-0 w-24 h-24 bg-primary/20 rounded-full animate-ping" />
                <div className="absolute inset-0 w-24 h-24 bg-primary/10 rounded-full animate-pulse" />
              </>
            )}
            <VoiceButton
              isListening={isListening}
              onClick={handleToggleListening}
              className="relative w-24 h-24"
            />
          </div>

          <p className="text-sm text-muted-foreground mb-4">
            {isProcessing || processingTranscript
              ? "Processing..."
              : isListening
              ? "Listening..."
              : "Tap to start voice input"}
          </p>

          {(transcript || isProcessing || processingTranscript) && (
            <Card className="w-full p-6 mt-4 bg-card border border-card-border">
              <div className="flex items-start gap-3">
                {isProcessing || processingTranscript ? (
                  <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin mt-0.5 flex-shrink-0" />
                ) : (
                  <Mic className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                )}
                <p className="text-base text-foreground flex-1">
                  {transcript || "Processing your command..."}
                </p>
              </div>
            </Card>
          )}
        </div>

        {recentTranscripts.length > 0 && (
          <div className="mt-8">
            <h2 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
              Recent
            </h2>
            <div className="space-y-2">
              {recentTranscripts.map((text, index) => (
                <Card
                  key={index}
                  className="p-4 hover-elevate cursor-pointer"
                  onClick={() => console.log("Process transcript:", text)}
                  data-testid={`transcript-${index}`}
                >
                  <p className="text-sm text-foreground">{text}</p>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8">
          <h2 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
            Suggested Commands
          </h2>
          <div className="space-y-2">
            {suggestedCommands.map((command, index) => (
              <Card
                key={index}
                className="p-4 hover-elevate active-elevate-2 cursor-pointer"
                onClick={() => console.log("Use command:", command)}
                data-testid={`command-${index}`}
              >
                <p className="text-sm text-muted-foreground">{command}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
