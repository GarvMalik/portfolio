export const EASE_OUT = [0.22, 1, 0.36, 1] as const

export const SPRING_SNAPPY = {
  type: "spring",
  stiffness: 440,
  damping: 34,
  mass: 0.8,
} as const

export const SPRING_GENTLE = {
  type: "spring",
  stiffness: 320,
  damping: 30,
} as const

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
} as const
