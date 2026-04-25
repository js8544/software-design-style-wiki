export function AboutPage() {
  return (
    <div className="page-stack">
      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Method</p>
            <h1>How this wiki organizes design styles.</h1>
          </div>
          <p>
            The site is opinionated rather than exhaustive. It focuses on recurring software-interface styles that shape how
            users perceive clarity, warmth, density, futurism, or system discipline.
          </p>
        </div>
      </section>

      <section className="learn-grid">
        <article className="info-card">
          <h2>Shared content model</h2>
          <p>
            Every detail page uses the same scaffold: definition, background, core traits, visual patterns, products, best-fit
            scenarios, cautions, and related styles. That keeps the site maintainable and comparable.
          </p>
        </article>
        <article className="info-card">
          <h2>Theme system</h2>
          <p>
            Each style also carries design tokens—palette, type, radius, shadow behavior, and pattern treatment—so the page can
            behave like a “live specimen” of the style it describes.
          </p>
        </article>
        <article className="info-card">
          <h2>Scope limits</h2>
          <p>
            This is not a full academic history of every visual movement. The initial release prioritizes the styles most useful
            for product teams, interface learners, and design-system comparisons.
          </p>
        </article>
      </section>
    </div>
  );
}
