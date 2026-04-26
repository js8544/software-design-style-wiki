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
    'material-design',
    'human-interface',
    'skeuomorphism',
    'glassmorphism',
    'neo-brutalism',
    'cyberpunk',
  ]
    .map((slug) => styleMap.get(slug))
    .filter((style): style is DesignStyle => Boolean(style))

  const systems = designStyles.filter((style) => style.category === '系统设计语言')
  const expressive = designStyles.filter((style) => ['视觉隐喻', '未来 / 叙事风格', '复古 / 怀旧'].includes(style.category))
  const workbench = designStyles.filter((style) => ['企业 / 工作台', '现代主义 / 编辑'].includes(style.category))

  return (
    <>
      <section className="wiki-front-page">
        <div className="front-page-main">
          <p className="eyebrow">Software Design Style Wiki · Atlas / Index / Field Guide</p>
          <h1>软件设计风格 Wiki</h1>
          <p className="lede">
            一个面向学习和查阅的设计风格知识站：你可以把它当作 atlas、field guide 或带有视觉样本的参考手册，而不是只看一堆漂亮块。
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/styles">进入风格索引</Link>
            <Link className="secondary-button" to="/about">阅读方法与范围</Link>
          </div>
        </div>

        <aside className="front-page-infobox">
          <h2>站点速览</h2>
          <dl>
            <div><dt>条目数量</dt><dd>{designStyles.length} 个风格</dd></div>
            <div><dt>阅读方式</dt><dd>索引 / 类别 / 学习路径 / 交叉跳转</dd></div>
            <div><dt>页面原则</dt><dd>参考页结构优先，风格化表达服务于理解</dd></div>
            <div><dt>反馈入口</dt><dd>详情页与方法页底部 Agentation</dd></div>
          </dl>
        </aside>
      </section>

      <section className="home-section atlas-entry-grid">
        <article className="atlas-entry-card">
          <p className="eyebrow">Browse by system</p>
          <h2>系统设计语言</h2>
          <p>从 Material、Fluent、Human Interface、Metro UI 开始，先理解组件模型、平台语言与交互秩序。</p>
          <div className="track-links">
            {systems.slice(0, 5).map((style) => <Link key={style.slug} to={`/styles/${style.slug}`}>{style.name}</Link>)}
          </div>
        </article>
        <article className="atlas-entry-card">
          <p className="eyebrow">Browse by expression</p>
          <h2>高辨识度视觉风格</h2>
          <p>对照 Skeuomorphism、Glassmorphism、Neo-Brutalism、Cyberpunk、Web1，看界面表面如何参与叙事。</p>
          <div className="track-links">
            {expressive.slice(0, 6).map((style) => <Link key={style.slug} to={`/styles/${style.slug}`}>{style.name}</Link>)}
          </div>
        </article>
        <article className="atlas-entry-card">
          <p className="eyebrow">Browse by context</p>
          <h2>工作台与信息型界面</h2>
          <p>把风格放回真实产品环境：Dashboard SaaS、Swiss、Data Viz Editorial、Minimalism 更适合讨论信息密度与可读性。</p>
          <div className="track-links">
            {workbench.slice(0, 6).map((style) => <Link key={style.slug} to={`/styles/${style.slug}`}>{style.name}</Link>)}
          </div>
        </article>
      </section>

      <section className="home-section wiki-purpose-grid">
        <article className="purpose-card primary">
          <h2>这个站怎么用</h2>
          <ul>
            <li>先从索引页按类别或时代浏览，建立全局地图。</li>
            <li>再进入详情页查看定义、历史、视觉语法、常见组件、适用场景与误区。</li>
            <li>通过相关风格与学习路径做横向比较，而不是孤立地看单页。</li>
          </ul>
        </article>
        <article className="purpose-card">
          <h3>它是 wiki，不是作品集</h3>
          <p>首页要建立信息气味，详情页要像参考手册，风格化表达只是帮助你更快读懂“这个风格为什么是这样”。</p>
        </article>
        <article className="purpose-card">
          <h3>它也是活样本</h3>
          <p>每个风格页仍会用不同的排版、容器、链接、注释框和信息块语言，去表现该风格自身。</p>
        </article>
      </section>

      <section id="featured-styles" className="home-section">
        <SectionHeading
          eyebrow="Featured entries"
          title="推荐先读的六个条目"
          description="这六页最适合作为第一轮对照：既能看风格差异，也能看知识页面如何组织。"
        />
        <div className="featured-style-grid">
          {featured.map((style) => (
            <FeatureCard key={style.slug} style={style} />
          ))}
        </div>
      </section>

      <section className="home-section category-band-grid">
        {categories.filter((item) => item !== '全部').map((category) => {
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
          eyebrow="Learning tracks"
          title="按学习路径进入，而不是随机点样式。"
          description="这些路径把系统语言、表面风格与业务界面串起来，适合连续学习。"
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
      <div className="wiki-page-grid">
        <header className="wiki-article-header">
          <div className="wiki-header-copy">
            {commonIntro}
            <p className="style-alias">{style.alias}</p>
            <h1>{style.name}</h1>
            <p className="lede">{style.intro}</p>
          </div>
          <aside className="wiki-infobox">
            <h2>Quick facts</h2>
            <dl>
              <div><dt>Category</dt><dd>{style.category}</dd></div>
              <div><dt>Era</dt><dd>{style.era}</dd></div>
              <div><dt>Level</dt><dd>{style.learningLevel}</dd></div>
              <div><dt>Hallmark</dt><dd>{style.hallmark}</dd></div>
            </dl>
            <div className="tag-cloud">
              {style.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </aside>
        </header>

        <aside className="wiki-page-toc">
          <h2>On this page</h2>
          <ol>
            <li><a href="#definition">定义</a></li>
            <li><a href="#history">历史背景</a></li>
            <li><a href="#traits">核心特征</a></li>
            <li><a href="#patterns">常见模式</a></li>
            <li><a href="#cases">代表案例</a></li>
            <li><a href="#usage">适用场景</a></li>
            <li><a href="#pitfalls">误区</a></li>
            <li><a href="#related">相关风格</a></li>
          </ol>
        </aside>

        <div className="wiki-main-column">
          <section id="definition" className="wiki-article-section article-definition">
            <h2>定义</h2>
            <p>{style.intro}</p>
          </section>
          <section id="history" className="wiki-article-section">
            <h2>历史背景</h2>
            <p>{style.background}</p>
          </section>
          <section id="traits" className="wiki-article-section">
            <h2>核心特征与视觉语法</h2>
            <p>{style.vibe}</p>
            <ul>
              {style.principles.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
          {variant === 'editorial' && <EditorialDetail style={style} relatedStyles={relatedStyles} intro={commonIntro} />}
          {variant === 'system' && <SystemDetail style={style} relatedStyles={relatedStyles} intro={commonIntro} />}
          {variant === 'showcase' && <ShowcaseDetail style={style} relatedStyles={relatedStyles} intro={commonIntro} />}
          {variant === 'immersive' && <ImmersiveDetail style={style} relatedStyles={relatedStyles} intro={commonIntro} />}
          {variant === 'brutal' && <BrutalDetail style={style} relatedStyles={relatedStyles} intro={commonIntro} />}
        </div>
      </div>
    </article>
  )
}

function EditorialDetail({ style, relatedStyles }: DetailProps) {
  return (
    <div className="detail-layout editorial-layout">
      <section id="patterns" className="editorial-columns">
        <div className="editorial-main-stack">
          <DetailSection title="信息气质" content={style.vibe} />
          <BulletSection title="视觉与排版原则" items={style.principles} />
        </div>
        <div className="editorial-side-stack">
          <article className="detail-card note-card">
            <h2>阅读方式</h2>
            <p>这一类风格更适合用长文、侧注、注释块和跨段对照来呈现，因此页面结构会更接近编辑型参考页。</p>
          </article>
          <ExampleList title="代表案例" items={style.examples} />
        </div>
      </section>
      <section id="usage" className="wiki-article-section"><h2>适用场景</h2><ul>{style.useCases.map((item) => <li key={item}>{item}</li>)}</ul></section>
      <section id="pitfalls" className="wiki-article-section"><h2>风险与误区</h2><ul>{style.pitfalls.map((item) => <li key={item}>{item}</li>)}</ul></section>
      <section id="related"><RelatedSection relatedStyles={relatedStyles} /></section>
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
