import * as React from "react"
import { cn } from "@/src/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = "button"
    return (
      <Comp
        className={cn(
          "inline-flex flex-row items-center justify-center whitespace-nowrap rounded-[4px] text-[13px] font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-[#3b82f6] text-white hover:bg-[#3b82f6]/90 border border-[#3b82f6] shadow-sm": variant === "default",
            "bg-red-600 text-white hover:bg-red-600/90": variant === "destructive",
            "border border-[#333] bg-transparent hover:bg-[#333]/50 hover:text-white": variant === "outline",
            "bg-[#27272a] text-[#fafafa] hover:bg-[#27272a]/80": variant === "secondary",
            "hover:bg-[#27272a]/50 hover:text-[#fafafa] text-[#a1a1aa]": variant === "ghost",
            "text-[#3b82f6] underline-offset-4 hover:underline": variant === "link",
            "h-9 px-4 py-2": size === "default",
            "h-8 px-3 text-xs": size === "sm",
            "h-10 px-8": size === "lg",
            "h-9 w-9": size === "icon",
          },
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
