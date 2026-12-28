import { Link } from 'react-router-dom'
import Shell from '../components/Shell'
import PageHead from '../components/PageHead'
import EmptyState from '../components/EmptyState'
import { demoPath } from '../lib'

/** Shown when a demo project or address doesn't exist. */
export default function NotFoundView() {
  return (
    <Shell title="Not found · Mysa">
      <PageHead eyebrow="Not found" title="This project isn't here" />
      <EmptyState
        title="It may have been removed"
        text="If you reset the demo data, projects you created are cleared."
        action={<Link className="btn btn--secondary" to={demoPath.projects()}>Back to projects</Link>}
      />
    </Shell>
  )
}
