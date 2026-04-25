import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { stylesCatalog } from '../data/styles';
import { styleCategories } from '../utils/catalog';

export function StylesIndexPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filteredStyles = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return stylesCatalog.filter((style) => {
      const matchesCategory = category === 'All' || style.categories.includes(category);
      const haystack = [
        style.name,
        style.summary,
        style.era,
        ...style.categories,
        ...style.keywords,
        ...style.featuredProducts,
      ].join(' ').toLowerCase();
      const matchesQuery = !needle || haystack.includes(needle);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div className="page-stack">
      <section className="section-block section-block--tight">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Style index</p>
            <h1>Browse by family, keyword, or use-case signal.</h1>
          </div>
          <p>
            The first release focuses on representative software interface styles rather than exhaustive historical taxonomies.
          </p>
        </div>
        <div className="filters-panel">
          <label className="field">
            <span>Search</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try ‘dashboard’, ‘neon’, or ‘typography’"
            />
          </label>
          <label className="field">
            <span>Category</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option>All</option>
              {styleCategories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
        <p className="results-copy">Showing {filteredStyles.length} style{filteredStyles.length === 1 ? '' : 's'}.</p>
      </section>

      <section className="catalog-grid">
        {filteredStyles.map((style) => (
          <article key={style.slug} className="catalog-card catalog-card--index">
            <div className="catalog-card__meta">
              <span>{style.era}</span>
              <span>{style.categories.join(' · ')}</span>
            </div>
            <h2>{style.name}</h2>
            <p>{style.summary}</p>
            <div className="chip-row">
              {style.keywords.map((keyword) => (
                <span key={keyword} className="chip">{keyword}</span>
              ))}
            </div>
            <div className="catalog-card__footer">
              <span>{style.sections.length} content sections</span>
              <Link to={`/styles/${style.slug}`} className="text-link">Open page</Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
