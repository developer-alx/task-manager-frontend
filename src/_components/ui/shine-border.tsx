"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type ShineBorderProps = React.HTMLAttributes<HTMLDivElement>

export function ShineBorder({ className, ...props }: ShineBorderProps) {
  return (
    <div
      className={cn(
        "shine-border pointer-events-none absolute inset-0 size-full rounded-[inherit] will-change-[background-position]",
        className
      )}
      {...props}
    />
  )
}
