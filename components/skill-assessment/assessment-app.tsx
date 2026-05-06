"use client"

import { useState, useCallback } from "react"
import { LanguageSelector } from "./language-selector"
import { InterviewScreen } from "./interview-screen"
import { ResultScreen } from "./result-screen"

type Screen = "language" | "interview" | "result"

interface Question {
  id: number
  text: string
  category: string
}

// Sample questions for electrician assessment
const sampleQuestions: Record<string, Question[]> = {
  en: [
    {
      id: 1,
      text: "Explain the step-by-step process you would follow to safely wire a new electrical outlet in a residential building.",
      category: "Installation",
    },
    {
      id: 2,
      text: "What safety precautions do you take before working on any electrical circuit? Why are they important?",
      category: "Safety",
    },
    {
      id: 3,
      text: "How would you troubleshoot a circuit breaker that keeps tripping? Walk me through your diagnostic process.",
      category: "Troubleshooting",
    },
  ],
  kn: [
    {
      id: 1,
      text: "ವಸತಿ ಕಟ್ಟಡದಲ್ಲಿ ಹೊಸ ವಿದ್ಯುತ್ ಔಟ್‌ಲೆಟ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ವೈರಿಂಗ್ ಮಾಡಲು ನೀವು ಅನುಸರಿಸುವ ಹಂತ-ಹಂತದ ಪ್ರಕ್ರಿಯೆಯನ್ನು ವಿವರಿಸಿ.",
      category: "ಅನುಸ್ಥಾಪನೆ",
    },
    {
      id: 2,
      text: "ಯಾವುದೇ ವಿದ್ಯುತ್ ಸರ್ಕ್ಯೂಟ್‌ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುವ ಮೊದಲು ನೀವು ಯಾವ ಸುರಕ್ಷತಾ ಮುನ್ನೆಚ್ಚರಿಕೆಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತೀರಿ?",
      category: "ಸುರಕ್ಷತೆ",
    },
    {
      id: 3,
      text: "ಮತ್ತೆ ಮತ್ತೆ ಟ್ರಿಪ್ ಆಗುತ್ತಿರುವ ಸರ್ಕ್ಯೂಟ್ ಬ್ರೇಕರ್ ಅನ್ನು ನೀವು ಹೇಗೆ ದೋಷ ನಿರ್ಣಯ ಮಾಡುತ್ತೀರಿ?",
      category: "ದೋಷ ನಿರ್ಣಯ",
    },
  ],
  hi: [
    {
      id: 1,
      text: "आवासीय भवन में नए इलेक्ट्रिकल आउटलेट को सुरक्षित रूप से वायर करने की चरण-दर-चरण प्रक्रिया बताएं।",
      category: "इंस्टॉलेशन",
    },
    {
      id: 2,
      text: "किसी भी इलेक्ट्रिकल सर्किट पर काम करने से पहले आप क्या सुरक्षा सावधानियां बरतते हैं? ये क्यों महत्वपूर्ण हैं?",
      category: "सुरक्षा",
    },
    {
      id: 3,
      text: "बार-बार ट्रिप होने वाले सर्किट ब्रेकर की समस्या का निदान कैसे करेंगे?",
      category: "समस्या निवारण",
    },
  ],
}

export function AssessmentApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("language")
  const [language, setLanguage] = useState("en")
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])

  const questions = sampleQuestions[language] || sampleQuestions.en

  const handleLanguageSelect = useCallback((lang: string) => {
    setLanguage(lang)
    setCurrentScreen("interview")
  }, [])

  const handleAnswerSubmit = useCallback((answer: string) => {
    setAnswers((prev) => [...prev, answer])
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
    }
  }, [currentQuestionIndex, questions.length])

  const handleFinish = useCallback(() => {
    setCurrentScreen("result")
  }, [])

  const handleRetake = useCallback(() => {
    setCurrentQuestionIndex(0)
    setAnswers([])
    setCurrentScreen("interview")
  }, [])

  const handleExit = useCallback(() => {
    setCurrentQuestionIndex(0)
    setAnswers([])
    setCurrentScreen("language")
  }, [])

  // Mock result data
  const mockResult = {
    score: 78,
    category: "needs-training" as const,
    transcript:
      "First, I would turn off the main power supply from the circuit breaker panel. Then I would use a voltage tester to make sure there is no current flowing. After that, I would install the electrical box, connect the wires following the color codes - black for hot, white for neutral, and green or bare for ground...",
    breakdown: {
      stepCoverage: 85,
      depthOfUnderstanding: 72,
      logicalReasoning: 80,
      safetyAwareness: 75,
    },
  }

  return (
    <main className="min-h-screen bg-background">
      {currentScreen === "language" && (
        <LanguageSelector onSelect={handleLanguageSelect} />
      )}
      {currentScreen === "interview" && (
        <InterviewScreen
          questions={questions}
          currentQuestionIndex={currentQuestionIndex}
          language={language}
          onAnswerSubmit={handleAnswerSubmit}
          onFinish={handleFinish}
        />
      )}
      {currentScreen === "result" && (
        <ResultScreen
          score={mockResult.score}
          category={mockResult.category}
          transcript={mockResult.transcript}
          breakdown={mockResult.breakdown}
          language={language}
          onRetake={handleRetake}
          onExit={handleExit}
        />
      )}
    </main>
  )
}
