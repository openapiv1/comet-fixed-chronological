"use client"

import {
  PromptInput,
  PromptInputAction,
  PromptInputActions,
  PromptInputTextarea,
} from "@/components/prompt-kit/prompt-input"
import { Button } from "@/components/ui/button"
import { ArrowUp, Square } from "lucide-react"

interface InputProps {
  input: string;
  handleInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  isInitializing: boolean;
  isLoading: boolean;
  status: string;
  stop: () => void;
}

export const Input = ({
  input,
  handleInputChange,
  isInitializing,
  isLoading,
  status,
  stop,
}: InputProps) => {
  const handleSubmit = () => {
    // This will be handled by the form submission in the parent component
  }

  const handleValueChange = (value: string) => {
    // Convert to the expected event format
    const syntheticEvent = {
      target: { value }
    } as React.ChangeEvent<HTMLInputElement>
    handleInputChange(syntheticEvent)
  }

  const isLoadingOrSubmitted = status === "streaming" || status === "submitted" || isLoading

  return (
    <PromptInput
      value={input}
      onValueChange={handleValueChange}
      isLoading={isLoadingOrSubmitted}
      onSubmit={handleSubmit}
      className="w-full relative"
    >
      <div className="flex items-end gap-2">
        <div className="flex-1">
          <PromptInputTextarea 
            placeholder="Tell me what to do..." 
            className="pr-12"
          />
        </div>
      </div>
      <PromptInputActions className="absolute right-3 bottom-3">
        <PromptInputAction
          tooltip={isLoadingOrSubmitted ? "Stop generation" : "Send message"}
        >
          <Button
            variant="default"
            size="icon"
            className="h-8 w-8 rounded-full"
            onClick={isLoadingOrSubmitted ? stop : handleSubmit}
            disabled={isInitializing || (!input.trim() && !isLoadingOrSubmitted)}
            type={isLoadingOrSubmitted ? "button" : "submit"}
          >
            {isLoadingOrSubmitted ? (
              <Square className="size-4 fill-current" />
            ) : (
              <ArrowUp className="size-4" />
            )}
          </Button>
        </PromptInputAction>
      </PromptInputActions>
    </PromptInput>
  )
}
