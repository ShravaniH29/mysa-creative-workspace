/** "The problem": how meaning slips between imagining and reacting. */
const STEPS = [
  { label: 'What Clara imagines', quote: "Her grandmother's guesthouse, morning light on the harbour.", tone: '' },
  { label: 'What she says', quote: '“Warm, but not rustic.”', tone: '' },
  { label: 'What gets heard', quote: '“Warm.”', tone: 'slipping' },
  { label: 'What gets made', quote: 'Driftwood textures and a rope monogram.', tone: 'slipping' },
  { label: 'What she reacts to', quote: "“This isn't what I meant.”", tone: 'lost' },
]

export default function Problem() {
  return (
    <section id="problem" className="problem" aria-labelledby="problem-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">The problem</p>
          <h2 id="problem-title" className="section-title">
            Briefs don't fail all at once. Meaning slips at every handover.
          </h2>
        </div>
        <ol className="chain">
          {STEPS.map((step) => (
            <li key={step.label} className={step.tone ? `chain__step chain__step--${step.tone}` : 'chain__step'}>
              <p className="chain__label">{step.label}</p>
              <p className="chain__quote">{step.quote}</p>
            </li>
          ))}
        </ol>
        <p className="problem__aside">
          By the time a client says it, the original intent is buried in emails, calls and file names.
          Mysa keeps it in view, next to the work, for the whole project.
        </p>
      </div>
    </section>
  )
}
