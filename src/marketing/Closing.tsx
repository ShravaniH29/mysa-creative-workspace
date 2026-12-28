import { DEMO_WORKSPACE_URL, NEW_PROJECT_URL } from './links'

/** Closing call to action: "Start with one project". */
export default function Closing() {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="container closing__inner">
        <p className="eyebrow eyebrow--on-dark">Start with one project</p>
        <h2 id="closing-title" className="closing__title">Show the work. Keep the reasons.</h2>
        <div className="closing__actions">
          <a className="btn btn--light" href={DEMO_WORKSPACE_URL}>Open the demo workspace</a>
          {/* Was a <button> that opened the new-project dialog in the old app.
              It's a link for now, and becomes the real dialog with the demo workspace. */}
          <a className="btn btn--outline-light" href={NEW_PROJECT_URL}>Start a new project</a>
        </div>
      </div>
    </section>
  )
}
