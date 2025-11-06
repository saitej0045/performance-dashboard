import * as React from "react"
import { cn } from "@/lib/utils"

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
  "rounded-xl bg-linear-to-br from-white/60 via-slate-50 to-white shadow-lg border border-transparent overflow-hidden text-gray-900 dark:from-gray-800 dark:via-gray-900 dark:to-gray-950 dark:text-gray-50",
        className
      )}
      {...props}
    />
  )
}

export function CardHeader({ className, ...props }: CardProps) {
  return <div className={cn("flex flex-col space-y-1 p-4", className)} {...props} />
}

export function CardTitle({ className, ...props }: CardProps) {
  return <h3 className={cn("font-semibold leading-none tracking-tight text-sm", className)} {...props} />
}

export function CardContent({ className, ...props }: CardProps) {
  return <div className={cn("p-4 pt-0", className)} {...props} />
}