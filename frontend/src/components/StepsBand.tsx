interface Step {
  title: string;
  description: string;
}

export default function StepsBand({ steps }: { steps: Step[] }) {
  return (
    <section className="section section--cream steps-band">
      <div className="container">
        <ol className="steps-band__list">
          {steps.map((step, i) => (
            <li key={step.title}>
              <span className="steps-band__number">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
