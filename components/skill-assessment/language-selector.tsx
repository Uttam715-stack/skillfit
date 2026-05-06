"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Globe } from "lucide-react"

interface LanguageSelectorProps {
  onSelect: (language: string) => void
}

const languages = [
  { code: "kn", name: "ಕನ್ನಡ", englishName: "Kannada" },
  { code: "hi", name: "हिन्दी", englishName: "Hindi" },
  { code: "en", name: "English", englishName: "English" },
]

export function LanguageSelector({ onSelect }: LanguageSelectorProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <div className="w-full max-w-sm">
        {/* Logo/Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
            <Globe className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-semibold text-foreground mb-2">SkillCheck AI</h1>
          <p className="text-muted-foreground text-sm">
            Select your preferred language
          </p>
        </div>

        {/* Language Options */}
        <div className="space-y-3">
          {languages.map((lang) => (
            <Button
              key={lang.code}
              variant="outline"
              className="w-full h-16 text-lg justify-start px-6 bg-card hover:bg-secondary border-border hover:border-primary/50 transition-all"
              onClick={() => onSelect(lang.code)}
            >
              <span className="text-xl mr-4">{lang.name}</span>
              {lang.code !== "en" && (
                <span className="text-muted-foreground text-sm">
                  ({lang.englishName})
                </span>
              )}
            </Button>
          ))}
        </div>

        {/* Footer hint */}
        <p className="text-center text-muted-foreground text-xs mt-8">
          You can change language anytime
        </p>
      </div>
    </div>
  )
}
