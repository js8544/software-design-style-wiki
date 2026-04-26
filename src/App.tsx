import {
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useParams,
  useSearchParams,
} from "react-router-dom";
import {
  designStyles,
  siteMeta,
  styleMap,
  type DesignStyle,
} from "./data/designStyles";
import {
  AGENTATION_WEBHOOK_URL,
  useAgentationFetchBridge,
} from "./lib/agentation";

const categories = [
  "全部",
  ...new Set(designStyles.map((entry) => entry.category)),
];
const eras = ["全部", ...new Set(designStyles.map((entry) => entry.era))];

function App() {
  return (
    <BrowserRouter>
      <SiteShell />
    </BrowserRouter>
  );
}

function SiteShell() {
  useAgentationFetchBridge();
  const location = useLocation();
  const activeStyle = location.pathname.startsWith("/styles/")
    ? styleMap.get(location.pathname.replace("/styles/", ""))
    : undefined;

  useEffect(() => {
    const suffix =
      location.pathname === "/"
        ? "首页"
        : location.pathname === "/about"
          ? "方法与说明"
          : location.pathname === "/styles"
            ? "风格索引"
            : (activeStyle?.name ?? "风格条目");
    document.title = `${siteMeta.title} · ${suffix}`;
  }, [location.pathname, activeStyle]);

  useEffect(() => {
    const body = document.body;
    body.className = "";
    body.classList.add("route-base");
    if (location.pathname === "/") body.classList.add("route-home");
    if (location.pathname === "/styles") body.classList.add("route-index");
    if (location.pathname === "/about") body.classList.add("route-about");
    if (activeStyle) {
      body.classList.add(
        "route-detail",
        `style-${activeStyle.slug.replace(/[^a-z0-9]+/g, "-")}`,
        activeStyle.theme.pageClass,
      );
    }
    return () => {
      body.className = "";
    };
  }, [location.pathname, activeStyle]);

  return (
    <div className="app-shell">
      <header className="site-header atlas-header">
        <Link to="/" className="brand-mark atlas-brand">
          <span className="brand-chip">Software Design Style Wiki</span>
          <strong>
            把软件设计风格当作 atlas / handbook / reference corpus 来学习
          </strong>
        </Link>

        <nav className="site-nav" aria-label="站点导航">
          <NavLink to="/" end>
            首页
          </NavLink>
          <NavLink to="/styles">风格索引</NavLink>
          <NavLink to="/about">方法与说明</NavLink>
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

      <footer className="site-footer atlas-footer">
        <div>
          <strong>{designStyles.length}</strong> 个风格条目 /{" "}
          <strong>{categories.length - 1}</strong> 个分类 / 反馈经由 Agentation
          webhook 回流
        </div>
        <div className="footer-note">
          当前交付目标：参考站先成立，再让每页成为对应风格的活样本。
        </div>
      </footer>
    </div>
  );
}

