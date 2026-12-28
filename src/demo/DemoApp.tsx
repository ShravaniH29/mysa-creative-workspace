import { Route, Routes } from 'react-router-dom'
import { DemoProvider, useDemo } from './store'
import Toast from './components/Toast'
import ProjectDialog from './components/ProjectDialog'
import DecisionDialog from './components/DecisionDialog'
import DeliverableDialog from './components/DeliverableDialog'
import VersionDialog from './components/VersionDialog'
import ProjectsView from './views/ProjectsView'
import ProjectPage from './views/ProjectPage'
import NotFoundView from './views/NotFoundView'

/**
 * The account-free demo workspace, served at /demo.
 * Everything here runs in the browser and saves to localStorage.
 * It is kept separate from the real, signed-in app that comes later.
 *
 * Batch 1 (14 Dec 2026): two more dialogs, for deliverables and versions.
 */
export default function DemoApp() {
  return (
    <DemoProvider>
      <Routes>
        <Route index element={<ProjectsView />} />
        <Route path="p/:projectId/:section?/:sub?" element={<ProjectPage />} />
        <Route path="*" element={<NotFoundView />} />
      </Routes>
      <Dialogs />
      <Toast />
    </DemoProvider>
  )
}

function Dialogs() {
  const { dialog } = useDemo()
  if (dialog?.kind === 'project') return <ProjectDialog />
  if (dialog?.kind === 'decision') return <DecisionDialog projectId={dialog.projectId} feedbackId={dialog.feedbackId} />
  if (dialog?.kind === 'deliverable') return <DeliverableDialog projectId={dialog.projectId} deliverableId={dialog.deliverableId} />
  if (dialog?.kind === 'version') return <VersionDialog projectId={dialog.projectId} deliverableId={dialog.deliverableId} versionId={dialog.versionId} />
  return null
}
