import SiteNav from './SiteNav'
import Hero from './Hero'
import Problem from './Problem'
import HowItWorks from './HowItWorks'
import WhyMysa from './WhyMysa'
import Closing from './Closing'
import SiteFooter from './SiteFooter'

/**
 * The marketing landing page, rebuilt as React components.
 * Markup, class names and copy match the live site exactly, so the
 * original stylesheet (styles/baseline.css) styles it unchanged.
 */
export default function LandingPage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteNav />
      <main id="main">
        <Hero />
        <Problem />
        <HowItWorks />
        <WhyMysa />
        <Closing />
      </main>
      <SiteFooter />
    </>
  )
}
