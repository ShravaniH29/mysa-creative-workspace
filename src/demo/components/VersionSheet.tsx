import ArtFigure from './ArtFigure'
import StatusTag from './StatusTag'
import { reviewState, versionLabel } from '../lib'
import { useDemo } from '../store'
import type { Project, Version } from '../types'

/** The large artwork with its title line underneath, used on several pages. */
export default function VersionSheet({ project, version, pins }: { project: Project; version: Version; pins?: { n: number; area: string }[] }) {
  const { state } = useDemo()
  return (
    <div className="sheet sheet--flush">
      <ArtFigure project={project} version={version} pins={pins} />
      <div className="version-meta">
        <span className="version-meta__title">{versionLabel(version)} · {version.title}</span>
        <StatusTag status={reviewState(state, version.id)} />
      </div>
    </div>
  )
}
