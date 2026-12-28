import type { ReactNode } from 'react'

/** The heading block at the top of every workspace page. */
export default function PageHead({ eyebrow, title, sub, aside }: { eyebrow: string; title: string; sub?: ReactNode; aside?: ReactNode }) {
  return (
    <header className="page-head">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-title">{title}</h1>
        {sub ? <p className="page-sub">{sub}</p> : null}
      </div>
      {aside}
    </header>
  )
}
