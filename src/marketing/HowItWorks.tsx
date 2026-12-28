/** "How Mysa works": the five stages, each with a small example artefact. */
export default function HowItWorks() {
  return (
    <section id="how" className="how" aria-labelledby="how-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow">How Mysa works</p>
            <h2 id="how-title" className="section-title">One thread runs from the brief to the approved work.</h2>
          </div>
          <p className="section-head__text">
            Each step keeps a reference to the one before it, so anyone can see why the work looks the way it does.
          </p>
        </div>

        <ol className="stages">
          <li className="stage">
            <p className="stage__index">01 · Direction</p>
            <h3 className="stage__title">Agree what the words mean</h3>
            <p className="stage__text">Turn the client's adjectives into shared phrases you can both point to later.</p>
            <div className="artefact artefact--direction">
              <p className="artefact__quote">“Coastal in light and colour, never anchors and rope.”</p>
              <span className="status status--agreed"><span className="status__mark"></span>Agreed</span>
            </div>
          </li>
          <li className="stage">
            <p className="stage__index">02 · Work</p>
            <h3 className="stage__title">Show the work as work</h3>
            <p className="stage__text">Versions are presented large, never as a row of file names.</p>
            <div className="artefact artefact--work">
              <span className="artefact__art">Fenwick House</span>
              <span className="artefact__meta">Version 02</span>
            </div>
          </li>
          <li className="stage">
            <p className="stage__index">03 · Feedback</p>
            <h3 className="stage__title">Pin feedback to the thing</h3>
            <p className="stage__text">A note belongs to a version and an area, not a general thread.</p>
            <div className="artefact artefact--note">
              <p className="artefact__meta"><span className="pin pin--small">2</span> Wordmark · V02</p>
              <p className="artefact__text">“The name feels a little tight, like it's holding its breath.”</p>
            </div>
          </li>
          <li className="stage">
            <p className="stage__index">04 · Decision</p>
            <h3 className="stage__title">Record what you agreed</h3>
            <p className="stage__text">What changes, what stays and why. Both of you agree before work moves on.</p>
            <div className="artefact artefact--record">
              <p className="artefact__meta">Decision 02</p>
              <p className="artefact__text">Give the wordmark more air.</p>
              <p className="artefact__small">Changes: letter spacing · Stays: serif, palette</p>
            </div>
          </li>
          <li className="stage">
            <p className="stage__index">05 · Approval</p>
            <h3 className="stage__title">Approve the work itself</h3>
            <p className="stage__text">Agreeing on a decision is not approving a version. Mysa keeps them apart.</p>
            <div className="artefact artefact--approval">
              <p className="artefact__meta">Version 03</p>
              <span className="status status--review"><span className="status__mark"></span>Awaiting approval</span>
            </div>
          </li>
        </ol>
      </div>
    </section>
  )
}
