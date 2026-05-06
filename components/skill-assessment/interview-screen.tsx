"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Mic, Square, Loader2, ChevronRight, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"

type RecordingState = "idle" | "recording" | "processing"

interface Question {
  id: number
  text: string
  category: string
}

interface InterviewScreenProps {
  questions: Question[]
  currentQuestionIndex: number
  language: string
  onAnswerSubmit: (answer: string) => void
  onFinish: () => void
}

const translations = {
  en: {
    question: "Question",
    of: "of",
    tapToRecord: "Tap to record your answer",
    recording: "Recording...",
    processing: "Processing your answer...",
    next: "Next Question",
    finish: "Finish Assessment",
    stopRecording: "Tap to stop",
  },
  kn: {
    question: "ಪ್ರಶ್ನೆ",
    of: "ರಲ್ಲಿ",
    tapToRecord: "ನಿಮ್ಮ ಉತ್ತರವನ್ನು ರೆಕಾರ್ಡ್ ಮಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
    recording: "ರೆಕಾರ್ಡ್ ಆಗುತ್ತಿದೆ...",
    processing: "ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗುತ್ತಿದೆ...",
    next: "ಮುಂದಿನ ಪ್ರಶ್ನೆ",
    finish: "ಮೌಲ್ಯಮಾಪನ ಮುಗಿಸಿ",
    stopRecording: "ನಿಲ್ಲಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
  },
  hi: {
    question: "प्रश्न",
    of: "में से",
    tapToRecord: "अपना जवाब रिकॉर्ड करने के लिए टैप करें",
    recording: "रिकॉर्डिंग...",
    processing: "आपके जवाब को प्रोसेस किया जा रहा है...",
    next: "अगला प्रश्न",
    finish: "मूल्यांकन समाप्त करें",
    stopRecording: "रोकने के लिए टैप करें",
  },
}

export function InterviewScreen({
  questions,
  currentQuestionIndex,
  language,
  onAnswerSubmit,
  onFinish,
}: InterviewScreenProps) {
  const [recordingState, setRecordingState] = useState<RecordingState>("idle")
  const [recordingTime, setRecordingTime] = useState(0)
  const [hasAnswered, setHasAnswered] = useState(false)

  const t = translations[language as keyof typeof translations] || translations.en
  const currentQuestion = questions[currentQuestionIndex]
  const isLastQuestion = currentQuestionIndex === questions.length - 1
  const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (recordingState === "recording") {
      interval = setInterval(() => {
        setRecordingTime((prev) => prev + 1)
      }, 1000)
    } else {
      setRecordingTime(0)
    }
    return () => clearInterval(interval)
  }, [recordingState])

  const handleMicPress = useCallback(() => {
    if (recordingState === "idle") {
      setRecordingState("recording")
    } else if (recordingState === "recording") {
      setRecordingState("processing")
      // Simulate processing
      setTimeout(() => {
        setRecordingState("idle")
        setHasAnswered(true)
        onAnswerSubmit("Simulated answer transcript")
      }, 2000)
    }
  }, [recordingState, onAnswerSubmit])

  const handleNext = () => {
    setHasAnswered(false)
    if (isLastQuestion) {
      onFinish()
    } else {
      onAnswerSubmit("")
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="flex flex-col min-h-screen p-4 pb-8">
      {/* Progress Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">
            {t.question} {currentQuestionIndex + 1} {t.of} {questions.length}
          </span>
          <span className="text-sm font-medium text-primary">
            {currentQuestion.category}
          </span>
        </div>
        <Progress value={progressPercent} className="h-2" />
      </div>

      {/* Question Card */}
      <Card className="flex-1 mb-6 border-border">
        <CardContent className="p-6">
          <p className="text-lg leading-relaxed text-foreground">
            {currentQuestion.text}
          </p>
        </CardContent>
      </Card>

      {/* Recording Section */}
      <div className="flex flex-col items-center gap-4">
        {/* Recording State Indicator */}
        <div className="h-6">
          {recordingState === "idle" && !hasAnswered && (
            <p className="text-sm text-muted-foreground">{t.tapToRecord}</p>
          )}
          {recordingState === "recording" && (
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-destructive rounded-full animate-pulse" />
              <span className="text-sm text-foreground">{t.recording}</span>
              <span className="text-sm font-mono text-muted-foreground">
                {formatTime(recordingTime)}
              </span>
            </div>
          )}
          {recordingState === "processing" && (
            <div className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-primary" />
              <span className="text-sm text-muted-foreground">{t.processing}</span>
            </div>
          )}
          {hasAnswered && recordingState === "idle" && (
            <div className="flex items-center gap-2 text-primary">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm">Answer recorded</span>
            </div>
          )}
        </div>

        {/* Microphone Button */}
        <button
          onClick={handleMicPress}
          disabled={recordingState === "processing"}
          className={cn(
            "relative w-24 h-24 rounded-full transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-primary/30",
            recordingState === "idle" && "bg-primary hover:bg-primary/90",
            recordingState === "recording" && "bg-destructive animate-pulse",
            recordingState === "processing" && "bg-muted cursor-not-allowed"
          )}
          aria-label={recordingState === "recording" ? t.stopRecording : t.tapToRecord}
        >
          {/* Ripple effect for recording */}
          {recordingState === "recording" && (
            <>
              <span className="absolute inset-0 rounded-full bg-destructive/30 animate-ping" />
              <span className="absolute inset-[-8px] rounded-full bg-destructive/20 animate-pulse" />
            </>
          )}
          
          {recordingState === "recording" ? (
            <Square className="w-8 h-8 mx-auto text-destructive-foreground" />
          ) : recordingState === "processing" ? (
            <Loader2 className="w-8 h-8 mx-auto animate-spin text-muted-foreground" />
          ) : (
            <Mic className="w-8 h-8 mx-auto text-primary-foreground" />
          )}
        </button>

        {recordingState === "recording" && (
          <p className="text-xs text-muted-foreground">{t.stopRecording}</p>
        )}
      </div>

      {/* Next/Finish Button */}
      <div className="mt-auto pt-6">
        <Button
          className="w-full h-14 text-lg"
          onClick={handleNext}
          disabled={!hasAnswered || recordingState !== "idle"}
        >
          {isLastQuestion ? t.finish : t.next}
          <ChevronRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  )
}
