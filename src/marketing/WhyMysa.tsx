/** "Why not a project tool": the comparison table and the two audience notes. */
const ROWS: [string, string][] = [
  ['Tasks and due dates', "The brief in the client's own words"],
  ['Comment threads', 'Feedback pinned to the exact version and area'],
  ['Status changes', 'Decisions with what changes, what stays and why'],
  ['The latest file', 'Every version, and the decision that produced it'],
  ['A checkbox called “approved”', 'Agreement on decisions and approval of work, kept separate'],
]

export default function WhyMysa() {
  return (
    <section id="product" className="details" aria-labelledby="details-title">
      <div className="container details__grid">
        <div className="section-head">
          <p className="eyebrow">Why not a project tool</p>
          <h2 id="details-title" className="section-title">Project tools track the work. Mysa keeps the reasons.</h2>
        </div>
        <table className="compare">
          <caption className="visually-hidden">What a project tool keeps compared with what Mysa keeps</caption>
          <thead>
            <tr><th scope="col">A project tool keeps</th><th scope="col">Mysa keeps</th></tr>
          </thead>
          <tbody>
            {ROWS.map(([tool, mysa]) => (
              <tr key={tool}><td>{tool}</td><td>{mysa}</td></tr>
            ))}
          </tbody>
        </table>
        <div className="audiences">
          <div className="audience">
            <p className="eyebrow">For the designer</p>
            <p className="audience__text">Every revision has a reason you can point to.</p>
          </div>
          <div className="audience">
            <p className="eyebrow">For the client</p>
            <p className="audience__text">You can see what was agreed, and exactly what you're approving.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
