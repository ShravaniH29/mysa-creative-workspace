/**
 * The hero's product preview: a cropped view into the Fenwick House project,
 * built from HTML and CSS (no screenshots). Copied unchanged from the live site.
 */
export default function ProductPreview() {
  return (
    <div
      className="preview"
      role="img"
      aria-label="Mysa workspace preview: Fenwick House brand identity, Version 03 in review, a client note pinned to the brass detail, and Decision 02 agreed by both client and designer but not yet approved."
    >
      <div className="pv-back" aria-hidden="true">
        <p className="pv-tab">Direction · Agreed</p>
        <p className="pv-back__quote">“Warm, but not rustic.”</p>
        <ul className="pv-back__lines">
          <li><span>Warm</span> through material, not nostalgia.</li>
          <li><span>Considered</span> through restraint and good paper.</li>
          <li><span>Coastal</span> in light and colour, never anchors and rope.</li>
        </ul>
      </div>

      <div className="pv-sheet" aria-hidden="true">
        <div className="pv-bar">
          <span className="pv-bar__project">Fenwick House <em>Brand identity</em></span>
          <span className="status status--review"><span className="status__mark"></span>V03 · In review</span>
        </div>
        <div className="pv-body">
          <div className="pv-art">
            <span className="pv-art__name">Fenwick House</span>
            <span className="pv-art__rule"></span>
            <span className="pv-art__sub">Whitstable · Est. 1931</span>
            <span className="pin pv-art__pin">1</span>
          </div>
          <div className="pv-margin">
            <div className="pv-note">
              <p className="pv-note__meta"><span className="pin pin--small">1</span> Clara · Client · Brass detail</p>
              <p className="pv-note__text">“I like the brass. Could the room-number style carry into signage?”</p>
              <p className="pv-note__link">Relates to <strong>Considered</strong></p>
            </div>
            <div className="pv-record">
              <p className="pv-record__id">Decision 02 · Agreed</p>
              <p className="pv-record__text">Give the wordmark more air.</p>
              <p className="pv-record__meta">Agreed by Clara and Ravi</p>
            </div>
            <p className="pv-approval">
              <span className="status status--draft"><span className="status__mark"></span>Not yet approved</span>
            </p>
          </div>
        </div>
        <ol className="thread">
          <li className="is-done">Direction</li>
          <li className="is-done">Work</li>
          <li className="is-done">Feedback</li>
          <li className="is-done">Decision</li>
          <li className="is-current">Version 03</li>
          <li>Approval</li>
        </ol>
      </div>

      <div className="pv-ref" aria-hidden="true">
        <div className="pv-ref__swatches">
          <span style={{ background: '#B08A4A' }}></span>
          <span style={{ background: '#23392F' }}></span>
          <span style={{ background: '#E8E1D3' }}></span>
        </div>
        <p className="pv-ref__title">Reference · Brass room numbers</p>
        <p className="pv-ref__note">Small, solid, made to last. Detail over decoration.</p>
      </div>
    </div>
  )
}
