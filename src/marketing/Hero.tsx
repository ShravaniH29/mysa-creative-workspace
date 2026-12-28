import ProductPreview from './ProductPreview'
import { DEMO_WORKSPACE_URL } from './links'

/** Hero: the promise, the two actions, and the product preview. */
export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">A workspace for designers and their clients</p>
          <h1 id="hero-title" className="hero__title">
            Keep the idea, the work and the decisions connected.
          </h1>
          <p className="hero__lede">
            Mysa holds a creative project together: the brief in your client's own words, the work,
            the feedback pinned to it, and every decision that shaped the next version.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href={DEMO_WORKSPACE_URL}>Open the demo workspace</a>
            <a className="btn btn--ghost" href="#how">
              See how it works <span aria-hidden="true">→</span>
            </a>
          </div>
          <p className="hero__note">The demo runs in your browser. No account needed.</p>
        </div>
        <ProductPreview />
      </div>
    </section>
  )
}
