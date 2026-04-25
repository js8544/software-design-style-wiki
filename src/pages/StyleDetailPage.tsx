import type { CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { stylesCatalog } from '../data/styles';
import { AgentationFeedback } from '../components/AgentationFeedback';

function getStyleBySlug(slug?: string) {
  return stylesCatalog.find((item) => item.slug === slug);
}

export function StyleDetailPage() {
  const { slug } = useParams();
  const style = getStyleBySlug(slug);

  if (!style) {
    return (
      <section className="section-block">
        <p className="eyebrow">Unknown style</p>
        <h1>That design style is not in the current atlas.</h1>
        <Link to="/styles" className="button button--primary">Back to the index</Link>
      </section>
    );
  }

  const related = style.relatedSlugs
    .map((relatedSlug) => stylesCatalog.find((item) => item.slug === relatedSlug))
    .filter(Boolean);

  const themedVars = {
    '--theme-background': style.theme.background,
    '--theme-surface': style.theme.surface,
    '--theme-surface-alt': style.theme.surfaceAlt,
    '--theme-text': style.theme.text,
    '--theme-muted': style.theme.muted,
    '--theme-accent': style.theme.accent,
    '--theme-accent-soft': style.theme.accentSoft,
    '--theme-border': style.theme.border,
    '--theme-shadow': style.theme.shadow,
    '--theme-radius': style.theme.radius,
    '--theme-font': style.theme.fontFamily,
    '--theme-pattern': style.theme.heroPattern,
  } as CSSProperties;

  return (
    <div className={`style-page style-page--${style.theme.cardStyle}`} style={themedVars}>
      <section className="style-hero">
        <div className="style-hero__copy">
          <p className="eyebrow" style={{ textTransform: style.theme.caseStyle as CSSProperties['textTransform'] }}>
            {style.era}
          </p>
          <h1>{style.name}</h1>
          <p className="style-tagline">{style.tagline}</p>
          <p className="style-summary">{style.summary}</p>
          <div className="chip-row chip-row--themed">
            {style.categories.map((item) => (
              <span key={item} className="chip chip--themed">{item}</span>
            ))}
          </div>
        </div>
        <aside className="style-hero__side">
          <div className="detail-panel">
            <h2>Typical products</h2>
            <ul>
              {style.featuredProducts.map((product) => (
                <li key={product}>{product}</li>
              ))}
            </ul>
          </div>
          <div className="detail-panel">
            <h2>Keywords</h2>
            <div className="chip-row chip-row--themed">
              {style.keywords.map((keyword) => (
                <span key={keyword} className="chip chip--themed">{keyword}</span>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section className="detail-grid">
        {style.sections.map((section) => (
          <article key={section.id} className="detail-card">
            <div className="detail-card__heading">
              <span>{section.id}</span>
              <h2>{section.title}</h2>
            </div>
            <p>{section.content}</p>
            {section.bullets.length > 0 && (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </section>

      <section className="related-panel">
        <div className="section-heading section-heading--compact">
          <div>
            <p className="eyebrow">Related styles</p>
            <h2>Compare neighboring approaches.</h2>
          </div>
          <Link to="/styles" className="text-link">Back to index</Link>
        </div>
        <div className="catalog-grid catalog-grid--related">
          {related.map((item) => (
            <Link key={item!.slug} to={`/styles/${item!.slug}`} className="catalog-card catalog-card--themed">
              <div className="catalog-card__meta">
                <span>{item!.era}</span>
                <span>{item!.categories[0]}</span>
              </div>
              <h3>{item!.name}</h3>
              <p>{item!.summary}</p>
            </Link>
          ))}
        </div>
      </section>
      <AgentationFeedback pageTitle={style.name} />
    </div>
  );
}
