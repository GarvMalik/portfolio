import Link, { type LinkProps } from "next/link"
import type { AnchorHTMLAttributes, ReactNode } from "react"

type TransitionLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    children: ReactNode
  }

export function TransitionLink({ children, ...rest }: TransitionLinkProps) {
  return <Link {...rest}>{children}</Link>
}
