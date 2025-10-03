"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface PromptInputContextType {
  value: string
  onValueChange: (value: string) => void
  isLoading: boolean
  onSubmit: () => void
}

const PromptInputContext = React.createContext<PromptInputContextType | null>(null)

function usePromptInput() {
  const context = React.useContext(PromptInputContext)
  if (!context) {
    throw new Error("usePromptInput must be used within a PromptInput")
  }
  return context
}

interface PromptInputProps {
  value: string
  onValueChange: (value: string) => void
  isLoading: boolean
  onSubmit: () => void
  className?: string
  children: React.ReactNode
}

export function PromptInput({
  value,
  onValueChange,
  isLoading,
  onSubmit,
  className,
  children,
}: PromptInputProps) {
  return (
    <PromptInputContext.Provider value={{ value, onValueChange, isLoading, onSubmit }}>
      <div className={cn("relative", className)}>
        {children}
      </div>
    </PromptInputContext.Provider>
  )
}

interface PromptInputTextareaProps {
  placeholder?: string
  className?: string
}

export function PromptInputTextarea({ placeholder, className }: PromptInputTextareaProps) {
  const { value, onValueChange, isLoading } = usePromptInput()
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      if (value.trim() && !isLoading) {
        usePromptInput().onSubmit()
      }
    }
  }

  return (
    <textarea
      value={value}
      onChange={(e) => onValueChange(e.target.value)}
      onKeyDown={handleKeyDown}
      placeholder={placeholder}
      disabled={isLoading}
      className={cn(
        "w-full resize-none border-0 bg-transparent p-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-0 disabled:cursor-not-allowed disabled:opacity-50",
        "min-h-[60px] max-h-[200px]",
        "rounded-xl border border-input bg-background",
        className
      )}
      rows={1}
      style={{
        height: "auto",
        minHeight: "60px",
      }}
      onInput={(e) => {
        const target = e.target as HTMLTextAreaElement
        target.style.height = "auto"
        target.style.height = Math.min(target.scrollHeight, 200) + "px"
      }}
    />
  )
}

interface PromptInputActionsProps {
  className?: string
  children: React.ReactNode
}

export function PromptInputActions({ className, children }: PromptInputActionsProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {children}
    </div>
  )
}

interface PromptInputActionProps {
  tooltip?: string
  className?: string
  children: React.ReactNode
}

export function PromptInputAction({ tooltip, className, children }: PromptInputActionProps) {
  return (
    <div className={cn("", className)} title={tooltip}>
      {children}
    </div>
  )
}
