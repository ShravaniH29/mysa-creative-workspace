import { DEMO_WORKSPACE_URL } from './links'

/** Site footer. */
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <a className="wordmark wordmark--small" href="/" aria-label="Mysa home">
            mysa<span className="wordmark__dot" aria-hidden="true"></span>
          </a>
          <p className="site-footer__text">
            A creative collaboration workspace for designers and their clients. Prototype, 2026.
          </p>
        </div>
        <nav className="site-footer__links" aria-label="Footer">
          <a href="#problem">The problem</a>
          <a href="#how">How it works</a>
          <a href={DEMO_WORKSPACE_URL}>Workspace demo</a>
        </nav>
      </div>
    </footer>
  )
}
