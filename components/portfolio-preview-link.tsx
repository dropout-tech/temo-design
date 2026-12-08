"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { PortfolioProjectLink } from "@/components/portfolio-project-link"
import type { FilterState } from "@/lib/portfolio-navigation"
import styles from "./portfolio-preview-link.module.css"

export function PortfolioPreviewLink({ href, title, year, filters, children }: {
  href: string
  title: string
  year: string
  filters: FilterState
  children: ReactNode
}) {
  const [preview, setPreview] = useState(false)
  const linkRef = useRef<HTMLAnchorElement>(null)
  const pointerType = useRef("")

  useEffect(() => {
    if (!preview) return
    const dismiss = (event: PointerEvent) => {
      if (!linkRef.current?.contains(event.target as Node)) setPreview(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreview(false)
    }
    document.addEventListener("pointerdown", dismiss, true)
    document.addEventListener("keydown", escape)
    return () => {
      document.removeEventListener("pointerdown", dismiss, true)
      document.removeEventListener("keydown", escape)
    }
  }, [preview])

  return (
    <PortfolioProjectLink
      ref={linkRef}
      href={href}
      filters={filters}
      className={styles.card}
      data-preview={preview ? "open" : "closed"}
      aria-label={`查看 ${title}${year ? `，${year}` : ""}`}
      onPointerDown={(event) => { pointerType.current = event.pointerType }}
      onBlur={() => setPreview(false)}
      onClick={(event) => {
        // Keyboard/assistive activation and modified clicks keep native link behavior.
        if (event.detail === 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        const touch = pointerType.current === "touch" || pointerType.current === "pen"
        if (touch && !preview) {
          event.preventDefault()
          setPreview(true)
        }
      }}
    >
      {children}
      <div className={styles.preview}>
        <h3 className="text-base font-bold leading-relaxed text-balance">{title}</h3>
        {year && <p className="mt-3 text-sm">{year}</p>}
      </div>
    </PortfolioProjectLink>
  )
}
