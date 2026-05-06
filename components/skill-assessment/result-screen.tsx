"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { 
  CheckCircle, 
  AlertCircle, 
  HelpCircle, 
  AlertTriangle,
  ArrowRight,
  RotateCcw,
  FileText,
  Shield,
  Brain,
  ListChecks
} from "lucide-react"
import { cn } from "@/lib/utils"

interface ScoreBreakdown {
  stepCoverage: number
  depthOfUnderstanding: number
  logicalReasoning: number
  safetyAwareness: number
}

interface ResultScreenProps {
  score: number
  category: "job-ready" | "needs-training" | "needs-verification" | "low-confidence"
  transcript: string
  breakdown: ScoreBreakdown
  language: string
  onRetake: () => void
  onExit: () => void
}

const translations = {
  en: {
    assessmentComplete: "Assessment Complete",
    yourScore: "Your Score",
    category: "Result Category",
    transcript: "Your Response",
    scoreBreakdown: "Score Breakdown",
    stepCoverage: "Step Coverage",
    depthOfUnderstanding: "Depth of Understanding",
    logicalReasoning: "Logical Reasoning",
    safetyAwareness: "Safety Awareness",
    retake: "Retake Assessment",
    exit: "Exit",
    categories: {
      "job-ready": "Job Ready",
      "needs-training": "Needs Training",
      "needs-verification": "Needs Verification",
      "low-confidence": "Low Confidence",
    },
    categoryDescriptions: {
      "job-ready": "You have demonstrated strong practical skills and are ready for employment.",
      "needs-training": "You show potential but would benefit from additional training in some areas.",
      "needs-verification": "Your responses need further review by a human assessor.",
      "low-confidence": "We couldn&apos;t confidently assess your skills. Please consider retaking the assessment.",
    },
  },
  kn: {
    assessmentComplete: "ಮೌಲ್ಯಮಾಪನ ಮುಗಿದಿದೆ",
    yourScore: "ನಿಮ್ಮ ಅಂಕ",
    category: "ಫಲಿತಾಂಶ ವರ್ಗ",
    transcript: "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆ",
    scoreBreakdown: "ಅಂಕ ವಿಭಜನೆ",
    stepCoverage: "ಹಂತ ಕವರೇಜ್",
    depthOfUnderstanding: "ತಿಳುವಳಿಕೆಯ ಆಳ",
    logicalReasoning: "ತಾರ್ಕಿಕ ಚಿಂತನೆ",
    safetyAwareness: "ಸುರಕ್ಷತಾ ಜಾಗೃತಿ",
    retake: "ಮತ್ತೆ ಪರೀಕ್ಷೆ ತೆಗೆದುಕೊಳ್ಳಿ",
    exit: "ನಿರ್ಗಮಿಸಿ",
    categories: {
      "job-ready": "ಕೆಲಸಕ್ಕೆ ಸಿದ್ಧ",
      "needs-training": "ತರಬೇತಿ ಅಗತ್ಯ",
      "needs-verification": "ಪರಿಶೀಲನೆ ಅಗತ್ಯ",
      "low-confidence": "ಕಡಿಮೆ ವಿಶ್ವಾಸ",
    },
    categoryDescriptions: {
      "job-ready": "ನೀವು ಬಲವಾದ ಪ್ರಾಯೋಗಿಕ ಕೌಶಲ್ಯಗಳನ್ನು ಪ್ರದರ್ಶಿಸಿದ್ದೀರಿ.",
      "needs-training": "ನೀವು ಸಾಮರ್ಥ್ಯ ತೋರಿಸಿದ್ದೀರಿ ಆದರೆ ಕೆಲವು ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ತರಬೇತಿ ಅಗತ್ಯ.",
      "needs-verification": "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಗಳಿಗೆ ಮಾನವ ಮೌಲ್ಯಮಾಪಕರಿಂದ ಹೆಚ್ಚಿನ ಪರಿಶೀಲನೆ ಅಗತ್ಯ.",
      "low-confidence": "ನಿಮ್ಮ ಕೌಶಲ್ಯಗಳನ್ನು ಮೌಲ್ಯಮಾಪನ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    },
  },
  hi: {
    assessmentComplete: "मूल्यांकन पूर्ण",
    yourScore: "आपका स्कोर",
    category: "परिणाम श्रेणी",
    transcript: "आपका जवाब",
    scoreBreakdown: "स्कोर विवरण",
    stepCoverage: "चरण कवरेज",
    depthOfUnderstanding: "समझ की गहराई",
    logicalReasoning: "तार्किक सोच",
    safetyAwareness: "सुरक्षा जागरूकता",
    retake: "फिर से परीक्षा दें",
    exit: "बाहर निकलें",
    categories: {
      "job-ready": "काम के लिए तैयार",
      "needs-training": "प्रशिक्षण की जरूरत",
      "needs-verification": "सत्यापन की जरूरत",
      "low-confidence": "कम विश्वास",
    },
    categoryDescriptions: {
      "job-ready": "आपने मजबूत व्यावहारिक कौशल प्रदर्शित किया है।",
      "needs-training": "आपने क्षमता दिखाई है लेकिन कुछ क्षेत्रों में प्रशिक्षण की जरूरत है।",
      "needs-verification": "आपके जवाबों को मानव मूल्यांकनकर्ता द्वारा समीक्षा की जरूरत है।",
      "low-confidence": "हम आपके कौशल का मूल्यांकन नहीं कर सके। कृपया फिर से प्रयास करें।",
    },
  },
}

const categoryConfig = {
  "job-ready": {
    icon: CheckCircle,
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/30",
  },
  "needs-training": {
    icon: AlertCircle,
    color: "text-warning",
    bgColor: "bg-warning/10",
    borderColor: "border-warning/30",
  },
  "needs-verification": {
    icon: HelpCircle,
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    borderColor: "border-chart-2/30",
  },
  "low-confidence": {
    icon: AlertTriangle,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    borderColor: "border-destructive/30",
  },
}

const breakdownIcons = {
  stepCoverage: ListChecks,
  depthOfUnderstanding: Brain,
  logicalReasoning: FileText,
  safetyAwareness: Shield,
}

export function ResultScreen({
  score,
  category,
  transcript,
  breakdown,
  language,
  onRetake,
  onExit,
}: ResultScreenProps) {
  const t = translations[language as keyof typeof translations] || translations.en
  const config = categoryConfig[category]
  const CategoryIcon = config.icon

  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-primary"
    if (score >= 60) return "bg-warning"
    if (score >= 40) return "bg-chart-2"
    return "bg-destructive"
  }

  return (
    <div className="flex flex-col min-h-screen p-4 pb-8">
      {/* Header */}
      <div className="text-center mb-6 pt-4">
        <h1 className="text-xl font-semibold text-foreground mb-1">
          {t.assessmentComplete}
        </h1>
      </div>

      {/* Main Score Card */}
      <Card className="mb-4 border-border">
        <CardContent className="p-6 text-center">
          <p className="text-sm text-muted-foreground mb-2">{t.yourScore}</p>
          <div className="relative w-32 h-32 mx-auto mb-4">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-muted"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={`${(score / 100) * 352} 352`}
                strokeLinecap="round"
                className={cn(
                  score >= 80 && "text-primary",
                  score >= 60 && score < 80 && "text-warning",
                  score >= 40 && score < 60 && "text-chart-2",
                  score < 40 && "text-destructive"
                )}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-4xl font-bold text-foreground">{score}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Card */}
      <Card className={cn("mb-4 border", config.borderColor, config.bgColor)}>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className={cn("p-2 rounded-lg", config.bgColor)}>
              <CategoryIcon className={cn("w-6 h-6", config.color)} />
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground mb-0.5">{t.category}</p>
              <p className={cn("font-semibold", config.color)}>
                {t.categories[category]}
              </p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            {t.categoryDescriptions[category]}
          </p>
        </CardContent>
      </Card>

      {/* Score Breakdown */}
      <Card className="mb-4 border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">{t.scoreBreakdown}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {(Object.entries(breakdown) as [keyof ScoreBreakdown, number][]).map(
            ([key, value]) => {
              const Icon = breakdownIcons[key]
              const labelKey = key as keyof typeof t
              return (
                <div key={key} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-foreground">
                        {t[labelKey] as string}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      {value}%
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={cn("h-full rounded-full transition-all", getScoreColor(value))}
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              )
            }
          )}
        </CardContent>
      </Card>

      {/* Transcript Card */}
      <Card className="mb-6 border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">{t.transcript}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground leading-relaxed italic">
            &ldquo;{transcript}&rdquo;
          </p>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="mt-auto space-y-3">
        <Button
          className="w-full h-14 text-lg"
          onClick={onExit}
        >
          {t.exit}
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
        <Button
          variant="outline"
          className="w-full h-12"
          onClick={onRetake}
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          {t.retake}
        </Button>
      </div>
    </div>
  )
}