function HomePage() {
  const featured = [
    "material-design",
    "human-interface",
    "skeuomorphism",
    "swiss-international",
    "cyberpunk",
    "dashboard-saas",
  ]
    .map((slug) => styleMap.get(slug))
    .filter((style): style is DesignStyle => Boolean(style));

  return (
    <section className="section-block portal-page">
      <div className="portal-hero-grid">
        <article className="portal-card portal-lead-card">
          <p className="eyebrow">Atlas front page</p>
          <h1>软件设计风格 Wiki</h1>
          <p className="lede">
            这里不是样式秀场，也不是只看几张漂亮截图的策展页；它更像一套可浏览、可比较、可回查的参考站。你可以从系统语言、视觉主义、时代背景、业务场景四个入口进入，再到具体条目里理解风格为什么会长成那样。
          </p>
          <div className="portal-actions">
            <Link className="primary-button" to="/styles">
              进入索引
            </Link>
            <Link className="secondary-button" to="/about">
              查看方法与范围
            </Link>
          </div>
        </article>

        <aside className="portal-card portal-infobox">
          <h2>Front page facts</h2>
          <dl>
            <div>
              <dt>条目数</dt>
              <dd>{designStyles.length} 个设计风格</dd>
            </div>
            <div>
              <dt>组织方式</dt>
              <dd>分类 / 时代 / 学习路径 / 相关风格跳转</dd>
            </div>
            <div>
              <dt>页面原则</dt>
              <dd>先是 reference page，再是风格化页面</dd>
            </div>
            <div>
              <dt>反馈方式</dt>
              <dd>方法页与条目页底部正式反馈表单</dd>
            </div>
          </dl>
        </aside>
      </div>

      <div className="portal-columns">
        <section className="portal-card portal-column">
          <h2>从哪里开始</h2>
          <ul className="portal-list dense">
            <li>
              <strong>先学系统语言：</strong> Material / Fluent / Human
              Interface / Dashboard SaaS
            </li>
            <li>
              <strong>再学视觉表面：</strong> Skeuomorphism / Glassmorphism /
              Neo-Brutalism / Web1 Retro
            </li>
            <li>
              <strong>最后学叙事世界观：</strong> Cyberpunk / Retro Futurism /
              Y2K / Data Viz Editorial
            </li>
          </ul>
        </section>

        <section className="portal-card portal-column">
          <h2>站点目录</h2>
          <ul className="portal-link-list">
            <li>
              <Link to="/styles?category=系统设计语言">系统设计语言</Link>
            </li>
            <li>
              <Link to="/styles?category=视觉隐喻">视觉隐喻与表面风格</Link>
            </li>
            <li>
              <Link to="/styles?category=现代主义%20%2F%20编辑">
                现代主义 / 编辑风格
              </Link>
            </li>
            <li>
              <Link to="/styles?category=企业%20%2F%20工作台">
                企业 / 工作台界面
              </Link>
            </li>
            <li>
              <Link to="/styles?category=未来%20%2F%20叙事风格">
                未来 / 叙事风格
              </Link>
            </li>
            <li>
              <Link to="/styles?category=复古%20%2F%20怀旧">
                复古 / 怀旧界面
              </Link>
            </li>
          </ul>
        </section>

        <section className="portal-card portal-column">
          <h2>阅读法</h2>
          <ol className="portal-list dense ordered">
            <li>先看定义与背景，确认风格不是只由视觉特效构成。</li>
            <li>再看“核心语法 / 组件模式 / 适用场景 / 风险”。</li>
            <li>最后通过相关风格回跳，做横向比较。</li>
          </ol>
        </section>
      </div>

      <section className="portal-card directory-card">
        <div className="portal-section-head">
          <div>
            <p className="eyebrow">Browse directory</p>
            <h2>按类别总览</h2>
          </div>
          <Link to="/styles">打开完整索引 →</Link>
        </div>
        <div className="directory-grid">
          {categories
            .filter((item) => item !== "全部")
            .map((category) => {
              const entries = designStyles.filter(
                (style) => style.category === category,
              );
              return (
                <article key={category} className="directory-card-item">
                  <h3>{category}</h3>
                  <p>{entries.length} 个条目</p>
                  <div className="track-links compact-links">
                    {entries.slice(0, 4).map((entry) => (
                      <Link key={entry.slug} to={`/styles/${entry.slug}`}>
                        {entry.name}
                      </Link>
                    ))}
                  </div>
                </article>
              );
            })}
        </div>
      </section>

      <section className="portal-card featured-table-card">
        <div className="portal-section-head">
          <div>
            <p className="eyebrow">Featured entries</p>
            <h2>建议首读条目</h2>
          </div>
        </div>
        <div className="featured-article-grid">
          {featured.map((style) => (
            <Link
              key={style.slug}
              to={`/styles/${style.slug}`}
              className={`feature-card ref-card ${style.theme.pageClass}`}
              style={styleTokens(style)}
            >
              <span>{style.category}</span>
              <h3>{style.name}</h3>
              <p>{style.hallmark}</p>
              <strong>进入条目 →</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="portal-card track-table-card">
        <div className="portal-section-head">
          <div>
            <p className="eyebrow">Learning tracks</p>
            <h2>按学习路径阅读</h2>
          </div>
        </div>
        <div className="track-table">
          {siteMeta.learningTracks.map((track) => (
            <article key={track.name} className="track-row">
              <div>
                <h3>{track.name}</h3>
                <p>{track.description}</p>
              </div>
              <div className="track-links compact-links">
                {track.slugs.map((slug) => {
                  const style = styleMap.get(slug);
                  return style ? (
                    <Link key={slug} to={`/styles/${slug}`}>
                      {style.name}
                    </Link>
                  ) : null;
                })}
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}

function StyleIndexPage() {
  const [params, setParams] = useSearchParams();
  const search = params.get("q") ?? "";
  const activeCategory = params.get("category") ?? "全部";
  const activeEra = params.get("era") ?? "全部";

  const filteredStyles = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return designStyles.filter((entry) => {
      const matchesCategory =
        activeCategory === "全部" || entry.category === activeCategory;
      const matchesEra = activeEra === "全部" || entry.era === activeEra;
      const haystack = [
        entry.name,
        entry.alias,
        entry.intro,
        entry.hallmark,
        ...entry.tags,
      ]
        .join(" ")
        .toLowerCase();
      const matchesSearch = keyword.length === 0 || haystack.includes(keyword);
      return matchesCategory && matchesEra && matchesSearch;
    });
  }, [activeCategory, activeEra, search]);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === "全部") next.delete(key);
    else next.set(key, value);
    setParams(next);
  };

  return (
    <section className="section-block index-page-shell">
      <div className="portal-section-head stacked">
        <div>
          <p className="eyebrow">Index / browse / compare</p>
          <h1>风格索引</h1>
          <p className="lede">
            索引页保持中性，负责检索、筛选和比较；强风格表达集中发生在条目页。
          </p>
        </div>
      </div>

      <div className="filter-panel">
        <label>
          搜索风格 / 标签
          <input
            value={search}
            onChange={(event) => updateParam("q", event.target.value)}
            placeholder="例如：glass、dashboard、editorial、retro"
          />
        </label>
        <label>
          类别
          <select
            value={activeCategory}
            onChange={(event) => updateParam("category", event.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
        <label>
          时代
          <select
            value={activeEra}
            onChange={(event) => updateParam("era", event.target.value)}
          >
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
        <span>
          当前筛选：{activeCategory} / {activeEra || "全部"}
        </span>
      </div>

      <div className="index-ledger">
        {filteredStyles.map((style) => (
          <Link
            key={style.slug}
            to={`/styles/${style.slug}`}
            className={`index-ledger-row ${style.theme.pageClass}`}
            style={styleTokens(style)}
          >
            <div>
              <span className="card-meta">{style.category}</span>
              <h3>{style.name}</h3>
              <p>{style.intro}</p>
            </div>
            <div className="index-ledger-meta">
              <span>{style.era}</span>
              <span>{style.learningLevel}</span>
              <strong>查看条目 →</strong>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <section className="section-block about-page about-shell">
      <div className="portal-section-head stacked">
        <div>
          <p className="eyebrow">Method / scope / feedback</p>
          <h1>方法与说明</h1>
          <p className="lede">
            这个站把“软件设计风格”当作知识对象处理：页面先承担解释与比较，再承担风格体验本身。
          </p>
        </div>
      </div>

      <div className="about-ledger">
        <article className="about-card spotlight">
          <h2>站点判断标准</h2>
          <ul>
            <li>首页必须像 atlas / wiki front page，而不是营销落地页。</li>
            <li>条目页必须像 reference article，而不是 block showcase。</li>
            <li>风格表达要附着在知识结构上，而不是盖过知识结构。</li>
          </ul>
        </article>
        <article className="about-card">
          <h2>当前收录口径</h2>
          <p>
            优先收录在真实软件产品里常见、边界清晰、适合教学比较的风格。首版共{" "}
            {designStyles.length} 个条目。
          </p>
        </article>
        <article className="about-card">
          <h2>如何阅读</h2>
          <p>
            建议先通过索引建立地图，再进入条目页阅读定义、背景、视觉语法、组件模式、适用场景、误区与相关风格。
          </p>
        </article>
      </div>

      <FeedbackPanel
        subject="方法页反馈"
        contextLabel="Software Design Style Wiki / 方法与说明"
      />
    </section>
  );
}

function StyleDetailPage() {
  const { slug } = useParams();
  const style = slug ? styleMap.get(slug) : undefined;

  if (!style) return <NotFoundPage />;

  const relatedStyles = style.related
    .map((relatedSlug) => styleMap.get(relatedSlug))
    .filter((entry): entry is DesignStyle => Boolean(entry));

  const Page = stylePageRegistry[style.slug] ?? DefaultStylePage;
  return <Page style={style} relatedStyles={relatedStyles} />;
}

type StylePageProps = {
  style: DesignStyle;
  relatedStyles: DesignStyle[];
};

const stylePageRegistry: Record<
  string,
  (props: StylePageProps) => ReactNode
> = {
  "material-design": MaterialDesignPage,
  "fluent-design": FluentDesignPage,
  "human-interface": HumanInterfacePage,
  "metro-ui": MetroUiPage,
  skeuomorphism: SkeuomorphismPage,
  neumorphism: NeumorphismPage,
  glassmorphism: GlassmorphismPage,
  claymorphism: ClaymorphismPage,
  "swiss-international": SwissInternationalPage,
  "bauhaus-digital": BauhausDigitalPage,
  minimalism: MinimalismPage,
  "neo-brutalism": NeoBrutalismPage,
  cyberpunk: CyberpunkPage,
  "retro-futurism": RetroFuturismPage,
  y2k: Y2KPage,
  "terminal-cli": TerminalCliPage,
  "dashboard-saas": DashboardSaasPage,
  "data-viz-editorial": DataVizEditorialPage,
  "web1-retro": Web1RetroPage,
};

function MaterialDesignPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-material-manual"
      toc={[
        ["definition", "定义"],
        ["grammar", "语法"],
        ["components", "组件模式"],
        ["usage", "适用场景"],
        ["pitfalls", "误区"],
      ]}
      aside={
        <FactPanel
          title="Quick facts"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Category", style.category],
            ["Level", style.learningLevel],
            ["Era", style.era],
          ]}
        />
      }
    >
      <ManualHero
        style={style}
        kicker="Component system / motion / token hierarchy"
        note="把它当作‘可扩展系统语言’去读，而不是单纯一套卡片外观。"
      />
      <TwoColumnGrid
        left={
          <ProseSection
            id="definition"
            title="定义与背景"
            content={style.background}
          />
        }
        right={<GlossaryPanel title="Token grammar" items={style.principles} />}
      />
      <ReferenceBoard title="组件模式" items={style.dos} tone="material" />
      <LedgerSection id="usage" title="适用场景" items={style.useCases} />
      <LedgerSection id="pitfalls" title="风险与误区" items={style.pitfalls} />
      <ComparisonStrip
        title="Do / Don't"
        left={style.dos}
        right={style.donts}
      />
    </StylePageFrame>
  );
}

function FluentDesignPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-fluent-workbench"
      toc={[
        ["definition", "定义"],
        ["layers", "层级"],
        ["workflows", "工作流"],
        ["examples", "案例"],
        ["pitfalls", "误区"],
      ]}
      aside={
        <FactPanel
          title="Workbench summary"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Vibe", style.vibe],
            ["Use", style.useCases[0]],
            ["Era", style.era],
          ]}
        />
      }
    >
      <WorkbenchHero style={style} headline="为复杂工作流服务的系统语言" />
      <PaneLayout
        primary={
          <ProseSection
            id="definition"
            title="为什么它像工作台"
            content={style.intro}
          />
        }
        secondary={<GlossaryPanel title="层级原则" items={style.principles} />}
      />
      <LedgerSection
        id="layers"
        title="表面、命令区与内容区"
        items={style.dos}
      />
      <LedgerSection
        id="workflows"
        title="适合放在哪里"
        items={style.useCases}
      />
      <ExampleShelf id="examples" title="代表案例" items={style.examples} />
      <LedgerSection id="pitfalls" title="常见误区" items={style.pitfalls} />
    </StylePageFrame>
  );
}

