'use client'
import { useEffect, useRef, useState } from 'react'

/** Flips the theme. The saved choice is applied before first paint in layout.tsx. */
export function ThemeToggle() {
  return (
    <button
      type="button"
      className="icon"
      aria-label="Switch between light and dark"
      onClick={() => {
        const root = document.documentElement
        const next = root.dataset.theme === 'light' ? 'dark' : 'light'
        root.dataset.theme = next
        try { localStorage.setItem('gm-theme', next) } catch {}
      }}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor" />
      </svg>
    </button>
  )
}

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  useEffect(() => {
    if (state === 'idle') return
    const t = setTimeout(() => setState('idle'), 4000)
    return () => clearTimeout(t)
  }, [state])
  return (
    <>
      <button
        type="button"
        className="btn"
        onClick={() => navigator.clipboard.writeText(email).then(() => setState('copied'), () => setState('failed'))}
      >
        {state === 'copied' ? 'Copied' : state === 'failed' ? 'Couldn’t copy' : 'Copy address'}
      </button>
      <span role="status" className="sr-only">
        {state === 'copied' && 'Email address copied'}
        {state === 'failed' && 'Copying failed. The address is shown above.'}
      </span>
    </>
  )
}

/** Wraps a picture in a button that opens the full image in a native dialog. */
export function Zoom({ src, w, h, alt, children }: { src: string; w: number; h: number; alt: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (open) ref.current?.showModal()
  }, [open])
  return (
    <>
      <button type="button" className="zoom" aria-label={`Enlarge image: ${alt}`} onClick={() => setOpen(true)}>
        {children}
        <span className="zoom-tag" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 2h5v5M7 14H2V9M14 2 9.5 6.5M2 14l4.5-4.5" /></svg>
        </span>
      </button>
      {open && (
        <dialog ref={ref} className="viewer" aria-label={alt} onClose={() => setOpen(false)} onClick={e => { if (e.target === e.currentTarget) ref.current?.close() }}>
          <button type="button" className="btn viewer-close" onClick={() => ref.current?.close()}>Close</button>
          <div className="viewer-pan" onClick={e => { if (e.target === e.currentTarget) ref.current?.close() }} tabIndex={0} role="group" aria-label="Image. Scroll to see all of it.">
            {/* The original file, so small interface text stays readable. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} width={w} height={h} className={w > h ? 'land' : 'port'} />
          </div>
        </dialog>
      )}
    </>
  )
}
