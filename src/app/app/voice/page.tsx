"use client";

import { useState, useRef } from "react";
import { AppHeader } from "@/components/app/sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, Volume2 } from "lucide-react";

type BrowserSpeechRecognition = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  onresult: ((event: { results: Iterable<{ 0: { transcript: string } }> }) => void) | null;
  onend: (() => void) | null;
};

export default function VoicePage() {
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);

  const startRecording = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      setTranscript("Voice recognition is not supported in this browser. Try Chrome.");
      return;
    }

    const SpeechRecognitionCtor =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognitionCtor() as BrowserSpeechRecognition;
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      const text = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join("");
      setTranscript(text);
    };

    recognition.onend = () => {
      setRecording(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
    setRecording(true);
  };

  const stopRecording = () => {
    recognitionRef.current?.stop();
    setRecording(false);
  };

  const sendVoice = async () => {
    if (!transcript.trim()) return;

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: transcript,
          mode: "voice",
        }),
      });
      const data = await res.json();
      setResponse(data.content);

      if ("speechSynthesis" in window) {
        const utterance = new SpeechSynthesisUtterance(data.content);
        utterance.rate = 0.9;
        utterance.pitch = 1;
        speechSynthesis.speak(utterance);
      }
    } catch {
      setResponse(
        "I hear you. Your voice matters, and so do your feelings. Tell me more about what's going on."
      );
    }
  };

  return (
    <div>
      <AppHeader title="Voice Companion" />

      <Card glow className="max-w-2xl mx-auto">
        <CardContent className="pt-8 pb-8 text-center">
          <div className="relative mb-8">
            <div
              className={`w-32 h-32 rounded-full mx-auto flex items-center justify-center transition-all duration-300 ${
                recording
                  ? "bg-red-500/20 shadow-glow animate-pulse"
                  : "bg-primary/20"
              }`}
            >
              {recording ? (
                <MicOff className="w-12 h-12 text-red-400" />
              ) : (
                <Mic className="w-12 h-12 text-primary-light" />
              )}
            </div>
            {recording && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-40 h-40 rounded-full border-2 border-red-400/30 animate-ping" />
              </div>
            )}
          </div>

          <p className="text-muted mb-6">
            {recording
              ? "Listening... speak naturally"
              : "Tap the microphone and share what's on your mind"}
          </p>

          <div className="flex justify-center gap-3 mb-8">
            {!recording ? (
              <Button size="lg" onClick={startRecording}>
                <Mic className="w-5 h-5" />
                Start Speaking
              </Button>
            ) : (
              <Button size="lg" variant="destructive" onClick={stopRecording}>
                <MicOff className="w-5 h-5" />
                Stop
              </Button>
            )}
          </div>

          {transcript && (
            <div className="glass rounded-2xl p-4 mb-4 text-left">
              <p className="text-xs text-muted mb-1">You said:</p>
              <p className="text-sm">{transcript}</p>
              <Button size="sm" className="mt-3" onClick={sendVoice}>
                Send to Soul
              </Button>
            </div>
          )}

          {response && (
            <div className="glass rounded-2xl p-4 text-left border border-primary/20">
              <div className="flex items-center gap-2 mb-2">
                <Volume2 className="w-4 h-4 text-accent" />
                <p className="text-xs text-muted">Soul responds:</p>
              </div>
              <p className="text-sm leading-relaxed">{response}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
