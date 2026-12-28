import { DEMO_WORKSPACE_URL } from './links'

/** The landing page header: wordmark, section links and "Open workspace". */
export default function SiteNav() {
  return (
    <header className="site-nav">
      <div className="container site-nav__inner">
        <a className="wordmark" href="/" aria-label="Mysa home">
          mysa<span className="wordmark__dot" aria-hidden="true"></span>
        </a>
        <nav className="site-nav__links" aria-label="Main">
          <a href="#problem">The problem</a>
          <a href="#how">How it works</a>
          <a href="#product">Why Mysa</a>
        </nav>
        <a className="btn btn--primary btn--small" href={DEMO_WORKSPACE_URL}>
          Open workspace
        </a>
      </div>
    </header>
  )
}
