import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Mic, MicOff, Square, RotateCcw, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LANGUAGES } from '@/lib/mockData';

const LANG_MAP = {
  en: 'en-IN', hi: 'hi-IN', ta: 'ta-IN', te: 'te-IN',
  bn: 'bn-IN', mr: 'mr-IN', gu: 'gu-IN', kn: 'kn-IN',
  ml: 'ml-IN', pa: 'pa-IN',
};

const MOCK_TRANSCRIPTS = [
  'Premium quality wooden dining table for six people',
  'Steel TMT bars 12mm Fe-500D grade for construction',
  'Pure cotton fabric roll width 44 inches printed design',
  'Industrial packaging box corrugated board 5 ply',
  'Organic turmeric powder 500 gram pack',
];

export default function VoiceRecorder({ language = 'en', onTranscript }) {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [supported, setSupported] = useState(true);
  const [duration, setDuration] = useState(0);
  const recognitionRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSupported(false);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch {}
      }
    };
  }, []);

  const startRecording = useCallback(() => {
    setTranscript('');
    setDuration(0);
    setIsRecording(true);
    setIsPaused(false);

    timerRef.current = setInterval(() => setDuration(d => d + 1), 1000);

    if (supported) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = LANG_MAP[language] || 'en-IN';
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onresult = (event) => {
        let result = '';
        for (let i = 0; i < event.results.length; i++) {
          result += event.results[i][0].transcript;
        }
        setTranscript(result);
      };

      recognition.onerror = () => {
        stopRecording();
      };

      recognition.onend = () => {
        if (isRecording && !isPaused) {
          try { recognition.start(); } catch {}
        }
      };

      recognition.start();
      recognitionRef.current = recognition;
    } else {
      // Mock fallback
      setTimeout(() => {
        const mock = MOCK_TRANSCRIPTS[Math.floor(Math.random() * MOCK_TRANSCRIPTS.length)];
        let i = 0;
        const interval = setInterval(() => {
          i += 3;
          setTranscript(mock.slice(0, i));
          if (i >= mock.length) clearInterval(interval);
        }, 100);
      }, 1000);
    }
  }, [language, supported, isRecording, isPaused]);

  const stopRecording = useCallback(() => {
    setIsRecording(false);
    setIsPaused(false);
    if (timerRef.current) clearInterval(timerRef.current);
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch {}
    }
  }, []);

  const handleUseTranscript = () => {
    if (transcript.trim() && onTranscript) {
      onTranscript(transcript.trim());
    }
    setTranscript('');
    setDuration(0);
  };

  const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  const langInfo = LANGUAGES.find(l => l.code === language);

  return (
    <div className="space-y-3">
      {/* Recording Controls */}
      <div className="flex items-center gap-3">
        {!isRecording ? (
          <Button
            onClick={startRecording}
            className="gap-2 bg-gradient-to-r from-primary to-orange-500 hover:from-primary/90 hover:to-orange-500/90 shadow-lg shadow-primary/25"
          >
            <Mic className="w-4 h-4" />
            Start Recording
          </Button>
        ) : (
          <>
            <Button onClick={stopRecording} variant="destructive" size="sm" className="gap-1.5">
              <Square className="w-3.5 h-3.5" />
              Stop
            </Button>
            <Button onClick={() => { setTranscript(''); startRecording(); }} variant="outline" size="sm" className="gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" />
              Retry
            </Button>
          </>
        )}

        {isRecording && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-2.5 h-2.5 rounded-full bg-destructive animate-pulse" />
            <span className="font-mono">{formatTime(duration)}</span>
            <span className="text-xs">• {langInfo?.nativeName || 'English'}</span>
          </div>
        )}
      </div>

      {/* Waveform Animation */}
      {isRecording && (
        <div className="flex items-center justify-center gap-1 h-10 bg-muted/50 rounded-lg px-4">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="w-1 bg-primary/60 rounded-full waveform-bar"
              style={{
                animationDelay: `${i * 0.08}s`,
                height: '4px',
              }}
            />
          ))}
        </div>
      )}

      {/* Transcript Display */}
      {transcript && (
        <div className="bg-muted/40 border border-border/60 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Loader2 className={`w-3 h-3 ${isRecording ? 'animate-spin' : 'hidden'}`} />
            <span>{isRecording ? 'Listening...' : 'Transcription complete'}</span>
          </div>
          <p className="text-sm font-medium leading-relaxed">{transcript}</p>
          {!isRecording && (
            <Button onClick={handleUseTranscript} size="sm" className="bg-primary hover:bg-primary/90">
              Use This Text
            </Button>
          )}
        </div>
      )}

      {!supported && (
        <p className="text-xs text-muted-foreground">
          ℹ️ Speech Recognition not supported in this browser. Using simulated transcription.
        </p>
      )}
    </div>
  );
}