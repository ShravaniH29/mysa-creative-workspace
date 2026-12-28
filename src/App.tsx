import { Routes, Route } from 'react-router-dom'
import LandingPage from './marketing/LandingPage'
import NotFound from './marketing/NotFound'
import DemoApp from './demo/DemoApp'

/**
 * Top-level routes.
 * "/"       the marketing site
 * "/demo/*" the account-free demo workspace (browser storage only)
 * The signed-in app for real projects is added in a later stage.
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/demo/*" element={<DemoApp />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