function HumanInterfacePage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-human-interface"
      toc={[
        ["definition", "定义"],
        ["content", "内容优先"],
        ["motion", "过渡与反馈"],
        ["usage", "适用场景"],
        ["related", "相关风格"],
      ]}
      aside={
        <FactPanel
          title="Apple-style reading notes"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Category", style.category],
            ["Level", style.learningLevel],
            ["Key phrase", "content first"],
          ]}
        />
      }
    >
      <EditorialHero
        style={style}
        eyebrow="Content first / quiet motion / refined feedback"
      />
      <NarrowEssaySection
        id="definition"
        title="定义与背景"
        content={style.background}
      />
      <InsetPair
        left={
          <LedgerSection
            id="content"
            title="内容优先意味着什么"
            items={style.principles}
          />
        }
        right={
          <LedgerSection
            id="motion"
            title="交互反馈应该如何克制"
            items={style.dos}
          />
        }
      />
      <ExampleShelf title="代表产品" items={style.examples} />
      <LedgerSection id="usage" title="适用场景" items={style.useCases} />
      <ComparisonStrip
        title="Do / Don't"
        left={style.dos}
        right={style.donts}
      />
    </StylePageFrame>
  );
}

function MetroUiPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-metro-ui"
      toc={[
        ["definition", "定义"],
        ["tiles", "Tile 结构"],
        ["navigation", "导航逻辑"],
        ["usage", "适用场景"],
        ["pitfalls", "误区"],
      ]}
      aside={
        <FactPanel
          title="Metro cues"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Vibe", style.vibe],
            ["Era", style.era],
            ["Category", style.category],
          ]}
        />
      }
    >
      <TileHero style={style} />
      <TileMatrix title="Tile 逻辑" items={style.principles} />
      <ProseSection
        id="definition"
        title="定义与背景"
        content={style.background}
      />
      <LedgerSection
        id="navigation"
        title="导航为什么要如此直给"
        items={style.dos}
      />
      <LedgerSection id="usage" title="适用场景" items={style.useCases} />
      <LedgerSection id="pitfalls" title="常见误区" items={style.pitfalls} />
    </StylePageFrame>
  );
}

function SkeuomorphismPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-skeuo-desk"
      toc={[
        ["definition", "定义"],
        ["materiality", "材质线索"],
        ["affordance", "可供性"],
        ["usage", "适用场景"],
        ["pitfalls", "误区"],
      ]}
      aside={
        <FactPanel
          title="材质卡片"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Key idea", "real-world metaphor"],
            ["Era", style.era],
            ["Category", style.category],
          ]}
        />
      }
    >
      <DeskHero style={style} headline="当界面借现实物体帮助用户理解" />
      <TwoColumnGrid
        left={
          <ProseSection
            id="definition"
            title="定义与背景"
            content={style.background}
          />
        }
        right={
          <LedgerSection
            id="materiality"
            title="材质线索"
            items={style.principles}
          />
        }
      />
      <NotebookSection
        id="affordance"
        title="为什么它会降低理解门槛"
        content={style.vibe}
      />
      <ExampleShelf title="典型对象" items={style.examples} />
      <LedgerSection id="usage" title="适用场景" items={style.useCases} />
      <LedgerSection id="pitfalls" title="风险与误区" items={style.pitfalls} />
    </StylePageFrame>
  );
}

function NeumorphismPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-neumo-controls"
      toc={[
        ["definition", "定义"],
        ["contrast", "对比度"],
        ["controls", "控件关系"],
        ["usage", "适用场景"],
        ["pitfalls", "误区"],
      ]}
      aside={
        <FactPanel
          title="Soft UI notes"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Key issue", "contrast"],
            ["Era", style.era],
            ["Category", style.category],
          ]}
        />
      }
    >
      <SoftPanelHero style={style} />
      <ControlDeck title="核心原则" items={style.principles} />
      <ProseSection
        id="definition"
        title="定义与背景"
        content={style.background}
      />
      <LedgerSection
        id="contrast"
        title="为什么它常常出问题"
        items={style.pitfalls}
      />
      <LedgerSection id="controls" title="控件应该怎么用" items={style.dos} />
      <LedgerSection id="usage" title="适合的范围" items={style.useCases} />
    </StylePageFrame>
  );
}

function GlassmorphismPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-glass-observatory"
      toc={[
        ["definition", "定义"],
        ["depth", "景深层次"],
        ["text", "正文策略"],
        ["usage", "适用场景"],
        ["related", "相关风格"],
      ]}
      aside={
        <FactPanel
          title="Glass notes"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Need", "background layer"],
            ["Era", style.era],
            ["Category", style.category],
          ]}
        />
      }
    >
      <ObservatoryHero style={style} />
      <PaneLayout
        primary={
          <ProseSection
            id="definition"
            title="定义与背景"
            content={style.background}
          />
        }
        secondary={<GlossaryPanel title="景深语法" items={style.principles} />}
      />
      <TranslucentRail
        id="text"
        title="为什么正文不能全透明"
        items={style.donts}
      />
      <LedgerSection id="usage" title="适用场景" items={style.useCases} />
      <ExampleShelf title="代表案例" items={style.examples} />
    </StylePageFrame>
  );
}

function ClaymorphismPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-clay-toybox"
      toc={[
        ["definition", "定义"],
        ["shapes", "形状语言"],
        ["playful", "玩具感"],
        ["usage", "适用场景"],
        ["pitfalls", "误区"],
      ]}
      aside={
        <FactPanel
          title="Clay summary"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Mood", style.vibe],
            ["Era", style.era],
            ["Category", style.category],
          ]}
        />
      }
    >
      <ToyboxHero style={style} />
      <BubbleBoard title="形状语言" items={style.principles} />
      <ProseSection
        id="definition"
        title="定义与背景"
        content={style.background}
      />
      <LedgerSection
        id="playful"
        title="玩具感如何服务品牌"
        items={style.dos}
      />
      <LedgerSection id="usage" title="适用场景" items={style.useCases} />
      <LedgerSection id="pitfalls" title="风险与误区" items={style.pitfalls} />
    </StylePageFrame>
  );
}

function SwissInternationalPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-swiss-sheet"
      toc={[
        ["definition", "定义"],
        ["grid", "网格与排版"],
        ["clarity", "清晰度"],
        ["usage", "适用场景"],
        ["pitfalls", "误区"],
      ]}
      aside={
        <FactPanel
          title="Swiss sheet"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Core", "grid + type"],
            ["Era", style.era],
            ["Category", style.category],
          ]}
        />
      }
    >
      <EditorialHero
        style={style}
        eyebrow="grid / alignment / asymmetry / clarity"
      />
      <MarginaliaLayout
        primary={
          <ProseSection
            id="definition"
            title="定义与背景"
            content={style.background}
          />
        }
        notes={<GlossaryPanel title="排版与网格" items={style.principles} />}
      />
      <LedgerSection
        id="clarity"
        title="为什么它适合做知识页"
        items={style.dos}
      />
      <LedgerSection id="usage" title="适用场景" items={style.useCases} />
      <LedgerSection id="pitfalls" title="风险与误区" items={style.pitfalls} />
    </StylePageFrame>
  );
}

function BauhausDigitalPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-bauhaus-poster"
      toc={[
        ["definition", "定义"],
        ["geometry", "几何结构"],
        ["color", "色彩组织"],
        ["usage", "适用场景"],
        ["examples", "案例"],
      ]}
      aside={
        <FactPanel
          title="Bauhaus cues"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Core", "geometry"],
            ["Era", style.era],
            ["Category", style.category],
          ]}
        />
      }
    >
      <PosterHero style={style} />
      <GeometryBoard title="几何与秩序" items={style.principles} />
      <ProseSection
        id="definition"
        title="定义与背景"
        content={style.background}
      />
      <LedgerSection id="color" title="色彩与结构" items={style.dos} />
      <LedgerSection id="usage" title="适用场景" items={style.useCases} />
      <ExampleShelf id="examples" title="代表案例" items={style.examples} />
    </StylePageFrame>
  );
}

function MinimalismPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-minimal-essay"
      toc={[
        ["definition", "定义"],
        ["reduction", "删减"],
        ["hierarchy", "层级"],
        ["usage", "适用场景"],
        ["pitfalls", "误区"],
      ]}
      aside={
        <FactPanel
          title="Minimal notes"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Core", "reduction"],
            ["Era", style.era],
            ["Category", style.category],
          ]}
        />
      }
    >
      <EssayHero style={style} />
      <NarrowEssaySection
        id="definition"
        title="定义与背景"
        content={style.background}
      />
      <LedgerSection
        id="reduction"
        title="删减不是删信息"
        items={style.principles}
      />
      <LedgerSection
        id="hierarchy"
        title="层级如何维持可读性"
        items={style.dos}
      />
      <LedgerSection id="usage" title="适用场景" items={style.useCases} />
      <LedgerSection id="pitfalls" title="常见误区" items={style.pitfalls} />
    </StylePageFrame>
  );
}

function NeoBrutalismPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-neo-brutalism"
      toc={[
        ["definition", "定义"],
        ["attitude", "态度"],
        ["contrast", "对比"],
        ["usage", "适用场景"],
        ["pitfalls", "误区"],
      ]}
      aside={
        <FactPanel
          title="Brutal cues"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Core", "thick borders"],
            ["Era", style.era],
            ["Category", style.category],
          ]}
        />
      }
    >
      <BrutalHero style={style} />
      <CollageBoard title="态度与语气" items={style.principles} />
      <ProseSection
        id="definition"
        title="定义与背景"
        content={style.background}
      />
      <LedgerSection id="contrast" title="高对比的使用原则" items={style.dos} />
      <LedgerSection id="usage" title="适用场景" items={style.useCases} />
      <LedgerSection id="pitfalls" title="风险与误区" items={style.pitfalls} />
    </StylePageFrame>
  );
}

function CyberpunkPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-cyberpunk-dossier"
      toc={[
        ["definition", "定义"],
        ["world", "世界观"],
        ["signals", "信号语言"],
        ["usage", "适用场景"],
        ["examples", "案例"],
      ]}
      aside={
        <FactPanel
          title="Cyber dossier"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Tone", style.vibe],
            ["Era", style.era],
            ["Category", style.category],
          ]}
        />
      }
    >
      <DossierHero style={style} />
      <SignalGrid title="信号语言" items={style.principles} />
      <ProseSection
        id="definition"
        title="定义与背景"
        content={style.background}
      />
      <LedgerSection id="world" title="世界观如何进入界面" items={style.dos} />
      <LedgerSection id="usage" title="适用场景" items={style.useCases} />
      <ExampleShelf id="examples" title="代表案例" items={style.examples} />
    </StylePageFrame>
  );
}

function RetroFuturismPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-retro-future"
      toc={[
        ["definition", "定义"],
        ["optimism", "未来想象"],
        ["visuals", "视觉线索"],
        ["usage", "适用场景"],
        ["pitfalls", "误区"],
      ]}
      aside={
        <FactPanel
          title="Retro-future notes"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Tone", "optimistic future"],
            ["Era", style.era],
            ["Category", style.category],
          ]}
        />
      }
    >
      <MagazineHero style={style} />
      <ProseSection
        id="definition"
        title="定义与背景"
        content={style.background}
      />
      <LedgerSection
        id="optimism"
        title="为什么它不是简单复古"
        items={style.principles}
      />
      <LedgerSection id="visuals" title="视觉线索" items={style.dos} />
      <LedgerSection id="usage" title="适用场景" items={style.useCases} />
      <LedgerSection id="pitfalls" title="风险与误区" items={style.pitfalls} />
    </StylePageFrame>
  );
}

function Y2KPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-y2k-scrapbook"
      toc={[
        ["definition", "定义"],
        ["shine", "高亮与金属感"],
        ["nostalgia", "怀旧来源"],
        ["usage", "适用场景"],
        ["examples", "案例"],
      ]}
      aside={
        <FactPanel
          title="Y2K cues"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Mood", style.vibe],
            ["Era", style.era],
            ["Category", style.category],
          ]}
        />
      }
    >
      <ChromeHero style={style} />
      <StickerBoard title="视觉语法" items={style.principles} />
      <ProseSection
        id="definition"
        title="定义与背景"
        content={style.background}
      />
      <LedgerSection id="nostalgia" title="怀旧来源" items={style.dos} />
      <LedgerSection id="usage" title="适用场景" items={style.useCases} />
      <ExampleShelf id="examples" title="代表案例" items={style.examples} />
    </StylePageFrame>
  );
}

function TerminalCliPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-terminal-cli"
      toc={[
        ["definition", "定义"],
        ["syntax", "语法"],
        ["density", "信息密度"],
        ["usage", "适用场景"],
        ["pitfalls", "误区"],
      ]}
      aside={
        <FactPanel
          title="CLI file"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Core", "density"],
            ["Era", style.era],
            ["Category", style.category],
          ]}
        />
      }
    >
      <TerminalHero style={style} />
      <CommandTranscript title="语法要点" items={style.principles} />
      <ProseSection
        id="definition"
        title="定义与背景"
        content={style.background}
      />
      <LedgerSection id="density" title="高密度如何不乱" items={style.dos} />
      <LedgerSection id="usage" title="适用场景" items={style.useCases} />
      <LedgerSection id="pitfalls" title="风险与误区" items={style.pitfalls} />
    </StylePageFrame>
  );
}

function DashboardSaasPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-dashboard-saas"
      toc={[
        ["definition", "定义"],
        ["ops", "操作面"],
        ["reporting", "报告层"],
        ["usage", "适用场景"],
        ["pitfalls", "误区"],
      ]}
      aside={
        <FactPanel
          title="Dashboard brief"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Core", "clarity under density"],
            ["Era", style.era],
            ["Category", style.category],
          ]}
        />
      }
    >
      <DashboardHero style={style} />
      <MetricsBoard title="操作与信息分层" items={style.principles} />
      <ProseSection
        id="definition"
        title="定义与背景"
        content={style.background}
      />
      <LedgerSection id="ops" title="工作台为什么强调节奏" items={style.dos} />
      <LedgerSection id="reporting" title="适用场景" items={style.useCases} />
      <LedgerSection id="pitfalls" title="风险与误区" items={style.pitfalls} />
    </StylePageFrame>
  );
}

function DataVizEditorialPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-data-viz-editorial"
      toc={[
        ["definition", "定义"],
        ["narrative", "叙事结构"],
        ["charts", "图表角色"],
        ["usage", "适用场景"],
        ["examples", "案例"],
      ]}
      aside={
        <FactPanel
          title="Editorial notes"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Core", "narrative + charts"],
            ["Era", style.era],
            ["Category", style.category],
          ]}
        />
      }
    >
      <NewsroomHero style={style} />
      <MarginaliaLayout
        primary={
          <ProseSection
            id="definition"
            title="定义与背景"
            content={style.background}
          />
        }
        notes={<GlossaryPanel title="叙事结构" items={style.principles} />}
      />
      <LedgerSection id="charts" title="图表在页面里的角色" items={style.dos} />
      <LedgerSection id="usage" title="适用场景" items={style.useCases} />
      <ExampleShelf id="examples" title="代表案例" items={style.examples} />
    </StylePageFrame>
  );
}

function Web1RetroPage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-web1-retro"
      toc={[
        ["definition", "定义"],
        ["html", "页面语言"],
        ["navigation", "导航感"],
        ["usage", "适用场景"],
        ["pitfalls", "误区"],
      ]}
      aside={
        <FactPanel
          title="Web1 archive"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Core", "link-first navigation"],
            ["Era", style.era],
            ["Category", style.category],
          ]}
        />
      }
    >
      <ArchiveHero style={style} />
      <TableLayoutBoard title="页面语言" items={style.principles} />
      <ProseSection
        id="definition"
        title="定义与背景"
        content={style.background}
      />
      <LedgerSection id="navigation" title="导航感来自哪里" items={style.dos} />
      <LedgerSection id="usage" title="适用场景" items={style.useCases} />
      <LedgerSection id="pitfalls" title="风险与误区" items={style.pitfalls} />
    </StylePageFrame>
  );
}

function DefaultStylePage({ style, relatedStyles }: StylePageProps) {
  return (
    <StylePageFrame
      style={style}
      relatedStyles={relatedStyles}
      className="page-default-reference"
      toc={[
        ["definition", "定义"],
        ["background", "背景"],
        ["principles", "原则"],
        ["usage", "适用场景"],
        ["pitfalls", "误区"],
      ]}
      aside={
        <FactPanel
          title="Quick facts"
          style={style}
          facts={[
            ["Hallmark", style.hallmark],
            ["Category", style.category],
            ["Era", style.era],
            ["Level", style.learningLevel],
          ]}
        />
      }
    >
      <ManualHero style={style} kicker={style.alias} note={style.vibe} />
      <ProseSection id="definition" title="定义" content={style.intro} />
      <ProseSection
        id="background"
        title="历史背景"
        content={style.background}
      />
      <LedgerSection
        id="principles"
        title="核心原则"
        items={style.principles}
      />
      <LedgerSection id="usage" title="适用场景" items={style.useCases} />
      <LedgerSection id="pitfalls" title="风险与误区" items={style.pitfalls} />
    </StylePageFrame>
  );
}

