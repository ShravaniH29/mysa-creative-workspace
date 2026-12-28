import type { CSSProperties } from 'react'
import { PIN_POSITIONS, versionLabel } from '../lib'
import type { Project, Version } from '../types'

/**
 * The version's artwork: a wordmark drawn with CSS from the version's
 * art settings, with numbered feedback pins placed by area.
 */
export default function ArtFigure({ project, version, size = 'large', pins = [] }: {
  project: Project
  version: Version
  size?: 'large'
  pins?: { n: number; area: string }[]
}) {
  const a = version.artwork || {}
  const style = {
    '--art-bg': a.bg || '#E9E5DC',
    '--art-fg': a.fg || '#1D1A2B',
    '--art-accent': a.accent || '#4434C8',
    '--art-track': `${Number(a.track) || 0}em`,
  } as CSSProperties

  return (
    <figure className={`art art--${size}`} style={style}>
      {a.rope ? <span className="art__rope" aria-hidden="true"></span> : null}
      <p className={`art__name${a.italic ? ' is-italic' : ''}`}>{project.name}</p>
      <span className="art__rule" aria-hidden="true"></span>
      <p className="art__sub">{a.sub || project.type}</p>
      {pins.map(({ n, area }) => {
        const [x, y] = PIN_POSITIONS[area] || PIN_POSITIONS.General
        return <span key={n} className="pin art__pin" style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true">{n}</span>
      })}
      <figcaption className="visually-hidden">{project.name} {versionLabel(version)}: {version.summary}</figcaption>
    </figure>
  )
}
