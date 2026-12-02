"use client"

import type { ReactNode } from "react"
import { m } from "motion/react"
import { EASE_OUT } from "@/lib/motion"

export default function Template({ children }: { children: ReactNode }) {
  return (
    <m.div
      initial={{ opacity: 0.96, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: EASE_OUT }}
    >
      {children}
    </m.div>
  )
}