function StylePageFrame({
  style,
  relatedStyles,
  className,
  toc,
  aside,
  children,
}: {
  style: DesignStyle;
  relatedStyles: DesignStyle[];
  className: string;
  toc: Array<[string, string]>;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <article
      className={`style-reference-page ${className} ${style.theme.pageClass}`}
      style={styleTokens(style)}
    >
      <div className="page-prelude">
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
      </div>

      <div className="style-reference-layout">
        <aside className="local-toc">
          <h2>On this page</h2>
          <ol>
            {toc.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ol>
        </aside>

        <div className="style-reference-main">
          {children}
          <RelatedStylesSection relatedStyles={relatedStyles} />
          <FeedbackPanel
            subject={`${style.name} 条目反馈`}
            contextLabel={`Style entry / ${style.name}`}
          />
        </div>

        <aside className="style-reference-rail">{aside}</aside>
      </div>
    </article>
  );
}

function FeedbackPanel({
  subject,
  contextLabel,
}: {
  subject: string;
  contextLabel: string;
}) {
  const [note, setNote] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!note.trim()) return;
    setStatus("sending");
    try {
      const output = [
        `# ${subject}`,
        "",
        `Context: ${contextLabel}`,
        "",
        note.trim(),
        email.trim() ? `\nContact: ${email.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const response = await fetch(AGENTATION_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "submit",
          timestamp: Date.now(),
          output,
          annotations: [],
          source: "software-design-style-wiki-feedback-form",
          contact_email: email.trim() || undefined,
        }),
      });

      if (!response.ok) throw new Error(`Webhook failed: ${response.status}`);
      setStatus("sent");
      setNote("");
      setEmail("");
      window.setTimeout(() => setStatus("idle"), 2200);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="feedback-panel reference-card">
      <div>
        <p className="eyebrow">Feedback via Agentation</p>
        <h2>对这个页面提意见</h2>
        <p>
          这里提交的是正式反馈表单，不再直接暴露调试工具栏。提交时会带上当前页面
          URL 和项目上下文。
        </p>
      </div>
      <form onSubmit={handleSubmit} className="feedback-form">
        <label>
          反馈内容
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={5}
            placeholder="例如：这页的知识结构不够清楚，或这种风格表达还不够像它自己。"
          />
        </label>
        <label>
          联系方式（可选）
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="email@example.com"
          />
        </label>
        <div className="feedback-actions">
          <button
            type="submit"
            className="primary-button"
            disabled={status === "sending" || !note.trim()}
          >
            {status === "sending" ? "发送中…" : "发送反馈"}
          </button>
          <span className={`feedback-status status-${status}`}>
            {feedbackStatusText[status]}
          </span>
        </div>
      </form>
    </section>
  );
}

const feedbackStatusText = {
  idle: "内容会通过 Agentation webhook 回流。",
  sending: "正在发送到 Agentation…",
  sent: "已发送。",
  error: "发送失败，请稍后重试。",
} as const;

function FactPanel({
  title,
  style,
  facts,
}: {
  title: string;
  style: DesignStyle;
  facts: Array<[string, string]>;
}) {
  return (
    <section className="reference-card fact-panel">
      <h2>{title}</h2>
      <dl>
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="tag-cloud compact">
        {style.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </section>
  );
}

function RelatedStylesSection({
  relatedStyles,
}: {
  relatedStyles: DesignStyle[];
}) {
  return (
    <section id="related" className="reference-card related-panel">
      <h2>相关风格</h2>
      <div className="track-links compact-links">
        {relatedStyles.map((style) => (
          <Link key={style.slug} to={`/styles/${style.slug}`}>
            {style.name}
          </Link>
        ))}
      </div>
    </section>
  );
}

function ManualHero({
  style,
  kicker,
  note,
}: {
  style: DesignStyle;
  kicker: string;
  note: string;
}) {
  return (
    <header className="reference-card hero-card manual-hero">
      <p className="eyebrow">{kicker}</p>
      <p className="style-alias">{style.alias}</p>
      <h1>{style.name}</h1>
      <p className="lede">{style.intro}</p>
      <p className="hero-note">{note}</p>
    </header>
  );
}

function EditorialHero({
  style,
  eyebrow,
}: {
  style: DesignStyle;
  eyebrow: string;
}) {
  return (
    <header className="reference-card hero-card editorial-hero">
      <p className="eyebrow">{eyebrow}</p>
      <p className="style-alias">{style.alias}</p>
      <h1>{style.name}</h1>
      <p className="lede">{style.intro}</p>
    </header>
  );
}

function WorkbenchHero({
  style,
  headline,
}: {
  style: DesignStyle;
  headline: string;
}) {
  return (
    <header className="reference-card hero-card workbench-hero">
      <div>
        <p className="style-alias">{style.alias}</p>
        <h1>{style.name}</h1>
        <p className="lede">{headline}</p>
      </div>
      <div className="hero-metrics">
        <div>
          <span>Hallmark</span>
          <strong>{style.hallmark}</strong>
        </div>
        <div>
          <span>Category</span>
          <strong>{style.category}</strong>
        </div>
      </div>
    </header>
  );
}

function TileHero({ style }: { style: DesignStyle }) {
  return (
    <header className="reference-card hero-card metro-hero">
      <div className="metro-hero-copy">
        <p className="style-alias">{style.alias}</p>
        <h1>{style.name}</h1>
        <p className="lede">{style.intro}</p>
      </div>
      <div className="metro-hero-tiles">
        <span>{style.category}</span>
        <span>{style.era}</span>
        <span>{style.learningLevel}</span>
      </div>
    </header>
  );
}

function DeskHero({
  style,
  headline,
}: {
  style: DesignStyle;
  headline: string;
}) {
  return (
    <header className="reference-card hero-card desk-hero">
      <p className="style-alias">{style.alias}</p>
      <h1>{style.name}</h1>
      <p className="lede">{headline}</p>
      <p>{style.intro}</p>
    </header>
  );
}

function SoftPanelHero({ style }: { style: DesignStyle }) {
  return (
    <header className="reference-card hero-card soft-panel-hero">
      <p className="style-alias">{style.alias}</p>
      <h1>{style.name}</h1>
      <p className="lede">{style.intro}</p>
      <div className="pill-row">
        {style.tags.slice(0, 4).map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </header>
  );
}

function ObservatoryHero({ style }: { style: DesignStyle }) {
  return (
    <header className="reference-card hero-card observatory-hero">
      <p className="style-alias">{style.alias}</p>
      <h1>{style.name}</h1>
      <p className="lede">{style.intro}</p>
      <div className="hero-glass-orbits">
        <span />
        <span />
        <span />
      </div>
    </header>
  );
}

function ToyboxHero({ style }: { style: DesignStyle }) {
  return (
    <header className="reference-card hero-card toybox-hero">
      <p className="style-alias">{style.alias}</p>
      <h1>{style.name}</h1>
      <p className="lede">{style.intro}</p>
    </header>
  );
}

function PosterHero({ style }: { style: DesignStyle }) {
  return (
    <header className="reference-card hero-card poster-hero">
      <p className="style-alias">{style.alias}</p>
      <h1>{style.name}</h1>
      <p className="lede">{style.intro}</p>
    </header>
  );
}

function EssayHero({ style }: { style: DesignStyle }) {
  return (
    <header className="reference-card hero-card essay-hero">
      <p className="style-alias">{style.alias}</p>
      <h1>{style.name}</h1>
      <p className="lede">{style.intro}</p>
    </header>
  );
}

function BrutalHero({ style }: { style: DesignStyle }) {
  return (
    <header className="reference-card hero-card brutal-hero">
      <p className="style-alias">{style.alias}</p>
      <h1>{style.name}</h1>
      <p className="lede">{style.intro}</p>
    </header>
  );
}

function DossierHero({ style }: { style: DesignStyle }) {
  return (
    <header className="reference-card hero-card dossier-hero">
      <p className="style-alias">{style.alias}</p>
      <h1>{style.name}</h1>
      <p className="lede">{style.intro}</p>
      <p className="hero-note">{style.vibe}</p>
    </header>
  );
}

function MagazineHero({ style }: { style: DesignStyle }) {
  return (
    <header className="reference-card hero-card magazine-hero">
      <p className="style-alias">{style.alias}</p>
      <h1>{style.name}</h1>
      <p className="lede">{style.intro}</p>
    </header>
  );
}

function ChromeHero({ style }: { style: DesignStyle }) {
  return (
    <header className="reference-card hero-card chrome-hero">
      <p className="style-alias">{style.alias}</p>
      <h1>{style.name}</h1>
      <p className="lede">{style.intro}</p>
    </header>
  );
}

function TerminalHero({ style }: { style: DesignStyle }) {
  return (
    <header className="reference-card hero-card terminal-hero">
      <pre className="terminal-prompt">$ open style/{style.slug}</pre>
      <h1>{style.name}</h1>
      <p className="lede">{style.intro}</p>
    </header>
  );
}

function DashboardHero({ style }: { style: DesignStyle }) {
  return (
    <header className="reference-card hero-card dashboard-hero">
      <div>
        <p className="style-alias">{style.alias}</p>
        <h1>{style.name}</h1>
        <p className="lede">{style.intro}</p>
      </div>
      <div className="hero-metrics compact">
        <div>
          <span>Density</span>
          <strong>high</strong>
        </div>
        <div>
          <span>Clarity</span>
          <strong>must stay</strong>
        </div>
      </div>
    </header>
  );
}

function NewsroomHero({ style }: { style: DesignStyle }) {
  return (
    <header className="reference-card hero-card newsroom-hero">
      <p className="style-alias">{style.alias}</p>
      <h1>{style.name}</h1>
      <p className="lede">{style.intro}</p>
    </header>
  );
}

function ArchiveHero({ style }: { style: DesignStyle }) {
  return (
    <header className="reference-card hero-card archive-hero">
      <p className="style-alias">{style.alias}</p>
      <h1>{style.name}</h1>
      <p className="lede">{style.intro}</p>
      <div className="archive-nav-row">
        <span>home</span>
        <span>links</span>
        <span>guestbook</span>
      </div>
    </header>
  );
}

function ProseSection({
  id,
  title,
  content,
}: {
  id: string;
  title: string;
  content: string;
}) {
  return (
    <section id={id} className="reference-card prose-section">
      <h2>{title}</h2>
      <p>{content}</p>
    </section>
  );
}

function LedgerSection({
  id,
  title,
  items,
}: {
  id?: string;
  title: string;
  items: string[];
}) {
  return (
    <section id={id} className="reference-card ledger-section">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function GlossaryPanel({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="reference-card glossary-panel">
      <h2>{title}</h2>
      <ol>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    </section>
  );
}

function ExampleShelf({
  id,
  title,
  items,
}: {
  id?: string;
  title: string;
  items: string[];
}) {
  return (
    <section id={id} className="reference-card example-shelf">
      <h2>{title}</h2>
      <div className="example-pill-grid">
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
}

function ComparisonStrip({
  title,
  left,
  right,
}: {
  title: string;
  left: string[];
  right: string[];
}) {
  return (
    <section className="comparison-strip">
      <article className="reference-card">
        <h2>{title} · Do</h2>
        <ul>
          {left.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>
      <article className="reference-card">
        <h2>{title} · Don&apos;t</h2>
        <ul>
          {right.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}

function TwoColumnGrid({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <section className="two-column-grid">
      {left}
      {right}
    </section>
  );
}

function PaneLayout({
  primary,
  secondary,
}: {
  primary: ReactNode;
  secondary: ReactNode;
}) {
  return (
    <section className="pane-layout">
      {primary}
      {secondary}
    </section>
  );
}

function InsetPair({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <section className="inset-pair">
      {left}
      {right}
    </section>
  );
}

function MarginaliaLayout({
  primary,
  notes,
}: {
  primary: ReactNode;
  notes: ReactNode;
}) {
  return (
    <section className="marginalia-layout">
      {primary}
      <aside>{notes}</aside>
    </section>
  );
}

function NarrowEssaySection({
  id,
  title,
  content,
}: {
  id: string;
  title: string;
  content: string;
}) {
  return (
    <section id={id} className="reference-card narrow-essay-section">
      <h2>{title}</h2>
      <p>{content}</p>
    </section>
  );
}

function NotebookSection({
  id,
  title,
  content,
}: {
  id: string;
  title: string;
  content: string;
}) {
  return (
    <section id={id} className="reference-card notebook-section">
      <h2>{title}</h2>
      <p>{content}</p>
    </section>
  );
}

function ReferenceBoard({
  title,
  items,
  tone,
}: {
  title: string;
  items: string[];
  tone: string;
}) {
  return (
    <section className={`reference-card reference-board tone-${tone}`}>
      <h2>{title}</h2>
      <div className="board-grid">
        {items.map((item) => (
          <article key={item}>
            <p>{item}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function TileMatrix({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="reference-card tile-matrix">
      <h2>{title}</h2>
      <div className="tile-grid">
        {items.map((item) => (
          <article key={item}>
            <p>{item}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ControlDeck({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="reference-card control-deck">
      <h2>{title}</h2>
      <div className="soft-card-grid">
        {items.map((item) => (
          <article key={item}>
            <p>{item}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function BubbleBoard({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="reference-card bubble-board">
      <h2>{title}</h2>
      <div className="bubble-grid">
        {items.map((item) => (
          <article key={item}>
            <p>{item}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function GeometryBoard({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="reference-card geometry-board">
      <h2>{title}</h2>
      <div className="geometry-grid">
        {items.map((item) => (
          <article key={item}>
            <p>{item}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function CollageBoard({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="reference-card collage-board">
      <h2>{title}</h2>
      <div className="collage-grid">
        {items.map((item) => (
          <article key={item}>
            <p>{item}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function SignalGrid({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="reference-card signal-grid-board">
      <h2>{title}</h2>
      <div className="signal-grid">
        {items.map((item) => (
          <article key={item}>
            <p>{item}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function StickerBoard({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="reference-card sticker-board">
      <h2>{title}</h2>
      <div className="sticker-grid">
        {items.map((item) => (
          <article key={item}>
            <p>{item}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function CommandTranscript({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <section className="reference-card command-transcript">
      <h2>{title}</h2>
      <div>
        {items.map((item, index) => (
          <p key={item}>
            <span>$ {index + 1}</span>
            {item}
          </p>
        ))}
      </div>
    </section>
  );
}

function MetricsBoard({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="reference-card metrics-board">
      <h2>{title}</h2>
      <div className="metrics-grid">
        {items.map((item) => (
          <article key={item}>
            <p>{item}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function TableLayoutBoard({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <section className="reference-card table-layout-board">
      <h2>{title}</h2>
      <table>
        <tbody>
          {items.map((item, index) => (
            <tr key={item}>
              <td>{index + 1}</td>
              <td>{item}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function TranslucentRail({
  id,
  title,
  items,
}: {
  id: string;
  title: string;
  items: string[];
}) {
  return (
    <section id={id} className="reference-card translucent-rail">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function NotFoundPage() {
  return (
    <section className="section-block not-found-card">
      <h1>这个风格页面不存在。</h1>
      <p>返回风格索引，继续从 atlas 里浏览其他条目。</p>
      <Link className="primary-button" to="/styles">
        回到风格索引
      </Link>
    </section>
  );
}

function styleTokens(style: DesignStyle): CSSProperties {
  return {
    "--style-accent": style.theme.accent,
    "--style-bg": style.theme.bg,
    "--style-surface": style.theme.surface,
    "--style-text": style.theme.text,
    "--style-muted": style.theme.muted,
    "--style-border": style.theme.border,
    "--style-display": style.theme.displayFont,
    "--style-body": style.theme.bodyFont,
    "--style-radius": style.theme.radius,
    "--style-shadow": style.theme.shadow,
  } as CSSProperties;
}

export default App;
