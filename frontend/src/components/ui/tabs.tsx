"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

const Tabs = ({ children, defaultValue, className }: any) => {
  const [value, setValue] = React.useState(defaultValue)
  return (
    <div className={cn("space-y-2", className)}>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as any, { value, setValue })
        }
        return child
      })}
    </div>
  )
}

const TabsList = ({ children, value, setValue, className }: any) => (
  <div className={cn("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground", className)}>
    {React.Children.map(children, (child) => {
      if (React.isValidElement(child)) {
        return React.cloneElement(child as any, { value, setValue })
      }
      return child
    })}
  </div>
)

const TabsTrigger = ({ children, value, setValue, className, value: triggerValue }: any) => (
  <button
    onClick={() => setValue(triggerValue)}
    className={cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
      value === triggerValue ? "bg-background text-foreground shadow" : "hover:text-foreground",
      className
    )}
  >
    {children}
  </button>
)

const TabsContent = ({ children, value, className, value: contentValue }: any) => (
  value === contentValue ? <div className={cn("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", className)}>{children}</div> : null
)

export { Tabs, TabsList, TabsTrigger, TabsContent }
