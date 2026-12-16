"use client"

import { useId, type ReactNode } from "react"

import Button from "@/src/components/ui/Button"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/Card"

import { BorderBeam } from "@/components/ui/border-beam"

export interface AuthCardProps {
  title: string
  description: string
  submitLabel: string
  children: ReactNode
  onSubmit?: (
    e: React.FormEvent<HTMLFormElement>
  ) => void
}

export function AuthCard({
  title,
  description,
  submitLabel,
  children,
  onSubmit,
}: AuthCardProps) {
  const formId = useId()

  return (
    <Card
      className="
        relative
        w-full
        max-w-sm
        overflow-hidden
        rounded-3xl
        border
        border-slate-900
        bg-slate-950/90
        backdrop-blur-xl
        shadow-[0_20px_80px_-20px_rgba(0,0,0,0.85)]
      "
    >
      <CardHeader
        className="
          border-b
          border-slate-900
          p-8
        "
      >
        <CardTitle className="text-white">
          {title}
        </CardTitle>

        <CardDescription className="text-slate-300">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="p-8">
        <form
          id={formId}
          onSubmit={onSubmit}
        >
          <div className="grid gap-5">
            {children}
          </div>
        </form>
      </CardContent>

      <CardFooter
        className="
          border-t
          border-slate-900
          p-6
        "
      >
        <Button
          form={formId}
          type="submit"
          className="
            h-11
            w-full
            rounded-2xl
            bg-blue-600
            text-white
            hover:bg-gray-600
            "
          
        >
          {submitLabel}
        </Button>
      </CardFooter>

      {/* Efeito animado na borda */}
      <BorderBeam
        duration={8}
        size={160}
        borderWidth={2}
      />
    </Card>
  )
}