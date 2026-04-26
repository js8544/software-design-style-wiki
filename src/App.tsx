import { Agentation } from 'agentation'
import { useEffect, useMemo, type CSSProperties, type ReactNode } from 'react'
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

type DetailVariant = 'editorial' | 'system' | 'showcase' | 'immersive' | 'brutal'

const detailVariantMap: Record<string, DetailVariant> = {
  'material-design': 'system',
  'fluent-design': 'system',
  'human-interface': 'editorial',
  'metro-ui': 'brutal',
  skeuomorphism: 'showcase',
  neumorphism: 'showcase',
  glassmorphism: 'immersive',
  claymorphism: 'showcase',
  'swiss-international': 'editorial',
  'bauhaus-digital': 'brutal',
  minimalism: 'editorial',
  'neo-brutalism': 'brutal',
  cyberpunk: 'immersive',
  'retro-futurism': 'immersive',
  y2k: 'showcase',
  'terminal-cli': 'system',
  'dashboard-saas': 'system',
  'data-viz-editorial': 'editorial',
  'web1-retro': 'brutal',
}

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
    const suffix =
      location.pathname === '/'
        ? '首页'
        : location.pathname === '/about'
          ? '方法与说明'
          : location.pathname.startsWith('/styles/')
            ? activeStyle?.name ?? '风格详情'
            : '风格索引'
    document.title = `${siteMeta.title} · ${suffix}`
  }, [location.pathname, activeStyle])

  useEffect(() => {
    const body = document.body
    body.className = ''
    if (location.pathname === '/') body.classList.add('route-home')
    if (location.pathname === '/styles') body.classList.add('route-index')
    if (location.pathname === '/about') body.classList.add('route-about')
    if (activeStyle) {
      body.classList.add('route-detail', `variant-${detailVariantMap[activeStyle.slug] ?? 'editorial'}`)
      body.classList.add(`style-${activeStyle.slug.replace(/[^a-z0-9]+/g, '-')}`)
    }
    return () => {
      body.className = ''
    }
  }, [location.pathname, activeStyle])

  return (
    <div className={`app-shell ${activeStyle ? 'detail-shell' : ''}`}>
      <header className="site-header">
        <Link to="/" className="brand-mark">
          <span className="brand-chip">Software Design Style Wiki</span>
          <strong>用真正可比较的页面语言理解软件设计风格</strong>
        </Link>

        <nav className="site-nav" aria-label="站点导航">
          <NavLink to="/" end>
            首页
          </NavLink>
          <NavLink to="/styles">风格索引</NavLink>
          <NavLink to="/about">方法与说明</NavLink>
          <a href="/#featured-styles">精选风格</a>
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
          <strong>{designStyles.length}</strong> 种风格 / {categories.length - 1} 个类别 / 真实接入 Agentation
        </div>
        <div className="footer-note">
          Agentation webhook：<code>{AGENTATION_WEBHOOK_URL}</code>
        </div>
      </footer>

      {(activeStyle || location.pathname === '/about') ? (
        <div className="agentation-dock">
          <Agentation webhookUrl={AGENTATION_WEBHOOK_URL} />
        </div>
      ) : null}
    </div>
  )
}

