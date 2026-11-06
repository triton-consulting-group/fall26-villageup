import ButtonLink from "../components/ButtonLink";

// Stand-in for pages that haven't been built yet, so every nav link works.
export default function ComingSoonPage({ title }: { title: string }) {
  return (
    <section className="section section--cream simple-page">
      <div className="container">
        <p className="eyebrow">Coming soon</p>
        <h1>{title}</h1>
        <p>This page is still being built.</p>
        <ButtonLink to="/">Back to home</ButtonLink>
      </div>
    </section>
  );
}
