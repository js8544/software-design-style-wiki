import { Agentation } from 'agentation'
import { useEffect, useMemo, type CSSProperties } from 'react'
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useParams,
  useSearchParams,
} from 'react-router-dom'
import { designStyles, siteMeta, styleMap, type DesignStyle } from './data/designStyles'
import { AGENTATION_WEBHOOK_URL, useAgentationFetchBridge } from './lib/agentation'

const categories = ['全部', ...new Set(designStyles.map((entry) => entry.category))]
const eras = ['全部', ...new Set(designStyles.map((entry) => entry.era))]

function App() {
  return (
    <BrowserRouter>
      <SiteShell />
    </BrowserRouter>
  )
}

function SiteShell() {
  useAgentationFetchBridge()
  const location = useLocation()

  const activeStyle = location.pathname.startsWith('/styles/') ? styleMap.get(location.pathname.replace('/styles/', '')) : undefined

  useEffect(() => {
    const suffix = location.pathname === '/' ? '首页' : location.pathname === '/about' ? '方法与说明' : location.pathname.startsWith('/styles/') ? '风格详情' : '风格索引'
    document.title = `${siteMeta.title} · ${suffix}`
  }, [location.pathname])

  useEffect(() => {
    const body = document.body
    const classes = ['route-detail', 'style-skeuo', 'style-glass', 'style-brutal', 'style-cyber', 'style-web1']
    body.classList.remove(...classes)
    if (activeStyle) {
      body.classList.add('route-detail')
      const slug = activeStyle.slug
      if (slug === 'skeuomorphism') body.classList.add('style-skeuo')
      if (slug === 'glassmorphism') body.classList.add('style-glass')
      if (slug === 'neo-brutalism') body.classList.add('style-brutal')
      if (slug === 'cyberpunk-ui') body.classList.add('style-cyber')
      if (slug === 'web1-retro') body.classList.add('style-web1')
    }
    return () => body.classList.remove(...classes)
  }, [activeStyle])

  return (
    <div className={`app-shell ${activeStyle ? 'detail-shell' : ''}`}>
      <header className="site-header">
        <Link to="/" className="brand-mark">
          <span className="brand-chip">Software Design Style Wiki</span>
          <strong>把设计风格做成可浏览、可比较、可学习的站点</strong>
        </Link>

        <nav className="site-nav" aria-label="站点导航">
          <NavLink to="/" end>
            首页
          </NavLink>
          <NavLink to="/styles">风格索引</NavLink>
          <NavLink to="/about">方法与说明</NavLink>
          <a href="/#learning-tracks">学习路径</a>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/styles" element={<StyleIndexPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/styles/:slug" element={<StyleDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div>
          <strong>{designStyles.length}</strong> 种风格 / {categories.length - 1} 个大类 / 真实接入 Agentation
        </div>
        <div className="footer-note">
          Agentation webhook：<code>{AGENTATION_WEBHOOK_URL}</code>
        </div>
      </footer>

      {(activeStyle || location.pathname === '/about') ? <div className="agentation-dock"><Agentation webhookUrl={AGENTATION_WEBHOOK_URL} /></div> : null}
    </div>
  )
}

function HomePage() {
  const featured = designStyles.slice(0, 6)

  return (
    <>
      <section className="hero-section card-grid hero-card">
        <div>
          <p className="eyebrow">完整 wiki 站 · 软件设计风格目录</p>
          <h1>学习软件设计风格，不只看定义，也直接走进它自己的页面语言。</h1>
          <p className="lede">这个站把系统设计语言、视觉 isms、叙事风格与业务界面范式放到同一张地图里：可搜索、可筛选、可顺着学习路径逐个进入详情页。</p>
          <div className="hero-actions">
            <Link className="primary-button" to="/styles">
              进入完整索引
            </Link>
            <a className="secondary-button" href="#learning-tracks">
              从学习路径开始
            </a>
          </div>
        </div>

        <div className="hero-panel">
          <div className="metric-card">
            <span>已收录风格</span>
            <strong>{designStyles.length}</strong>
          </div>
          <div className="metric-card">
            <span>覆盖维度</span>
            <strong>系统 · 视觉 · 叙事 · 业务</strong>
          </div>
          <div className="metric-card">
            <span>页面策略</span>
            <strong>每个详情页都是该风格的“活样本”</strong>
          </div>
        </div>
      </section>

      <section className="section-block">
        <SectionHeading
          eyebrow="目录结构"
          title="先按类别理解，再按风格深入。"
          description="首版目录覆盖系统设计语言、视觉隐喻、排版/构成、叙事风格、开发者与业务工作台美学。"
        />

        <div className="category-grid">
          {categories
            .filter((item) => item !== '全部')
            .map((category) => {
              const entries = designStyles.filter((style) => style.category === category)
              return (
                <Link key={category} to={`/styles?category=${encodeURIComponent(category)}`} className="category-card">
                  <strong>{category}</strong>
                  <span>{entries.length} 个风格</span>
                  <p>{entries.slice(0, 3).map((entry) => entry.name).join(' · ')}</p>
                </Link>
              )
            })}
        </div>
      </section>

      <section id="learning-tracks" className="section-block alt-surface">
        <SectionHeading
          eyebrow="学习路径"
          title="按认知负担安排顺序：先系统，再视觉，再叙事。"
          description="如果你不是只想收藏风格名词，而是想把它们真的用于产品设计，这样学效率更高。"
        />

        <div className="track-grid">
          {siteMeta.learningTracks.map((track) => (
            <article key={track.name} className="track-card">
              <h3>{track.name}</h3>
              <p>{track.description}</p>
              <div className="track-links">
                {track.slugs.map((slug) => {
                  const style = styleMap.get(slug)
                  return style ? (
                    <Link key={slug} to={`/styles/${slug}`}>
                      {style.name}
                    </Link>
                  ) : null
                })}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <SectionHeading
          eyebrow="代表风格"
          title="首页先给你一个横截面。"
          description="这些风格被优先展示，是因为它们分别代表系统化、视觉化和叙事化三条常见学习路线。"
        />

        <div className="style-grid">
          {featured.map((style) => (
            <StyleCard key={style.slug} style={style} />
          ))}
        </div>
      </section>
    </>
  )
}

function StyleIndexPage() {
  const [params, setParams] = useSearchParams()
  const search = params.get('q') ?? ''
  const activeCategory = params.get('category') ?? '全部'
  const activeEra = params.get('era') ?? '全部'

  const filteredStyles = useMemo(() => {
    const keyword = search.trim().toLowerCase()

    return designStyles.filter((entry) => {
      const matchesCategory = activeCategory === '全部' || entry.category === activeCategory
      const matchesEra = activeEra === '全部' || entry.era === activeEra
      const haystack = [entry.name, entry.alias, entry.intro, ...entry.tags].join(' ').toLowerCase()
      const matchesSearch = keyword.length === 0 || haystack.includes(keyword)
      return matchesCategory && matchesEra && matchesSearch
    })
  }, [activeCategory, activeEra, search])

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (!value || value === '全部') {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    setParams(next)
  }

  return (
    <section className="section-block">
      <SectionHeading
        eyebrow="风格索引"
        title="像查 wiki 一样检索，像做视觉对照表一样筛选。"
        description="索引页主要帮你找方向：搜索名称、对比类别、按时代找到相近脉络。"
      />

      <div className="filter-panel">
        <label>
          搜索风格 / 标签
          <input
            value={search}
            onChange={(event) => updateParam('q', event.target.value)}
            placeholder="例如：glass、系统设计、终端、现代主义"
          />
        </label>

        <label>
          类别
          <select value={activeCategory} onChange={(event) => updateParam('category', event.target.value)}>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label>
          时代
          <select value={activeEra} onChange={(event) => updateParam('era', event.target.value)}>
            {eras.map((era) => (
              <option key={era} value={era}>
                {era}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="result-meta">
        <strong>{filteredStyles.length}</strong> 个结果
        <span>当前筛选：{activeCategory} / {activeEra}</span>
      </div>

      <div className="style-grid">
        {filteredStyles.map((style) => (
          <StyleCard key={style.slug} style={style} />
        ))}
      </div>
    </section>
  )
}


function AboutPage() {
  return (
    <section className="section-block about-page">
      <SectionHeading
        eyebrow="方法与说明"
        title="这个站如何组织软件设计风格"
        description="我们把系统设计语言、视觉美学、叙事风格和业务界面范式放进一个可比较的知识地图里；每个详情页既是 wiki 条目，也是对应风格的视觉样本。"
      />

      <div className="detail-grid">
        <article className="detail-card">
          <h2>收录原则</h2>
          <p>优先覆盖在真实软件产品中出现频率高、可区分度强、对界面表达有稳定影响的风格。首版以 12–20 个代表性条目为目标，当前站点已覆盖 19 个。</p>
        </article>
        <article className="detail-card">
          <h2>页面策略</h2>
          <p>首页与索引页保持中性、百科式框架；详情页则通过背景、容器、边框、阴影、字体气质和预览组件来体现对应风格，尽量做到“页面本身就是风格样本”。</p>
        </article>
        <article className="detail-card">
          <h2>如何阅读</h2>
          <p>建议先从索引页按类别或时代筛选，再进入具体风格页对照：看起源、看核心原则、看 Do/Don’t、看风险与相关风格，从而建立设计判断而不是只记名词。</p>
        </article>
        <article className="detail-card">
          <h2>反馈入口</h2>
          <p>Agentation 仅放在详情页和本页下方，避免干扰索引与首页浏览。如果你发现缺失风格、案例不准或视觉表达不贴切，可以直接反馈。</p>
        </article>
      </div>
    </section>
  )
}

function StyleDetailPage() {
  const { slug } = useParams()
  const style = slug ? styleMap.get(slug) : undefined

  if (!style) {
    return <NotFoundPage />
  }

  const relatedStyles = style.related
    .map((relatedSlug) => styleMap.get(relatedSlug))
    .filter((entry): entry is DesignStyle => Boolean(entry))

  return (
    <article
      className={`style-page ${style.theme.pageClass}`}
      style={
        {
          '--style-accent': style.theme.accent,
          '--style-bg': style.theme.bg,
          '--style-surface': style.theme.surface,
          '--style-text': style.theme.text,
          '--style-muted': style.theme.muted,
          '--style-border': style.theme.border,
          '--style-display': style.theme.displayFont,
          '--style-body': style.theme.bodyFont,
          '--style-radius': style.theme.radius,
          '--style-shadow': style.theme.shadow,
        } as CSSProperties
      }
    >
      <nav className="breadcrumb">
        <Link to="/">首页</Link>
        <span>/</span>
        <Link to="/styles">风格索引</Link>
        <span>/</span>
        <strong>{style.name}</strong>
      </nav>

      <section className="style-hero">
        <div>
          <p className="eyebrow">{style.category} · {style.era}</p>
          <h1>{style.name}</h1>
          <p className="style-alias">{style.alias}</p>
          <p className="lede">{style.intro}</p>
          <div className="tag-cloud">
            <span className="level-pill">{style.learningLevel}</span>
            {style.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>

        <div className="style-preview-surface">
          <div className="preview-window">
            <div className="preview-toolbar">
              <span />
              <span />
              <span />
            </div>
            <div className="preview-body">
              <h3>{style.vibe}</h3>
              <p>{style.hallmark}</p>
              <div className="preview-actions">
                <button type="button">Primary action</button>
                <button type="button" className="secondary">
                  Secondary
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="detail-grid">
        <div className="detail-column main-column">
          <DetailSection title="历史背景" content={style.background} />
          <BulletSection title="核心原则" items={style.principles} />
          <BulletSection title="适用场景" items={style.useCases} />
          <BulletSection title="常见误区" items={style.pitfalls} />
          <BulletSection title="Do" items={style.dos} />
          <BulletSection title="Don't" items={style.donts} />
        </div>

        <aside className="detail-column side-column">
          <section className="detail-card">
            <h2>风格摘要</h2>
            <p>{style.hallmark}</p>
          </section>

          <section className="detail-card">
            <h2>代表案例</h2>
            <ul>
              {style.examples.map((example) => (
                <li key={example}>{example}</li>
              ))}
            </ul>
          </section>

          <section className="detail-card">
            <h2>相关风格</h2>
            <div className="related-links">
              {relatedStyles.map((entry) => (
                <Link key={entry.slug} to={`/styles/${entry.slug}`}>
                  {entry.name}
                </Link>
              ))}
            </div>
          </section>
        </aside>
      </section>
    </article>
  )
}

function StyleCard({ style }: { style: DesignStyle }) {
  return (
    <Link
      to={`/styles/${style.slug}`}
      className={`style-card ${style.theme.pageClass}`}
      style={
        {
          '--style-accent': style.theme.accent,
          '--style-bg': style.theme.bg,
          '--style-surface': style.theme.surface,
          '--style-text': style.theme.text,
          '--style-muted': style.theme.muted,
          '--style-border': style.theme.border,
          '--style-display': style.theme.displayFont,
          '--style-body': style.theme.bodyFont,
          '--style-radius': style.theme.radius,
          '--style-shadow': style.theme.shadow,
        } as CSSProperties
      }
    >
      <span className="card-meta">{style.category}</span>
      <h3>{style.name}</h3>
      <p>{style.vibe}</p>
      <div className="tag-cloud compact">
        {style.tags.slice(0, 3).map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <div className="card-footer">
        <span>{style.era}</span>
        <strong>查看详情 →</strong>
      </div>
    </Link>
  )
}

function DetailSection({ title, content }: { title: string; content: string }) {
  return (
    <section className="detail-card">
      <h2>{title}</h2>
      <p>{content}</p>
    </section>
  )
}

function BulletSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="detail-card">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}

function NotFoundPage() {
  return (
    <section className="section-block not-found-card">
      <p className="eyebrow">404</p>
      <h1>这个风格页面不存在。</h1>
      <p>你可以回到索引页继续检索，或者直接从首页按学习路径重新进入。</p>
      <div className="hero-actions">
        <Link className="primary-button" to="/styles">
          去风格索引
        </Link>
        <Link className="secondary-button" to="/">
          返回首页
        </Link>
      </div>
    </section>
  )
}

export default App