function HomePage() {
  const featured = [
    'skeuomorphism',
    'glassmorphism',
    'neo-brutalism',
    'cyberpunk',
    'web1-retro',
    'human-interface',
  ]
    .map((slug) => styleMap.get(slug))
    .filter((style): style is DesignStyle => Boolean(style))

  return (
    <>
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="eyebrow">设计风格学习站 · 已上线 · 可反馈</p>
          <h1>不是给你看一堆名词，而是把每种软件设计风格做成一页真正有性格的页面。</h1>
          <p className="lede">
            这不是一个统一模板轻微换皮的风格目录，而是一个可浏览、可比较、可学习的软件设计风格百科：你可以按系统语言、视觉隐喻、排版构成与业务界面范式理解它们的差异。
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/styles">
              浏览全部风格
            </Link>
            <Link className="secondary-button" to="/about">
              查看方法与说明
            </Link>
          </div>
        </div>

        <div className="home-hero-board" aria-label="首页风格拼贴预览">
          <article className="hero-style-card brutal-preview">
            <span>高辨识度</span>
            <strong>Neo-Brutalism</strong>
            <p>粗边框、撞色、夸张层次</p>
          </article>
          <article className="hero-style-card glass-preview">
            <span>空间感</span>
            <strong>Glassmorphism</strong>
            <p>透明层、景深、光斑</p>
          </article>
          <article className="hero-style-card web1-preview">
            <span>怀旧感</span>
            <strong>Web 1.0 Retro</strong>
            <p>像素、边框、链接蓝紫色</p>
          </article>
          <article className="hero-style-card skeuo-preview">
            <span>材质感</span>
            <strong>Skeuomorphism</strong>
            <p>皮革、压痕、物理隐喻</p>
          </article>
        </div>
      </section>

      <section className="home-stats-strip">
        <div>
          <strong>{designStyles.length}</strong>
          <span>已收录风格</span>
        </div>
        <div>
          <strong>5</strong>
          <span>详情页结构变体</span>
        </div>
        <div>
          <strong>4</strong>
          <span>主学习维度</span>
        </div>
        <div>
          <strong>Railway</strong>
          <span>真实部署</span>
        </div>
      </section>

      <section className="home-section home-manifesto-grid">
        <article className="manifesto-card manifesto-main">
          <p className="eyebrow">这个站的标准</p>
          <h2>每页既是条目，也是样本。</h2>
          <p>
            你进入某个详情页时，不应该只读到定义，还应该一眼看见那个风格自己的节奏：信息组织方式、容器性格、标题姿态、边框/阴影/光感、甚至链接呈现方式，都应成为知识的一部分。
          </p>
        </article>
        <article className="manifesto-card">
          <h3>按类别学习</h3>
          <p>系统设计语言、视觉隐喻、排版构成、叙事未来主义、业务工作台——帮助你从“长得像”走到“为什么像”。</p>
        </article>
        <article className="manifesto-card">
          <h3>按风格比较</h3>
          <p>Material、Fluent、HIG 这类系统语言可以对照；Glass、Neo-Brutalism、Web1 这类高辨识度风格也可以横向比较。</p>
        </article>
        <article className="manifesto-card">
          <h3>按使用场景落地</h3>
          <p>每个页面都记录适用场景、常见误区与 Do / Don’t，避免把风格当成纯审美标签。</p>
        </article>
      </section>

      <section id="featured-styles" className="home-section">
        <SectionHeading
          eyebrow="精选风格"
          title="从这 6 页开始，最容易看出“页面语言”本身的差异。"
          description="这些页面在视觉层和结构层上差异更强，适合作为第一轮对照阅读。"
        />
        <div className="featured-style-grid">
          {featured.map((style) => (
            <FeatureCard key={style.slug} style={style} />
          ))}
        </div>
      </section>

      <section className="home-section category-band-grid">
        {categories
          .filter((item) => item !== '全部')
          .map((category) => {
            const entries = designStyles.filter((style) => style.category === category)
            return (
              <Link key={category} to={`/styles?category=${encodeURIComponent(category)}`} className="category-band-card">
                <span>{category}</span>
                <strong>{entries.length} 个条目</strong>
                <p>{entries.slice(0, 4).map((entry) => entry.name).join(' · ')}</p>
              </Link>
            )
          })}
      </section>

      <section className="home-section track-studio">
        <SectionHeading
          eyebrow="学习路径"
          title="如果你是产品设计师，可以这样走。"
          description="先从系统语言建立结构感，再读视觉隐喻和叙事风格，最后回到业务型界面与工作台。"
        />
        <div className="track-grid">
          {siteMeta.learningTracks.map((track) => (
            <article key={track.name} className="track-card">
              <h3>{track.name}</h3>
              <p>{track.description}</p>
              <div className="track-links">
                {track.slugs.map((slug) => {
                  const style = styleMap.get(slug)
                  return style ? <Link key={slug} to={`/styles/${slug}`}>{style.name}</Link> : null
                })}
              </div>
            </article>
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
    <section className="section-block index-page-shell">
      <SectionHeading
        eyebrow="风格索引"
        title="像查 wiki 一样筛选，像做视觉对照一样浏览。"
        description="这里保留中性结构，方便你检索和比较；真正的强风格表达发生在详情页。"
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
    <section className="section-block about-page about-shell">
      <SectionHeading
        eyebrow="方法与说明"
        title="这个站如何把“设计风格”做成可读、可比、可反馈的知识页面"
        description="首页负责建立地图，索引负责检索，详情页负责把风格本身做成页面体验。"
      />

      <div className="about-layout">
        <article className="about-card spotlight">
          <h2>页面策略</h2>
          <p>详情页不再只依赖一套统一模板换色，而是按风格归类切换不同结构：系统文档型、杂志 editorial、沉浸展示型、粗野拼贴型、材质样品型。</p>
        </article>
        <article className="about-card">
          <h2>收录原则</h2>
          <p>优先收录在真实软件产品中高频出现、边界清楚、适合教学比较的风格。首版当前覆盖 19 个条目。</p>
        </article>
        <article className="about-card">
          <h2>阅读建议</h2>
          <p>先用索引按类别筛选，再在详情页关注：起源、核心原则、适用场景、误用风险，以及页面结构为什么长成这样。</p>
        </article>
        <article className="about-card feedback-card">
          <h2>反馈入口</h2>
          <p>Agentation 只放在 about 与详情页底部，避免打断首页和索引的检索流程；如果你发现某个页面表达不贴切，可以直接反馈回来。</p>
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

  return <DetailRenderer style={style} />
}

function DetailRenderer({ style }: { style: DesignStyle }) {
  const variant = detailVariantMap[style.slug] ?? 'editorial'
  const relatedStyles = style.related
    .map((relatedSlug) => styleMap.get(relatedSlug))
    .filter((entry): entry is DesignStyle => Boolean(entry))

  const tokens = {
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

  const commonIntro = (
    <>
      <nav className="breadcrumb">
        <Link to="/">首页</Link>
        <span>/</span>
        <Link to="/styles">风格索引</Link>
        <span>/</span>
        <strong>{style.name}</strong>
      </nav>
      <div className="style-tag-row">
        <span>{style.category}</span>
        <span>{style.era}</span>
        <span>{style.learningLevel}</span>
      </div>
    </>
  )

  return (
    <article className={`style-page variant-${variant} ${style.theme.pageClass}`} style={tokens}>
      {variant === 'editorial' && <EditorialDetail style={style} relatedStyles={relatedStyles} intro={commonIntro} />}
      {variant === 'system' && <SystemDetail style={style} relatedStyles={relatedStyles} intro={commonIntro} />}
      {variant === 'showcase' && <ShowcaseDetail style={style} relatedStyles={relatedStyles} intro={commonIntro} />}
      {variant === 'immersive' && <ImmersiveDetail style={style} relatedStyles={relatedStyles} intro={commonIntro} />}
      {variant === 'brutal' && <BrutalDetail style={style} relatedStyles={relatedStyles} intro={commonIntro} />}
    </article>
  )
}

function EditorialDetail({ style, relatedStyles, intro }: DetailProps) {
  return (
    <div className="detail-layout editorial-layout">
      <header className="editorial-hero">
        <div>
          {intro}
          <p className="style-alias">{style.alias}</p>
          <h1>{style.name}</h1>
          <p className="lede">{style.intro}</p>
        </div>
        <aside className="editorial-note">
          <h2>风格摘要</h2>
          <p>{style.hallmark}</p>
          <div className="tag-cloud">
            {style.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </aside>
      </header>

      <section className="editorial-columns">
        <div className="editorial-main-stack">
          <DetailSection title="历史背景" content={style.background} />
          <DetailSection title="代表气质" content={style.vibe} />
          <BulletSection title="核心原则" items={style.principles} />
          <BulletSection title="适用场景" items={style.useCases} />
        </div>
        <div className="editorial-side-stack">
          <BulletSection title="常见误区" items={style.pitfalls} />
          <ExampleList title="代表案例" items={style.examples} />
          <RelatedSection relatedStyles={relatedStyles} />
        </div>
      </section>
    </div>
  )
}

function SystemDetail({ style, relatedStyles, intro }: DetailProps) {
  return (
    <div className="detail-layout system-layout">
      <section className="system-topbar">
        <div>
          {intro}
          <h1>{style.name}</h1>
          <p className="lede">{style.intro}</p>
        </div>
        <div className="system-preview-panel">
          <div className="system-widget large">
            <span>Hallmark</span>
            <strong>{style.hallmark}</strong>
          </div>
          <div className="system-widget">
            <span>Level</span>
            <strong>{style.learningLevel}</strong>
          </div>
          <div className="system-widget">
            <span>Category</span>
            <strong>{style.category}</strong>
          </div>
        </div>
      </section>

      <section className="system-grid-board">
        <DetailCard title="背景" content={style.background} />
        <ListCard title="核心原则" items={style.principles} />
        <ListCard title="应用场景" items={style.useCases} />
        <ListCard title="常见误区" items={style.pitfalls} />
        <ListCard title="Do" items={style.dos} />
        <ListCard title="Don't" items={style.donts} />
        <ListCard title="代表案例" items={style.examples} />
        <TagCard title="关键词" items={style.tags} />
      </section>

      <RelatedSection relatedStyles={relatedStyles} />
    </div>
  )
}

function ShowcaseDetail({ style, relatedStyles, intro }: DetailProps) {
  return (
    <div className="detail-layout showcase-layout">
      <section className="showcase-stage">
        <div className="showcase-copy">
          {intro}
          <p className="style-alias">{style.alias}</p>
          <h1>{style.name}</h1>
          <p className="lede">{style.intro}</p>
        </div>
        <div className="showcase-specimen">
          <div className="preview-window">
            <div className="preview-toolbar"><span /><span /><span /></div>
            <div className="preview-body">
              <h3>{style.vibe}</h3>
              <p>{style.hallmark}</p>
              <div className="preview-actions">
                <button type="button">Primary action</button>
                <button type="button" className="secondary">Secondary</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="showcase-ribbon-grid">
        <DetailCard title="起源与背景" content={style.background} />
        <DetailCard title="风格摘要" content={style.hallmark} />
        <ListCard title="核心原则" items={style.principles} />
        <ListCard title="适用场景" items={style.useCases} />
        <ListCard title="代表案例" items={style.examples} />
        <TagCard title="风格标签" items={style.tags} />
      </section>

      <section className="showcase-footer-panels">
        <ListCard title="Do" items={style.dos} />
        <ListCard title="Don't" items={style.donts} />
        <RelatedSection relatedStyles={relatedStyles} />
      </section>
    </div>
  )
}

function ImmersiveDetail({ style, relatedStyles, intro }: DetailProps) {
  return (
    <div className="detail-layout immersive-layout">
      <section className="immersive-hero-block">
        <div className="immersive-overlay" />
        <div className="immersive-copy">
          {intro}
          <p className="style-alias">{style.alias}</p>
          <h1>{style.name}</h1>
          <p className="lede">{style.intro}</p>
          <div className="tag-cloud">
            {style.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </div>
      </section>

      <section className="immersive-content-grid">
        <DetailCard title="世界观 / 气质" content={style.vibe} />
        <DetailCard title="风格摘要" content={style.hallmark} />
        <DetailCard title="历史背景" content={style.background} />
        <ListCard title="核心原则" items={style.principles} />
        <ListCard title="适用场景" items={style.useCases} />
        <ListCard title="风险与误用" items={style.pitfalls} />
        <ListCard title="代表案例" items={style.examples} />
        <RelatedSection relatedStyles={relatedStyles} />
      </section>
    </div>
  )
}

function BrutalDetail({ style, relatedStyles, intro }: DetailProps) {
  return (
    <div className="detail-layout brutal-layout">
      <section className="brutal-marquee">
        {intro}
        <div className="brutal-title-stack">
          <p className="style-alias">{style.alias}</p>
          <h1>{style.name}</h1>
          <p className="lede">{style.intro}</p>
        </div>
      </section>

      <section className="brutal-board">
        <article className="brutal-panel accent">
          <h2>摘要</h2>
          <p>{style.hallmark}</p>
        </article>
        <ListCard title="核心原则" items={style.principles} />
        <DetailCard title="历史背景" content={style.background} />
        <ListCard title="适用场景" items={style.useCases} />
        <TagCard title="关键词" items={style.tags} />
        <ListCard title="代表案例" items={style.examples} />
        <ListCard title="Do" items={style.dos} />
        <ListCard title="Don't" items={style.donts} />
      </section>

      <RelatedSection relatedStyles={relatedStyles} />
    </div>
  )
}

type DetailProps = {
  style: DesignStyle
  relatedStyles: DesignStyle[]
  intro: ReactNode
}

function FeatureCard({ style }: { style: DesignStyle }) {
  return (
    <Link
      to={`/styles/${style.slug}`}
      className={`feature-card ${style.theme.pageClass}`}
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
      <span>{style.category}</span>
      <h3>{style.name}</h3>
      <p>{style.vibe}</p>
      <strong>打开这页 →</strong>
    </Link>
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
    <section className="detail-card prose-card">
      <h2>{title}</h2>
      <p>{content}</p>
    </section>
  )
}

function BulletSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="detail-card list-card">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

function DetailCard({ title, content }: { title: string; content: string }) {
  return (
    <article className="detail-card">
      <h2>{title}</h2>
      <p>{content}</p>
    </article>
  )
}

function ListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="detail-card">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </article>
  )
}

function TagCard({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="detail-card">
      <h2>{title}</h2>
      <div className="tag-cloud">
        {items.map((item) => <span key={item}>{item}</span>)}
      </div>
    </article>
  )
}

function ExampleList({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="detail-card">
      <h2>{title}</h2>
      <ol>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ol>
    </article>
  )
}

function RelatedSection({ relatedStyles }: { relatedStyles: DesignStyle[] }) {
  return (
    <section className="detail-card related-panel">
      <h2>相关风格</h2>
      <div className="related-links">
        {relatedStyles.map((entry) => (
          <Link key={entry.slug} to={`/styles/${entry.slug}`}>
            {entry.name}
          </Link>
        ))}
      </div>
    </section>
  )
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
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
