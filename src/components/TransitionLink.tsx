"use client"

import Link, { type LinkProps } from "next/link"
import { useRouter, usePathname } from "next/navigation"
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react"

type TransitionLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    children: ReactNode
  }

export function TransitionLink({
  href,
  onClick,
  children,
  ...rest
}: TransitionLinkProps) {
  const router = useRouter()
  const pathname = usePathname()

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented) return
    if (
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      rest.target === "_blank"
    ) {
      return
    }

    const targetHref = typeof href === "string" ? href : href.pathname ?? ""
    if (!targetHref || targetHref.startsWith("#") || targetHref === pathname) {
      return
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void
    }

    if (!prefersReduced && typeof doc.startViewTransition === "function") {
      e.preventDefault()
      doc.startViewTransition(() => {
        router.push(targetHref)
      })
    }
  }

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  )
}
