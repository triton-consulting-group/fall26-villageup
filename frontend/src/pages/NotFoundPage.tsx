import ButtonLink from "../components/ButtonLink";

export default function NotFoundPage() {
  return (
    <section className="section section--cream simple-page">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>The page you're looking for doesn't exist.</p>
        <ButtonLink to="/">Back to home</ButtonLink>
      </div>
    </section>
  );
}
