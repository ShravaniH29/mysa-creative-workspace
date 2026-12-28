/** Shown for any address Mysa doesn't recognise. */
export default function NotFound() {
  return (
    <main id="main" className="container" style={{ padding: '96px 0' }}>
      <p className="eyebrow">Not found</p>
      <h1 className="section-title">This page isn't part of Mysa.</h1>
      <p style={{ marginTop: 16 }}>
        <a className="btn btn--primary" href="/">Back to the start</a>
      </p>
    </main>
  )
}
