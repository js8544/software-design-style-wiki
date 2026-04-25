import { Link } from 'react-router-dom';
import { stylesCatalog } from '../data/styles';
import { styleCategories } from '../utils/catalog';

const featured = stylesCatalog.slice(0, 6);

export function HomePage() {
  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Learning wiki</p>
          <h1>Study the major software design styles through pages that look like the styles they explain.</h1>
          <p className="lead">
            This atlas pairs a shared content model with themed detail pages so you can compare the structure, strengths,
            and trade-offs of recurring interface languages—from skeuomorphism to enterprise dashboards.
          </p>
          <div className="hero-actions">
            <Link to="/styles" className="button button--primary">Browse the full index</Link>
            <Link to="/about" className="button button--ghost">See the method</Link>
          </div>
        </div>
        <div className="hero-stats">
          <div className="metric-card">
            <strong>{stylesCatalog.length}</strong>
            <span>Seeded styles in the first release</span>
          </div>
          <div className="metric-card">
            <strong>4</strong>
            <span>Core routes: home, index, detail, and method</span>
          </div>
          <div className="metric-card">
            <strong>{styleCategories.length}</strong>
            <span>Category lenses for scanning related patterns</span>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">How to use this site</p>
            <h2>Start broad, then compare specific visual systems.</h2>
          </div>
          <p>
            Use the index to filter by category or keyword, then open a detail page to see the style in context: its
            background, components, strengths, failure modes, and related families.
          </p>
        </div>
        <div className="learn-grid">
          <article className="info-card">
            <h3>1. Scan the index</h3>
            <p>Search across names, summaries, categories, and keywords to build a quick mental map of the field.</p>
          </article>
          <article className="info-card">
            <h3>2. Read a themed page</h3>
            <p>Each detail page keeps the same content scaffold but changes tone, palette, type, and component feel.</p>
          </article>
          <article className="info-card">
            <h3>3. Jump across related styles</h3>
            <p>Use the related-style links to compare neighboring approaches like flat vs material or glass vs aurora.</p>
          </article>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Featured starting points</p>
            <h2>Six contrasting styles to anchor your study.</h2>
          </div>
          <Link to="/styles" className="text-link">Open all styles</Link>
        </div>
        <div className="catalog-grid">
          {featured.map((style) => (
            <Link key={style.slug} to={`/styles/${style.slug}`} className="catalog-card">
              <div className="catalog-card__meta">
                <span>{style.era}</span>
                <span>{style.categories[0]}</span>
              </div>
              <h3>{style.name}</h3>
              <p>{style.summary}</p>
              <div className="chip-row">
                {style.keywords.slice(0, 3).map((keyword) => (
                  <span key={keyword} className="chip">{keyword}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
