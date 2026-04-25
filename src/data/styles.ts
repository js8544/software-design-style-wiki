export type StyleSection = {
  id: string;
  title: string;
  content: string;
  bullets: string[];
};

export type StyleTheme = {
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  accent: string;
  accentSoft: string;
  border: string;
  shadow: string;
  radius: string;
  fontFamily: string;
  heroPattern: string;
  caseStyle: string;
  cardStyle: string;
};

export type DesignStyle = {
  slug: string;
  name: string;
  tagline: string;
  era: string;
  categories: string[];
  summary: string;
  relatedSlugs: string[];
  keywords: string[];
  featuredProducts: string[];
  sections: StyleSection[];
  theme: StyleTheme;
};

export const stylesCatalog: DesignStyle[] = [
  {
    "slug": "skeuomorphism",
    "name": "Skeuomorphism",
    "tagline": "Digital objects that mimic physical materials, depth, and tactility.",
    "era": "2007–2013 mainstream peak",
    "categories": [
      "Material illusion",
      "Mobile-first history",
      "Early smartphone UI"
    ],
    "summary": "Skeuomorphism uses familiar physical cues—leather, glass, paper, felt, chrome, and shadows—to make digital interfaces feel learnable by analogy.",
    "relatedSlugs": [
      "glassmorphism",
      "neumorphism",
      "material-design"
    ],
    "keywords": [
      "texture",
      "depth",
      "real-world metaphor",
      "shadow",
      "gloss"
    ],
    "featuredProducts": [
      "Early iPhone apps",
      "iOS 6",
      "Calendar and Notes metaphors"
    ],
    "sections": [
      {
        "id": "definition",
        "title": "Definition",
        "content": "Skeuomorphism makes digital controls look and behave like recognizable real-world objects. Buttons feel pressable, calendars resemble stitched leather planners, and notes look pinned on paper. The goal is immediate familiarity, especially when users are new to a computing platform.",
        "bullets": []
      },
      {
        "id": "origin",
        "title": "Origin and background",
        "content": "The style became especially visible in the first smartphone decade, when product teams wanted touchscreens to feel intuitive for mainstream users. Rich textures and analog metaphors lowered the learning curve by borrowing from objects people already understood.",
        "bullets": []
      },
      {
        "id": "traits",
        "title": "Core traits",
        "content": "The style leans on depth, bevels, highlights, texture overlays, stitched edges, and explicit affordance. Interactions often emphasize push, slide, flip, or turn metaphors rather than abstract state changes.",
        "bullets": [
          "Layered shadows and specular highlights",
          "Strong illusion of material thickness",
          "Literal icon metaphors such as notebooks, tapes, shelves, and dashboards"
        ]
      },
      {
        "id": "visual",
        "title": "Color, type, and component patterns",
        "content": "Palettes often use rich browns, creams, metallic grays, and glossy accent colors. Typography is usually legible and conventional, while components favor raised buttons, inset panels, stitched headers, and highly ornamented toolbars.",
        "bullets": [
          "Realistic paper or leather backgrounds",
          "Inset and raised controls side by side",
          "Decorative borders that frame content like a physical object"
        ]
      },
      {
        "id": "examples",
        "title": "Representative products",
        "content": "Apple's early mobile apps are the canonical reference, but the pattern also appeared in e-readers, media players, dashboards, and productivity apps during the transition from desktop metaphors to touch UX.",
        "bullets": []
      },
      {
        "id": "fit",
        "title": "Where it works well",
        "content": "Skeuomorphism is useful when onboarding matters more than density or neutrality. It can also support playful brand worlds, themed experiences, and products where emotional warmth is a deliberate differentiator.",
        "bullets": [
          "Consumer onboarding flows",
          "Children's products and hobby tools",
          "Theme-heavy branded experiences"
        ]
      },
      {
        "id": "cautions",
        "title": "Risks and misuse",
        "content": "Heavy ornamentation can hurt scalability, accessibility, and information density. When every control is decorated, interfaces can become noisy and dated. Literal metaphors also age poorly if they no longer match how the product actually works.",
        "bullets": [
          "Visual clutter on data-heavy screens",
          "Textures that compete with content",
          "Aging quickly as platform norms change"
        ]
      },
      {
        "id": "related",
        "title": "Related styles",
        "content": "Glassmorphism and neumorphism inherit the interest in depth and material cues, but they abstract it. Material Design preserves affordance and elevation while removing most literal texture.",
        "bullets": []
      }
    ],
    "theme": {
      "background": "#f1e4d2",
      "surface": "#fff6eb",
      "surfaceAlt": "#d7b088",
      "text": "#3e2414",
      "muted": "#7c5b47",
      "accent": "#9d4a22",
      "accentSoft": "rgba(157, 74, 34, 0.12)",
      "border": "rgba(73, 42, 20, 0.2)",
      "shadow": "0 22px 50px rgba(93, 55, 31, 0.18)",
      "radius": "28px",
      "fontFamily": "\"Georgia\", \"Times New Roman\", serif",
      "heroPattern": "linear-gradient(135deg, rgba(255,255,255,0.45), rgba(157,74,34,0.12))",
      "caseStyle": "capitalize",
      "cardStyle": "beveled"
    }
  },
  {
    "slug": "flat-design",
    "name": "Flat Design",
    "tagline": "Reduction, clarity, and bold graphic planes without decorative texture.",
    "era": "2012 onward",
    "categories": [
      "Reduction",
      "Platform simplification",
      "Modernist influence"
    ],
    "summary": "Flat Design strips away heavy physical metaphor and focuses on clean geometry, strong color blocks, and simplified hierarchy.",
    "relatedSlugs": [
      "minimalism",
      "swiss-international-style",
      "material-design"
    ],
    "keywords": [
      "reduction",
      "solid color",
      "clean geometry",
      "simple iconography"
    ],
    "featuredProducts": [
      "Windows Phone / Metro lineage",
      "Simple marketing sites",
      "Design system dashboards"
    ],
    "sections": [
      {
        "id": "definition",
        "title": "Definition",
        "content": "Flat Design removes simulated texture and physical ornament in favor of clear shapes, spacious layouts, and direct hierarchy. It values visual economy: fewer effects, more signal.",
        "bullets": []
      },
      {
        "id": "origin",
        "title": "Origin and background",
        "content": "The style gained momentum as mobile and responsive design matured. Designers needed interfaces that scaled cleanly across screen sizes and felt more contemporary than skeuomorphic metaphors.",
        "bullets": []
      },
      {
        "id": "traits",
        "title": "Core traits",
        "content": "Flat interfaces rely on layout, contrast, typography, and color rather than bevels or textures. They often use iconography, simple illustrations, and modular cards or tiles to organize information.",
        "bullets": [
          "Minimal shadows or none at all",
          "Large areas of uninterrupted color",
          "Affordance communicated through spacing and hierarchy"
        ]
      },
      {
        "id": "visual",
        "title": "Color, type, and component patterns",
        "content": "Colors are often bold and easy to segment. Sans-serif typography and grid alignment do most of the work. Buttons, tabs, and cards are simplified to outlines or filled rectangles.",
        "bullets": [
          "Bright brand accents against neutral backgrounds",
          "Icon-led navigation",
          "Simple shapes with consistent stroke logic"
        ]
      },
      {
        "id": "examples",
        "title": "Representative products",
        "content": "The style shows up in admin panels, content products, web apps, and landing pages that prioritize readability and low visual friction over material realism.",
        "bullets": []
      },
      {
        "id": "fit",
        "title": "Where it works well",
        "content": "Flat Design is a good default for general-purpose applications because it is maintainable and easy to scale. It works especially well when teams need a system that stays legible across many modules.",
        "bullets": [
          "SaaS dashboards",
          "Cross-platform web apps",
          "Brand systems that prefer neutrality"
        ]
      },
      {
        "id": "cautions",
        "title": "Risks and misuse",
        "content": "Taken too far, flat interfaces can lose affordance. If every component becomes a quiet rectangle, users may struggle to tell what is interactive. Contrast and spacing must be handled with discipline.",
        "bullets": [
          "Ghost buttons with weak discoverability",
          "Overly generic component styling",
          "Lack of emphasis in dense workflows"
        ]
      },
      {
        "id": "related",
        "title": "Related styles",
        "content": "Material Design adds explicit elevation and motion back into a mostly flat language. Swiss-style work shares the same respect for clarity and grid logic, while minimalism pushes reduction even further.",
        "bullets": []
      }
    ],
    "theme": {
      "background": "#f7f7fb",
      "surface": "#ffffff",
      "surfaceAlt": "#edf2ff",
      "text": "#0f172a",
      "muted": "#475569",
      "accent": "#2563eb",
      "accentSoft": "rgba(37, 99, 235, 0.12)",
      "border": "rgba(15, 23, 42, 0.08)",
      "shadow": "0 14px 30px rgba(15, 23, 42, 0.08)",
      "radius": "20px",
      "fontFamily": "Inter, ui-sans-serif, system-ui, sans-serif",
      "heroPattern": "linear-gradient(120deg, rgba(37,99,235,0.1), rgba(15,23,42,0.02))",
      "caseStyle": "uppercase",
      "cardStyle": "flat"
    }
  },
  {
    "slug": "material-design",
    "name": "Material Design",
    "tagline": "A systemized visual language based on elevation, motion, and consistent components.",
    "era": "2014 onward",
    "categories": [
      "Design systems",
      "Platform UI",
      "Motion and elevation"
    ],
    "summary": "Material Design formalizes interface behavior through surfaces, elevation, motion, and reusable components, creating a scalable system rather than a one-off visual theme.",
    "relatedSlugs": [
      "flat-design",
      "neumorphism",
      "enterprise-ui"
    ],
    "keywords": [
      "elevation",
      "motion",
      "surfaces",
      "component system"
    ],
    "featuredProducts": [
      "Google apps",
      "Android system patterns",
      "Systemized product suites"
    ],
    "sections": [
      {
        "id": "definition",
        "title": "Definition",
        "content": "Material Design treats the interface like a hierarchy of digital surfaces. Layers, motion, and component rules work together to signal structure, priority, and state changes in a consistent way.",
        "bullets": []
      },
      {
        "id": "origin",
        "title": "Origin and background",
        "content": "Google introduced Material Design to unify web, Android, and large product ecosystems. The goal was not only a recognizable style, but also a durable operating system for teams building many related interfaces.",
        "bullets": []
      },
      {
        "id": "traits",
        "title": "Core traits",
        "content": "Key traits include explicit elevation, responsive motion, component tokens, and strong state management. It balances visual warmth with system discipline, making it a bridge between expressive brand work and engineering scale.",
        "bullets": [
          "Shadow hierarchy reflects interaction priority",
          "Transitions explain rather than merely decorate",
          "Reusable component primitives drive consistency"
        ]
      },
      {
        "id": "visual",
        "title": "Color, type, and component patterns",
        "content": "Material Design usually combines structured spacing, restrained corner radii, strong color semantics, and robust typography scales. Cards, app bars, chips, dialogs, and floating actions are common patterns.",
        "bullets": [
          "Semantic color roles rather than ad hoc palettes",
          "Type ramp with clear density options",
          "Motion as a first-class interaction cue"
        ]
      },
      {
        "id": "examples",
        "title": "Representative products",
        "content": "The style appears in Google Workspace, Android apps, and many organizations that adopt material-inspired component libraries for system consistency and cross-team speed.",
        "bullets": []
      },
      {
        "id": "fit",
        "title": "Where it works well",
        "content": "Material Design suits large apps, multi-team products, and experiences that need predictable accessibility and reusable implementation patterns. It is particularly effective when component governance matters.",
        "bullets": [
          "Large design systems",
          "Platform ecosystems",
          "Apps with many workflows and states"
        ]
      },
      {
        "id": "cautions",
        "title": "Risks and misuse",
        "content": "A shallow copy of Material can feel generic or heavy. Teams sometimes inherit the component shapes without the motion, semantics, or hierarchy discipline that make the system effective.",
        "bullets": [
          "Too many layers without purpose",
          "Brand dilution through copy-paste adoption",
          "Complexity when every component option is exposed"
        ]
      },
      {
        "id": "related",
        "title": "Related styles",
        "content": "Flat Design shares the preference for clean geometry, but Material restores a more explicit model of depth. Enterprise UI often borrows Material components while changing density and business semantics.",
        "bullets": []
      }
    ],
    "theme": {
      "background": "#eef3ff",
      "surface": "#ffffff",
      "surfaceAlt": "#dbe8ff",
      "text": "#10213b",
      "muted": "#4f6483",
      "accent": "#3b82f6",
      "accentSoft": "rgba(59,130,246,0.14)",
      "border": "rgba(59,130,246,0.16)",
      "shadow": "0 16px 40px rgba(32, 74, 165, 0.15)",
      "radius": "24px",
      "fontFamily": "Roboto, Inter, ui-sans-serif, system-ui, sans-serif",
      "heroPattern": "radial-gradient(circle at top right, rgba(59,130,246,0.22), transparent 55%)",
      "caseStyle": "none",
      "cardStyle": "raised"
    }
  },
  {
    "slug": "neumorphism",
    "name": "Neumorphism",
    "tagline": "Soft, ambient depth carved from one continuous surface.",
    "era": "2019–2021 trend peak",
    "categories": [
      "Soft depth",
      "Experimental trend",
      "Surface illusion"
    ],
    "summary": "Neumorphism uses subtle dual shadows and low-contrast surfaces so components appear gently extruded from the background itself.",
    "relatedSlugs": [
      "skeuomorphism",
      "glassmorphism",
      "minimalism"
    ],
    "keywords": [
      "soft shadow",
      "low contrast",
      "extrusion",
      "ambient lighting"
    ],
    "featuredProducts": [
      "Concept dashboards",
      "Audio controls",
      "Dribbble-era experiments"
    ],
    "sections": [
      {
        "id": "definition",
        "title": "Definition",
        "content": "Neumorphism simulates shape through soft highlights and shadows on nearly identical surface colors. Controls look pressed in or raised out of a single matte plane rather than sitting on top of it.",
        "bullets": []
      },
      {
        "id": "origin",
        "title": "Origin and background",
        "content": "It emerged as a visual trend after years of flat systems, offering a gentler and more atmospheric answer to the question of how to reintroduce depth without returning to heavy realism.",
        "bullets": []
      },
      {
        "id": "traits",
        "title": "Core traits",
        "content": "The style depends on subtle lighting, rounded corners, and minimal palette contrast. Its appeal comes from calmness and tactility rather than aggressive emphasis or dense information handling.",
        "bullets": [
          "Same-color background and component surfaces",
          "Inset and outset shadow pairs",
          "Rounded geometry almost everywhere"
        ]
      },
      {
        "id": "visual",
        "title": "Color, type, and component patterns",
        "content": "The palette is usually monochrome or softly tinted. Typography remains understated. Common components include pill buttons, toggles, knobs, cards, and dashboard widgets with plush depth cues.",
        "bullets": [
          "Dusty pastels or grayscale planes",
          "Subtle borders, if any",
          "Tiny highlights that imply a light source"
        ]
      },
      {
        "id": "examples",
        "title": "Representative products",
        "content": "Neumorphism is seen more often in showcases, music controls, and concept interfaces than in complex production systems, because its strengths are atmospheric rather than structural.",
        "bullets": []
      },
      {
        "id": "fit",
        "title": "Where it works well",
        "content": "The style works best for small collections of controls, lifestyle products, and brand moments that want a soft, premium calm. It can also create memorable demo experiences for feature launches.",
        "bullets": [
          "Utility panels with a few key actions",
          "Wellness or audio products",
          "Showcase pieces with controlled complexity"
        ]
      },
      {
        "id": "cautions",
        "title": "Risks and misuse",
        "content": "Its biggest weakness is accessibility: low contrast and weak affordance can make interaction hard to parse. It also struggles under dense tables, long text, and varied semantic states.",
        "bullets": [
          "Poor contrast on disabled vs active controls",
          "Ambiguous click targets",
          "Visual sameness in large workflows"
        ]
      },
      {
        "id": "related",
        "title": "Related styles",
        "content": "Neumorphism inherits the love of tactile illusion from skeuomorphism, but with a far more abstract and monochrome treatment. Glassmorphism shares the trend-era desire for atmosphere, but uses transparency instead of soft carving.",
        "bullets": []
      }
    ],
    "theme": {
      "background": "#e7edf7",
      "surface": "#edf2fb",
      "surfaceAlt": "#d7dfec",
      "text": "#203146",
      "muted": "#67768a",
      "accent": "#6b7cff",
      "accentSoft": "rgba(107,124,255,0.12)",
      "border": "rgba(255,255,255,0.6)",
      "shadow": "-16px -16px 32px rgba(255,255,255,0.75), 16px 16px 32px rgba(172, 184, 208, 0.55)",
      "radius": "32px",
      "fontFamily": "Inter, ui-sans-serif, system-ui, sans-serif",
      "heroPattern": "linear-gradient(145deg, rgba(255,255,255,0.7), rgba(162,177,204,0.28))",
      "caseStyle": "none",
      "cardStyle": "soft"
    }
  },
  {
    "slug": "glassmorphism",
    "name": "Glassmorphism",
    "tagline": "Translucent panes, blur, and luminous layering that suggest glass in motion.",
    "era": "2020 onward",
    "categories": [
      "Transparency",
      "Ambient UI",
      "Trend-influenced layering"
    ],
    "summary": "Glassmorphism uses translucency, backdrop blur, edge highlights, and vibrant background color to create frosted, layered interface planes.",
    "relatedSlugs": [
      "neumorphism",
      "cyberpunk-futuristic-ui",
      "material-design"
    ],
    "keywords": [
      "transparency",
      "backdrop blur",
      "frosted glass",
      "luminous gradients"
    ],
    "featuredProducts": [
      "Marketing hero sections",
      "Media dashboards",
      "OS concept surfaces"
    ],
    "sections": [
      {
        "id": "definition",
        "title": "Definition",
        "content": "Glassmorphism builds interfaces from semi-transparent panels that float over colorful backgrounds. Blur and edge shine create separation while letting the environment show through.",
        "bullets": []
      },
      {
        "id": "origin",
        "title": "Origin and background",
        "content": "The style grew alongside modern GPU-capable interfaces and operating systems that made blur and layered translucency perform well enough for broader use. It also became a shorthand for 'polished modern UI' in showcase work.",
        "bullets": []
      },
      {
        "id": "traits",
        "title": "Core traits",
        "content": "The signature elements are frosted panels, thin bright borders, colorful gradients underneath, and careful layering. It usually feels light, premium, and somewhat futuristic.",
        "bullets": [
          "Backdrop blur behind panels",
          "Glow or halo around key actions",
          "Visible layering with strong depth ordering"
        ]
      },
      {
        "id": "visual",
        "title": "Color, type, and component patterns",
        "content": "Color systems often lean on violets, cyans, pinks, and cool neutrals, though muted palettes can work too. Typography should stay clear because the surface treatment already adds visual richness.",
        "bullets": [
          "Thin white edge highlights",
          "Large rounded cards",
          "Floating status chips and translucent nav bars"
        ]
      },
      {
        "id": "examples",
        "title": "Representative products",
        "content": "The style is common in creative landing pages, dashboard concepts, fintech hero experiences, and ambient control surfaces where brand atmosphere matters as much as utility.",
        "bullets": []
      },
      {
        "id": "fit",
        "title": "Where it works well",
        "content": "Glassmorphism works for hero sections, overlays, and medium-density applications that want a premium or forward-looking tone. It can also support multi-layer storytelling in marketing experiences.",
        "bullets": [
          "Showcase landing pages",
          "Selective overlays and dialogs",
          "Brand moments that want atmosphere"
        ]
      },
      {
        "id": "cautions",
        "title": "Risks and misuse",
        "content": "Blur alone does not produce hierarchy. Without disciplined contrast and spacing, content becomes hard to read. The effect also loses impact when every surface is translucent.",
        "bullets": [
          "Accessibility problems on mixed backgrounds",
          "Too many layers reduce clarity",
          "Performance considerations on weaker devices"
        ]
      },
      {
        "id": "related",
        "title": "Related styles",
        "content": "Glassmorphism shares the atmospheric impulse of futurist and cyberpunk interfaces, but it is cleaner and more commercially adaptable. Material Design uses layering too, though usually with more opaque surfaces and clearer semantics.",
        "bullets": []
      }
    ],
    "theme": {
      "background": "#0f172a",
      "surface": "rgba(255,255,255,0.16)",
      "surfaceAlt": "rgba(255,255,255,0.08)",
      "text": "#e2f0ff",
      "muted": "#b7c6da",
      "accent": "#7c9cff",
      "accentSoft": "rgba(124,156,255,0.18)",
      "border": "rgba(255,255,255,0.24)",
      "shadow": "0 24px 60px rgba(15, 23, 42, 0.38)",
      "radius": "30px",
      "fontFamily": "Inter, ui-sans-serif, system-ui, sans-serif",
      "heroPattern": "radial-gradient(circle at 20% 20%, rgba(56,189,248,0.35), transparent 35%), radial-gradient(circle at 80% 0%, rgba(168,85,247,0.35), transparent 32%), radial-gradient(circle at 50% 100%, rgba(244,114,182,0.22), transparent 38%)",
      "caseStyle": "none",
      "cardStyle": "glass"
    }
  },
  {
    "slug": "brutalism",
    "name": "Brutalism",
    "tagline": "Deliberately raw, loud, and anti-polished digital construction.",
    "era": "2015 onward niche revival",
    "categories": [
      "Counter-design",
      "Expressive web",
      "Editorial rebellion"
    ],
    "summary": "Digital brutalism rejects polite polish in favor of heavy typography, abrupt contrasts, exposed structure, and intentional friction.",
    "relatedSlugs": [
      "retro-pixel-ui",
      "swiss-international-style",
      "minimalism"
    ],
    "keywords": [
      "raw",
      "anti-polish",
      "high contrast",
      "editorial energy"
    ],
    "featuredProducts": [
      "Experimental portfolios",
      "Music and fashion sites",
      "Cultural microsites"
    ],
    "sections": [
      {
        "id": "definition",
        "title": "Definition",
        "content": "Brutalist interfaces foreground raw structure instead of smoothing it away. They often feel confrontational or aggressively direct, with oversized type, blocky rules, and visible layout seams.",
        "bullets": []
      },
      {
        "id": "origin",
        "title": "Origin and background",
        "content": "The style emerged as a reaction to homogeneous startup polish. Designers used it to signal independence, subculture, editorial attitude, or intellectual critique of templated UI norms.",
        "bullets": []
      },
      {
        "id": "traits",
        "title": "Core traits",
        "content": "Expect harsh contrast, uneven rhythm, giant labels, visible borders, and anti-slick interaction patterns. It can be intentionally awkward, but that awkwardness is usually controlled rather than accidental.",
        "bullets": [
          "Heavy black lines and exposed grids",
          "Unexpected scale shifts",
          "Blunt labels and reduced decorative niceness"
        ]
      },
      {
        "id": "visual",
        "title": "Color, type, and component patterns",
        "content": "Brutalist palettes often use black, white, acid accents, and urgent reds or yellows. Typography may be grotesque, monospaced, or industrial. Buttons and cards often look like printed placards or harsh cutouts.",
        "bullets": [
          "Unrounded corners or only minimal rounding",
          "Stroke-heavy containers",
          "Visible state changes with hard edges rather than soft animation"
        ]
      },
      {
        "id": "examples",
        "title": "Representative products",
        "content": "It is popular in portfolios, event sites, underground labels, and editorial work that wants to communicate edge, candor, or refusal to blend into polished product ecosystems.",
        "bullets": []
      },
      {
        "id": "fit",
        "title": "Where it works well",
        "content": "Brutalism is effective when identity matters more than comfort. It works for cultural products, experimental campaigns, and experiences that want to feel urgent, opinionated, or anti-corporate.",
        "bullets": [
          "Cultural publishing",
          "Portfolio identities",
          "Campaigns with provocative positioning"
        ]
      },
      {
        "id": "cautions",
        "title": "Risks and misuse",
        "content": "The main danger is confusing intentional tension with poor craft. If hierarchy, accessibility, and responsiveness are ignored, the result stops feeling bold and starts feeling broken.",
        "bullets": [
          "Readability can collapse quickly",
          "Friction may hurt conversion if used blindly",
          "Hard to scale into calm enterprise flows"
        ]
      },
      {
        "id": "related",
        "title": "Related styles",
        "content": "Swiss-style design also loves strong typography and grids, but with much more restraint and order. Retro pixel UI can share the same raw honesty, though with a nostalgic rather than confrontational tone.",
        "bullets": []
      }
    ],
    "theme": {
      "background": "#f6f400",
      "surface": "#fffef8",
      "surfaceAlt": "#0f0f11",
      "text": "#0e0e10",
      "muted": "#3d3d40",
      "accent": "#ff3d00",
      "accentSoft": "rgba(255,61,0,0.14)",
      "border": "#0e0e10",
      "shadow": "10px 10px 0 #0e0e10",
      "radius": "6px",
      "fontFamily": "\"Arial Black\", Inter, ui-sans-serif, sans-serif",
      "heroPattern": "repeating-linear-gradient(90deg, rgba(14,14,16,0.08) 0 12px, transparent 12px 24px)",
      "caseStyle": "uppercase",
      "cardStyle": "outlined"
    }
  },
  {
    "slug": "minimalism",
    "name": "Minimalism",
    "tagline": "Only what is necessary, with calm whitespace and disciplined hierarchy.",
    "era": "Persistent across modern digital design",
    "categories": [
      "Reduction",
      "Calm interfaces",
      "Luxury restraint"
    ],
    "summary": "Minimalist interfaces remove excess visual language so content, hierarchy, and spacing carry the experience.",
    "relatedSlugs": [
      "flat-design",
      "swiss-international-style",
      "bento-ui"
    ],
    "keywords": [
      "restraint",
      "whitespace",
      "quiet hierarchy",
      "reduction"
    ],
    "featuredProducts": [
      "Premium portfolios",
      "Productivity tools",
      "Luxury ecommerce"
    ],
    "sections": [
      {
        "id": "definition",
        "title": "Definition",
        "content": "Minimalism aims to reduce an interface to its essential structure. It is not the absence of design, but the removal of anything that does not help comprehension, flow, or tone.",
        "bullets": []
      },
      {
        "id": "origin",
        "title": "Origin and background",
        "content": "The approach draws from broader modernist and editorial traditions, then adapts them to software by prioritizing clarity, breathing room, and carefully rationed emphasis.",
        "bullets": []
      },
      {
        "id": "traits",
        "title": "Core traits",
        "content": "Minimalist interfaces use generous spacing, tight type systems, restrained palettes, and a small number of component styles. Emphasis comes from composition rather than decoration.",
        "bullets": [
          "Whitespace as a structural tool",
          "Very limited accent usage",
          "Small number of recurring patterns"
        ]
      },
      {
        "id": "visual",
        "title": "Color, type, and component patterns",
        "content": "Typography is usually crisp and neutral, with one high-quality font family or a strong pair. Components often use subtle borders, faint backgrounds, or almost invisible containers.",
        "bullets": [
          "Monochrome-first palette",
          "Sparse icon use",
          "Quiet hover and focus states"
        ]
      },
      {
        "id": "examples",
        "title": "Representative products",
        "content": "Minimalism appears in note-taking apps, elegant SaaS marketing pages, editorial tools, and luxury product experiences where calmness is part of the brand promise.",
        "bullets": []
      },
      {
        "id": "fit",
        "title": "Where it works well",
        "content": "It works best when the core workflow is already understandable and when the brand benefits from composure, focus, or premium understatement.",
        "bullets": [
          "Writing and productivity tools",
          "Premium brand sites",
          "Content-first reading experiences"
        ]
      },
      {
        "id": "cautions",
        "title": "Risks and misuse",
        "content": "Minimalism becomes harmful when essential cues are removed. A sparse interface that hides status, actions, or scope can feel elegant in screenshots but frustrating in real work.",
        "bullets": [
          "Weak discoverability",
          "Too little visual segmentation",
          "Accessibility issues from low emphasis"
        ]
      },
      {
        "id": "related",
        "title": "Related styles",
        "content": "Flat design often overlaps with minimalism, though flat systems can be more colorful and utilitarian. Swiss-style design is similarly disciplined, but usually more explicitly grid-driven and typographic.",
        "bullets": []
      }
    ],
    "theme": {
      "background": "#f5f5f2",
      "surface": "#fffffc",
      "surfaceAlt": "#ecece7",
      "text": "#171717",
      "muted": "#5f5f5a",
      "accent": "#111827",
      "accentSoft": "rgba(17,24,39,0.08)",
      "border": "rgba(23,23,23,0.08)",
      "shadow": "0 14px 30px rgba(17,24,39,0.06)",
      "radius": "22px",
      "fontFamily": "\"Helvetica Neue\", Inter, ui-sans-serif, sans-serif",
      "heroPattern": "linear-gradient(180deg, rgba(17,24,39,0.04), transparent)",
      "caseStyle": "none",
      "cardStyle": "bare"
    }
  },
  {
    "slug": "bento-ui",
    "name": "Bento UI",
    "tagline": "Modular, card-driven composition inspired by bento-box segmentation.",
    "era": "2022 onward",
    "categories": [
      "Card composition",
      "Marketing to product bridge",
      "Modular storytelling"
    ],
    "summary": "Bento UI arranges information into tightly curated modules that can mix marketing, product previews, metrics, and navigation in one cohesive grid.",
    "relatedSlugs": [
      "minimalism",
      "glassmorphism",
      "enterprise-ui"
    ],
    "keywords": [
      "modular",
      "cards",
      "grid storytelling",
      "product showcase"
    ],
    "featuredProducts": [
      "AI landing pages",
      "Startup homepages",
      "Launch sites"
    ],
    "sections": [
      {
        "id": "definition",
        "title": "Definition",
        "content": "Bento UI organizes content into a collection of coordinated tiles or cards, each with a distinct job. It blends layout discipline with visual variety, making it ideal for feature overviews and narrative scanning.",
        "bullets": []
      },
      {
        "id": "origin",
        "title": "Origin and background",
        "content": "The pattern became popular as modern product sites needed to explain many capabilities quickly. Instead of a single linear scroll, teams used modular cards to package benefits, proof points, and screenshots together.",
        "bullets": []
      },
      {
        "id": "traits",
        "title": "Core traits",
        "content": "The style relies on asymmetric yet balanced grids, soft cards, concise messaging, and embedded previews. It often sits between marketing and application design, borrowing from both.",
        "bullets": [
          "Multiple card sizes within one system",
          "Mixed content types in neighboring modules",
          "High scanability without rigid sameness"
        ]
      },
      {
        "id": "visual",
        "title": "Color, type, and component patterns",
        "content": "Bento interfaces often use soft surfaces, fine borders, tasteful gradients, and polished iconography. Typography stays clean so the grid can carry the visual complexity.",
        "bullets": [
          "Rounded modules with internal spacing",
          "Feature highlights and metrics side by side",
          "Visual rhythm created by alternating tile scale"
        ]
      },
      {
        "id": "examples",
        "title": "Representative products",
        "content": "Many AI and SaaS websites use bento layouts to show product capabilities, before-and-after states, and integrations in a highly scannable way without turning everything into a long bullet list.",
        "bullets": []
      },
      {
        "id": "fit",
        "title": "Where it works well",
        "content": "Bento UI is strong for product storytelling, launch pages, and overview dashboards where many concepts need to coexist while still feeling curated and premium.",
        "bullets": [
          "Feature marketing",
          "Overview pages for complex products",
          "Hybrid docs-marketing surfaces"
        ]
      },
      {
        "id": "cautions",
        "title": "Risks and misuse",
        "content": "If every card tries to be special, the layout loses focus. Bento systems also need a strong spacing logic; otherwise the page feels like a pile of unrelated widgets.",
        "bullets": [
          "Card overpopulation",
          "Uneven visual weight",
          "Weak prioritization between modules"
        ]
      },
      {
        "id": "related",
        "title": "Related styles",
        "content": "Minimalist systems often provide the calm foundation beneath Bento UI. Enterprise dashboards also use modular cards, though usually with more density and less marketing theatricality.",
        "bullets": []
      }
    ],
    "theme": {
      "background": "#f3f7ff",
      "surface": "#ffffff",
      "surfaceAlt": "#eef4ff",
      "text": "#122033",
      "muted": "#57718d",
      "accent": "#4f46e5",
      "accentSoft": "rgba(79,70,229,0.12)",
      "border": "rgba(18,32,51,0.08)",
      "shadow": "0 20px 44px rgba(76, 92, 167, 0.12)",
      "radius": "30px",
      "fontFamily": "Inter, ui-sans-serif, system-ui, sans-serif",
      "heroPattern": "radial-gradient(circle at 10% 20%, rgba(79,70,229,0.14), transparent 28%), radial-gradient(circle at 90% 10%, rgba(59,130,246,0.12), transparent 24%)",
      "caseStyle": "none",
      "cardStyle": "modular"
    }
  },
  {
    "slug": "cyberpunk-futuristic-ui",
    "name": "Cyberpunk / Futuristic UI",
    "tagline": "High-contrast neon systems that feel speculative, technical, and cinematic.",
    "era": "Recurring sci-fi influence, strong 2018+ revival",
    "categories": [
      "Speculative UI",
      "Entertainment aesthetics",
      "High-drama interfaces"
    ],
    "summary": "Cyberpunk and futuristic UI styles use glowing accents, dark space, data overlays, and techno-graphic details to imply advanced systems and high-stakes control.",
    "relatedSlugs": [
      "glassmorphism",
      "retro-pixel-ui",
      "brutalism"
    ],
    "keywords": [
      "neon",
      "dark mode",
      "scanlines",
      "HUD",
      "futuristic"
    ],
    "featuredProducts": [
      "Game menus",
      "Entertainment dashboards",
      "Concept control rooms"
    ],
    "sections": [
      {
        "id": "definition",
        "title": "Definition",
        "content": "This family of styles builds interfaces that look like they belong in speculative fiction: glowing HUDs, layered telemetry, angular frames, and a strong sense of engineered atmosphere.",
        "bullets": []
      },
      {
        "id": "origin",
        "title": "Origin and background",
        "content": "The look comes from film, games, and hardware UI fantasies rather than mainstream productivity software. In product work it is usually used selectively, often to communicate innovation or immersion.",
        "bullets": []
      },
      {
        "id": "traits",
        "title": "Core traits",
        "content": "Common traits include dark canvases, neon signal colors, overlaid grids, segmented modules, and techno-typographic labels. Motion often suggests scanning, pulse, or targeting behavior.",
        "bullets": [
          "Glow-based emphasis",
          "HUD frames and segmented panels",
          "Dense micro-labeling for flavor"
        ]
      },
      {
        "id": "visual",
        "title": "Color, type, and component patterns",
        "content": "Palettes usually combine black or deep blue with electric cyan, magenta, lime, or amber. Typography may use mono or squared geometric forms. Components often look like panels cut from a control console.",
        "bullets": [
          "Neon edge lighting",
          "Fine grid backdrops",
          "Meters, radar cards, and telemetry labels"
        ]
      },
      {
        "id": "examples",
        "title": "Representative products",
        "content": "The style is common in game dashboards, immersive campaigns, hardware launch demos, and occasional AI or robotics prototypes that want a cinematic future tone.",
        "bullets": []
      },
      {
        "id": "fit",
        "title": "Where it works well",
        "content": "It works best where theater is part of the value proposition: demos, immersive products, gaming, or innovation showcases. It can create a memorable identity very quickly.",
        "bullets": [
          "Entertainment interfaces",
          "Robotics and sci-fi demos",
          "Event installations or keynote visuals"
        ]
      },
      {
        "id": "cautions",
        "title": "Risks and misuse",
        "content": "The style can become noisy and inaccessible if every surface glows. It is also easy to confuse decorative telemetry with useful information, creating impressive screenshots that fail real workflows.",
        "bullets": [
          "Overloaded visual channels",
          "Readability loss under bright accents",
          "Brand gimmickry without functional support"
        ]
      },
      {
        "id": "related",
        "title": "Related styles",
        "content": "Glassmorphism sometimes overlaps when it uses luminous blur, but cyberpunk UI is more graphic and theatrical. Retro pixel interfaces share the game lineage, though with nostalgic rather than futuristic cues.",
        "bullets": []
      }
    ],
    "theme": {
      "background": "#070b14",
      "surface": "#0d1630",
      "surfaceAlt": "#101d3f",
      "text": "#defeff",
      "muted": "#84a1be",
      "accent": "#19f5ff",
      "accentSoft": "rgba(25,245,255,0.16)",
      "border": "rgba(25,245,255,0.24)",
      "shadow": "0 0 0 1px rgba(25,245,255,0.2), 0 24px 60px rgba(1, 14, 33, 0.5)",
      "radius": "18px",
      "fontFamily": "\"IBM Plex Mono\", \"SFMono-Regular\", monospace",
      "heroPattern": "linear-gradient(180deg, rgba(25,245,255,0.08), rgba(0,0,0,0)), repeating-linear-gradient(90deg, rgba(25,245,255,0.06) 0 1px, transparent 1px 36px)",
      "caseStyle": "uppercase",
      "cardStyle": "signal"
    }
  },
  {
    "slug": "swiss-international-style",
    "name": "Swiss / International Style",
    "tagline": "Grid discipline, typographic order, and objective clarity as the primary aesthetic.",
    "era": "Mid-century roots, enduring digital influence",
    "categories": [
      "Typography",
      "Grid systems",
      "Editorial order"
    ],
    "summary": "Swiss style emphasizes grids, asymmetric balance, typographic hierarchy, and formal clarity, making it one of the deepest roots of modern interface design.",
    "relatedSlugs": [
      "flat-design",
      "minimalism",
      "enterprise-ui"
    ],
    "keywords": [
      "grid",
      "typography",
      "clarity",
      "asymmetry",
      "order"
    ],
    "featuredProducts": [
      "Editorial systems",
      "Portfolio sites",
      "Design-conscious docs"
    ],
    "sections": [
      {
        "id": "definition",
        "title": "Definition",
        "content": "Swiss style treats layout as a system of disciplined relationships. Typography, grid alignment, spacing, and asymmetry produce clarity without needing decorative flourish.",
        "bullets": []
      },
      {
        "id": "origin",
        "title": "Origin and background",
        "content": "Its roots are in print design, where posters, editorial spreads, and signage prioritized universal legibility and rational composition. Digital product design inherited much of its spatial logic.",
        "bullets": []
      },
      {
        "id": "traits",
        "title": "Core traits",
        "content": "The style prizes alignment, modular rhythm, restrained color, and bold but orderly type. It often feels highly edited rather than highly decorated.",
        "bullets": [
          "Strong underlying grid",
          "Asymmetric but balanced composition",
          "Typography as the primary graphic system"
        ]
      },
      {
        "id": "visual",
        "title": "Color, type, and component patterns",
        "content": "Sans-serif typefaces, often neo-grotesque, dominate. Color is used sparingly, usually as a strategic accent. Components are plain, but the surrounding layout structure gives them authority.",
        "bullets": [
          "Black, white, and one accent hue",
          "Visible baseline and spacing discipline",
          "Numbering, labels, and references as navigational aids"
        ]
      },
      {
        "id": "examples",
        "title": "Representative products",
        "content": "Swiss principles show up in design-led documentation sites, cultural institution pages, editorial products, and software that wants to feel precise, serious, and intentional.",
        "bullets": []
      },
      {
        "id": "fit",
        "title": "Where it works well",
        "content": "It is especially strong for text-heavy learning surfaces, editorial products, and tools where hierarchy and scan order matter more than emotional ornament.",
        "bullets": [
          "Knowledge products",
          "Editorial interfaces",
          "System pages with lots of structure"
        ]
      },
      {
        "id": "cautions",
        "title": "Risks and misuse",
        "content": "Poorly executed 'Swiss' work can become cold, rigid, or self-conscious. If every screen is treated like a poster, everyday product tasks may lose comfort and efficiency.",
        "bullets": [
          "Overly austere tone",
          "Rigid composition that resists content change",
          "Design purity that ignores real interaction needs"
        ]
      },
      {
        "id": "related",
        "title": "Related styles",
        "content": "Minimalism shares the reductionist impulse, but Swiss style is more overtly typographic and grid-driven. Flat design borrows many of its simplification instincts without always preserving the same formal rigor.",
        "bullets": []
      }
    ],
    "theme": {
      "background": "#f5f5f1",
      "surface": "#fffdfa",
      "surfaceAlt": "#f0efe7",
      "text": "#0c0c0d",
      "muted": "#5b5b60",
      "accent": "#d62828",
      "accentSoft": "rgba(214,40,40,0.12)",
      "border": "rgba(12,12,13,0.12)",
      "shadow": "0 16px 32px rgba(12,12,13,0.06)",
      "radius": "10px",
      "fontFamily": "Inter, Helvetica, Arial, sans-serif",
      "heroPattern": "linear-gradient(90deg, rgba(12,12,13,0.08) 0 1px, transparent 1px 120px)",
      "caseStyle": "uppercase",
      "cardStyle": "grid"
    }
  },
  {
    "slug": "enterprise-ui",
    "name": "Dashboard / Data-dense Enterprise UI",
    "tagline": "High-information interfaces optimized for throughput, auditability, and operational control.",
    "era": "Persistent B2B pattern",
    "categories": [
      "Operational systems",
      "B2B workflows",
      "Data density"
    ],
    "summary": "Enterprise UI is a practical style shaped by real work: dense tables, filters, states, permissions, and dashboards that must remain understandable under load.",
    "relatedSlugs": [
      "material-design",
      "bento-ui",
      "swiss-international-style"
    ],
    "keywords": [
      "density",
      "tables",
      "filters",
      "operations",
      "auditability"
    ],
    "featuredProducts": [
      "Admin consoles",
      "Finance tools",
      "Support and analytics systems"
    ],
    "sections": [
      {
        "id": "definition",
        "title": "Definition",
        "content": "Enterprise UI is not just a visual trend but a style family shaped by operational needs. It emphasizes clarity under complexity, repeatable controls, and trustworthy state communication.",
        "bullets": []
      },
      {
        "id": "origin",
        "title": "Origin and background",
        "content": "It grew from internal tools and B2B systems where success depends on speed, precision, and low error rates rather than novelty. Modern enterprise work blends this functional heritage with increasingly refined design systems.",
        "bullets": []
      },
      {
        "id": "traits",
        "title": "Core traits",
        "content": "Expect strong information architecture, persistent navigation, tables, filters, bulk actions, status chips, and well-defined empty/loading/error states. Density is often intentional, not accidental.",
        "bullets": [
          "Structured panels and side navigation",
          "Predictable forms and data tables",
          "Heavy emphasis on state visibility"
        ]
      },
      {
        "id": "visual",
        "title": "Color, type, and component patterns",
        "content": "Visual systems tend to be neutral with semantic accents for warnings, success, and attention. Typography is compact and pragmatic. Components emphasize consistency and auditability over novelty.",
        "bullets": [
          "Compact spacing scales",
          "Semantic color states",
          "Sortable headers, filters, tabs, and drawers"
        ]
      },
      {
        "id": "examples",
        "title": "Representative products",
        "content": "You see the style in CRM platforms, analytics products, billing back offices, ticketing tools, and security dashboards—places where users live all day and need reliable throughput.",
        "bullets": []
      },
      {
        "id": "fit",
        "title": "Where it works well",
        "content": "It works when complex workflows, permissioned actions, and audit trails matter. The style is especially strong when users need confidence, repeatability, and quick scanning over many records.",
        "bullets": [
          "Internal tools",
          "Operations software",
          "Admin-heavy multi-role products"
        ]
      },
      {
        "id": "cautions",
        "title": "Risks and misuse",
        "content": "Enterprise UI can become visually oppressive if density is not balanced with hierarchy and relief. Teams also risk overfitting to tables and creating systems that feel powerful but intimidating.",
        "bullets": [
          "Cognitive overload from too many controls",
          "Bloated forms and sidebars",
          "Weak prioritization in multi-pane layouts"
        ]
      },
      {
        "id": "related",
        "title": "Related styles",
        "content": "Material Design often informs the component vocabulary, while Swiss style informs layout discipline. Bento UI can help when enterprise products need more curated overview surfaces at the top level.",
        "bullets": []
      }
    ],
    "theme": {
      "background": "#eef2f8",
      "surface": "#ffffff",
      "surfaceAlt": "#e5ebf4",
      "text": "#122132",
      "muted": "#607186",
      "accent": "#0f62fe",
      "accentSoft": "rgba(15,98,254,0.12)",
      "border": "rgba(18,33,50,0.09)",
      "shadow": "0 16px 34px rgba(15, 33, 60, 0.08)",
      "radius": "18px",
      "fontFamily": "Inter, ui-sans-serif, system-ui, sans-serif",
      "heroPattern": "linear-gradient(180deg, rgba(15,98,254,0.08), transparent 45%)",
      "caseStyle": "none",
      "cardStyle": "dense"
    }
  },
  {
    "slug": "retro-pixel-ui",
    "name": "Retro / Pixel UI",
    "tagline": "Blocky nostalgia built from pixel grids, limited palettes, and playful constraints.",
    "era": "Enduring niche style with strong indie revival",
    "categories": [
      "Nostalgia",
      "Game-inspired UI",
      "Constraint aesthetics"
    ],
    "summary": "Retro pixel UI turns hardware-era limitations into a deliberate language: chunky type, indexed color, sharp edges, and immediate playful readability.",
    "relatedSlugs": [
      "brutalism",
      "cyberpunk-futuristic-ui",
      "skeuomorphism"
    ],
    "keywords": [
      "pixel grid",
      "8-bit",
      "sprite logic",
      "nostalgia"
    ],
    "featuredProducts": [
      "Indie game menus",
      "Playful microsites",
      "Pixel-themed utilities"
    ],
    "sections": [
      {
        "id": "definition",
        "title": "Definition",
        "content": "Retro pixel interfaces intentionally reference early game and computer displays through low-resolution forms, stepped corners, bitmap typography, and limited color palettes.",
        "bullets": []
      },
      {
        "id": "origin",
        "title": "Origin and background",
        "content": "The style comes from historic display and memory constraints, but modern designers use it to create charm, legibility, and a playful sense of authored limitation.",
        "bullets": []
      },
      {
        "id": "traits",
        "title": "Core traits",
        "content": "Sharp edges, visible grids, sprite-like iconography, and arcade logic are central. It often feels direct and game-like, even in non-game contexts.",
        "bullets": [
          "No anti-aliased softness in key elements",
          "High-contrast palette blocks",
          "Animation inspired by frame-by-frame sprites"
        ]
      },
      {
        "id": "visual",
        "title": "Color, type, and component patterns",
        "content": "Palettes often come from classic hardware references: greens, cyans, magentas, creams, and dark navy. Components may resemble HUD panels, cartridges, inventory windows, or dialog boxes.",
        "bullets": [
          "Monospaced or bitmap fonts",
          "1px/2px border logic",
          "Tile-based decorative backgrounds"
        ]
      },
      {
        "id": "examples",
        "title": "Representative products",
        "content": "Pixel UI is common in indie games, playful portfolios, fandom sites, and event pages that want nostalgia to be a meaningful part of the experience instead of a minor accent.",
        "bullets": []
      },
      {
        "id": "fit",
        "title": "Where it works well",
        "content": "It excels when the product benefits from playfulness, game lineage, or obvious constraint-based craft. It can also make small interactions feel memorable with relatively simple assets.",
        "bullets": [
          "Games and game-adjacent tools",
          "Playful educational products",
          "Brand moments built on nostalgia"
        ]
      },
      {
        "id": "cautions",
        "title": "Risks and misuse",
        "content": "The style can limit readability for long-form text and complex enterprise tasks. Nostalgia also becomes shallow if the interaction model does not support the visual promise.",
        "bullets": [
          "Difficult long-form reading",
          "Overuse of novelty typefaces",
          "Theme-first decisions that hurt modern usability"
        ]
      },
      {
        "id": "related",
        "title": "Related styles",
        "content": "Brutalism shares a love of visible construction, but retro pixel work is warmer and more playful. Cyberpunk UI can overlap when pixel work leans into arcade-futurist aesthetics.",
        "bullets": []
      }
    ],
    "theme": {
      "background": "#111827",
      "surface": "#1f2a44",
      "surfaceAlt": "#29375c",
      "text": "#fef3c7",
      "muted": "#cbd5e1",
      "accent": "#34d399",
      "accentSoft": "rgba(52,211,153,0.14)",
      "border": "#fef3c7",
      "shadow": "0 0 0 2px #fef3c7, 8px 8px 0 rgba(0,0,0,0.4)",
      "radius": "4px",
      "fontFamily": "\"Courier New\", \"IBM Plex Mono\", monospace",
      "heroPattern": "repeating-linear-gradient(0deg, rgba(254,243,199,0.05) 0 2px, transparent 2px 8px), repeating-linear-gradient(90deg, rgba(254,243,199,0.04) 0 2px, transparent 2px 8px)",
      "caseStyle": "uppercase",
      "cardStyle": "pixel"
    }
  },
  {
    "slug": "claymorphism",
    "name": "Claymorphism",
    "tagline": "Rounded, toy-like interfaces with soft color, depth, and cheerful tactility.",
    "era": "2021 onward niche trend",
    "categories": [
      "Playful softness",
      "Illustrative UI",
      "Trend language"
    ],
    "summary": "Claymorphism exaggerates rounded volume and cheerful color, creating interfaces that feel molded, friendly, and almost toy-like.",
    "relatedSlugs": [
      "neumorphism",
      "glassmorphism",
      "skeuomorphism"
    ],
    "keywords": [
      "toy-like",
      "rounded",
      "friendly depth",
      "soft gradients"
    ],
    "featuredProducts": [
      "Illustrated fintech promos",
      "Creative tools",
      "Playful onboarding surfaces"
    ],
    "sections": [
      {
        "id": "definition",
        "title": "Definition",
        "content": "Claymorphism uses bulbous forms, soft gradients, and chunky shadow to make interface elements feel molded from colored material. It is more playful and cartoonish than neumorphism.",
        "bullets": []
      },
      {
        "id": "origin",
        "title": "Origin and background",
        "content": "The trend emerged from illustration-heavy product design and motion graphics, where teams wanted interfaces to feel friendlier and more dimensional without literal realism.",
        "bullets": []
      },
      {
        "id": "traits",
        "title": "Core traits",
        "content": "Expect oversized rounding, puffy depth, and vivid but soft color. The mood is optimistic, tactile, and approachable rather than serious or system-heavy.",
        "bullets": [
          "Inflated cards and controls",
          "Soft gradient lighting",
          "Friendly proportions over rigid precision"
        ]
      },
      {
        "id": "visual",
        "title": "Color, type, and component patterns",
        "content": "Palettes often use peach, lavender, mint, sky blue, and cream. Typography stays simple so the forms can carry the character. Components frequently look like sculpted badges, tiles, or capsules.",
        "bullets": [
          "Large rounded corners",
          "Playful icon containers",
          "Soft shadow with obvious lift"
        ]
      },
      {
        "id": "examples",
        "title": "Representative products",
        "content": "Claymorphism is common in splash screens, feature tours, playful fintech experiences, and brand campaigns that want warmth without relying on literal skeuomorphic materials.",
        "bullets": []
      },
      {
        "id": "fit",
        "title": "Where it works well",
        "content": "It is strongest in selective brand-led surfaces, onboarding moments, and low-density experiences where personality matters. It can make even simple workflows feel inviting.",
        "bullets": [
          "Onboarding and empty states",
          "Children's or family-facing products",
          "Marketing-led feature storytelling"
        ]
      },
      {
        "id": "cautions",
        "title": "Risks and misuse",
        "content": "Claymorphism can feel childish if applied indiscriminately. It also consumes a lot of visual space, making it a poor fit for dense information or serious operational tasks.",
        "bullets": [
          "Too much softness weakens hierarchy",
          "Poor density for complex tools",
          "Brand mismatch in formal contexts"
        ]
      },
      {
        "id": "related",
        "title": "Related styles",
        "content": "Like neumorphism, it loves softness and depth, but claymorphism is brighter, friendlier, and more obviously illustrative. Skeuomorphism is more material-specific and realistic by comparison.",
        "bullets": []
      }
    ],
    "theme": {
      "background": "#fff2ea",
      "surface": "#ffffff",
      "surfaceAlt": "#ffe1d6",
      "text": "#3b2b3d",
      "muted": "#83688b",
      "accent": "#ff7a59",
      "accentSoft": "rgba(255,122,89,0.16)",
      "border": "rgba(255,255,255,0.7)",
      "shadow": "0 22px 48px rgba(255,122,89,0.18)",
      "radius": "34px",
      "fontFamily": "Inter, ui-sans-serif, system-ui, sans-serif",
      "heroPattern": "radial-gradient(circle at 15% 20%, rgba(255,122,89,0.2), transparent 24%), radial-gradient(circle at 85% 15%, rgba(129,140,248,0.18), transparent 22%)",
      "caseStyle": "none",
      "cardStyle": "plush"
    }
  },
  {
    "slug": "aurora-gradient-ui",
    "name": "Aurora Gradient UI",
    "tagline": "Luminous atmospheric color fields used as the main identity and hierarchy device.",
    "era": "2021 onward",
    "categories": [
      "Ambient color",
      "Brand-forward UI",
      "Modern web trends"
    ],
    "summary": "Aurora-style interfaces use layered gradients and soft glows as the primary visual signature, often paired with minimal structure and premium typography.",
    "relatedSlugs": [
      "glassmorphism",
      "bento-ui",
      "minimalism"
    ],
    "keywords": [
      "gradient",
      "glow",
      "ambient color",
      "premium"
    ],
    "featuredProducts": [
      "AI launch pages",
      "Creative tools",
      "Premium SaaS homepages"
    ],
    "sections": [
      {
        "id": "definition",
        "title": "Definition",
        "content": "Aurora Gradient UI centers the experience around blended color fields that feel atmospheric and alive. The gradients are not merely decorative backgrounds—they organize focus and establish tone.",
        "bullets": []
      },
      {
        "id": "origin",
        "title": "Origin and background",
        "content": "As product websites became more cinematic, designers leaned on dynamic gradients to create mood without increasing component complexity. The result is a style that can feel high-end with relatively simple structures.",
        "bullets": []
      },
      {
        "id": "traits",
        "title": "Core traits",
        "content": "The style uses soft glows, layered blends, and gentle motion or depth cues around a mostly modern, restrained interface shell. It is atmospheric rather than mechanical.",
        "bullets": [
          "Large gradient canvases",
          "Subtle glow around heroes and cards",
          "Minimal chrome so color remains the star"
        ]
      },
      {
        "id": "visual",
        "title": "Color, type, and component patterns",
        "content": "Palettes often blend violet, cyan, magenta, blue, and warm coral tones. Typography is usually confident and elegant. Cards and buttons tend to be neutral so the gradients can carry the emotional load.",
        "bullets": [
          "Gradient halos behind content",
          "Calm nav and card shapes",
          "Premium spacing and restrained iconography"
        ]
      },
      {
        "id": "examples",
        "title": "Representative products",
        "content": "Aurora-style work is common on startup homepages, AI launches, creator tools, and new-category products that want to look advanced but not intimidating.",
        "bullets": []
      },
      {
        "id": "fit",
        "title": "Where it works well",
        "content": "This style works when mood, brand freshness, and perceived innovation matter. It is particularly useful in hero-led flows and selective product storytelling modules.",
        "bullets": [
          "Launch pages",
          "Feature storytelling",
          "Brand refresh surfaces"
        ]
      },
      {
        "id": "cautions",
        "title": "Risks and misuse",
        "content": "Without strong layout discipline, aurora gradients become cosmetic fog. Teams must preserve contrast, not let glow replace hierarchy, and avoid making every section feel equally important.",
        "bullets": [
          "Low contrast over saturated backgrounds",
          "Mood without information structure",
          "Visual fatigue from constant glow"
        ]
      },
      {
        "id": "related",
        "title": "Related styles",
        "content": "Glassmorphism often layers well with aurora gradients, though glass introduces stronger surface treatment. Minimalism is a common structural partner because it keeps the atmospheric color from becoming chaotic.",
        "bullets": []
      }
    ],
    "theme": {
      "background": "#0b1020",
      "surface": "rgba(10, 16, 30, 0.88)",
      "surfaceAlt": "rgba(22, 30, 52, 0.95)",
      "text": "#eef6ff",
      "muted": "#a8bcda",
      "accent": "#b388ff",
      "accentSoft": "rgba(179,136,255,0.18)",
      "border": "rgba(255,255,255,0.1)",
      "shadow": "0 24px 64px rgba(12, 18, 38, 0.45)",
      "radius": "28px",
      "fontFamily": "Inter, ui-sans-serif, system-ui, sans-serif",
      "heroPattern": "radial-gradient(circle at 10% 10%, rgba(125,211,252,0.25), transparent 30%), radial-gradient(circle at 90% 0%, rgba(216,180,254,0.35), transparent 28%), radial-gradient(circle at 50% 100%, rgba(251,146,60,0.18), transparent 35%)",
      "caseStyle": "none",
      "cardStyle": "luminous"
    }
  },
  {
    "slug": "terminal-monospace-ui",
    "name": "Terminal / Monospace UI",
    "tagline": "Interfaces that borrow the credibility, precision, and speed of command-line culture.",
    "era": "Persistent developer and ops pattern",
    "categories": [
      "Developer tools",
      "Operational clarity",
      "Monospace aesthetics"
    ],
    "summary": "Terminal-inspired interfaces rely on monospace typography, command semantics, and restrained color to communicate precision, transparency, and technical confidence.",
    "relatedSlugs": [
      "enterprise-ui",
      "brutalism",
      "cyberpunk-futuristic-ui"
    ],
    "keywords": [
      "monospace",
      "command line",
      "precision",
      "developer tools"
    ],
    "featuredProducts": [
      "Developer dashboards",
      "Observability tools",
      "CLI-adjacent websites"
    ],
    "sections": [
      {
        "id": "definition",
        "title": "Definition",
        "content": "Terminal UI styling borrows directly from shells, logs, editors, and code surfaces. It favors textual precision, explicit commands, and structured output over decorative UI softness.",
        "bullets": []
      },
      {
        "id": "origin",
        "title": "Origin and background",
        "content": "The style grows out of real workflows in software development and operations, where text-first tools still carry strong cultural credibility and practical utility.",
        "bullets": []
      },
      {
        "id": "traits",
        "title": "Core traits",
        "content": "Expect dark or neutral backgrounds, monospaced type, labeled states, prompt-like affordances, and direct information presentation. It often emphasizes system honesty over visual flourish.",
        "bullets": [
          "Prompt and command metaphors",
          "Logs, snippets, and code blocks as first-class UI",
          "Low-friction utility over decorative polish"
        ]
      },
      {
        "id": "visual",
        "title": "Color, type, and component patterns",
        "content": "Green-on-black is iconic but not mandatory. Many modern products use graphite surfaces with subtle semantic accents. Components are boxy, crisp, and often look like organized terminal panes.",
        "bullets": [
          "Monospace as the brand voice",
          "State colors used sparingly and clearly",
          "Panels that resemble shells or editors"
        ]
      },
      {
        "id": "examples",
        "title": "Representative products",
        "content": "The style appears in observability products, infrastructure tools, documentation microsites, AI coding interfaces, and developer-first landing pages that want to feel transparent and credible.",
        "bullets": []
      },
      {
        "id": "fit",
        "title": "Where it works well",
        "content": "It fits products serving technical users or workflows where command concepts are genuinely useful. It can also anchor a brand in precision and tooling seriousness.",
        "bullets": [
          "Developer tools",
          "Ops dashboards",
          "Documentation and API products"
        ]
      },
      {
        "id": "cautions",
        "title": "Risks and misuse",
        "content": "The style can alienate non-technical users if it over-romanticizes terminal culture. It should clarify, not merely cosplay technicality.",
        "bullets": [
          "Artificial jargon-heavy tone",
          "Accessibility issues from small monospace text",
          "Reduced warmth for broad audiences"
        ]
      },
      {
        "id": "related",
        "title": "Related styles",
        "content": "Enterprise UI often overlaps functionally with terminal-inspired systems, while brutalism shares the taste for visible structure and blunt communication. Futuristic HUDs may borrow terminal syntax but push it into spectacle.",
        "bullets": []
      }
    ],
    "theme": {
      "background": "#08120b",
      "surface": "#0f1f13",
      "surfaceAlt": "#14281a",
      "text": "#d9ffe2",
      "muted": "#8db498",
      "accent": "#4ade80",
      "accentSoft": "rgba(74,222,128,0.16)",
      "border": "rgba(74,222,128,0.2)",
      "shadow": "0 22px 48px rgba(3, 20, 6, 0.4)",
      "radius": "14px",
      "fontFamily": "\"IBM Plex Mono\", \"SFMono-Regular\", monospace",
      "heroPattern": "repeating-linear-gradient(180deg, rgba(74,222,128,0.05) 0 1px, transparent 1px 28px)",
      "caseStyle": "uppercase",
      "cardStyle": "terminal"
    }
  },
  {
    "slug": "editorial-luxury-ui",
    "name": "Editorial / Luxury UI",
    "tagline": "Type-led layouts with magazine rhythm, elevated whitespace, and premium tone.",
    "era": "Persistent premium brand pattern",
    "categories": [
      "Editorial",
      "Luxury brand",
      "Content-led experiences"
    ],
    "summary": "Editorial luxury UI borrows from magazine pacing and premium print, using elegant type, image rhythm, and carefully controlled restraint to create authority and sophistication.",
    "relatedSlugs": [
      "minimalism",
      "swiss-international-style",
      "aurora-gradient-ui"
    ],
    "keywords": [
      "editorial",
      "premium",
      "luxury",
      "type-led"
    ],
    "featuredProducts": [
      "Fashion sites",
      "Boutique ecommerce",
      "Premium storytelling pages"
    ],
    "sections": [
      {
        "id": "definition",
        "title": "Definition",
        "content": "Editorial luxury UI creates a reading and browsing experience that feels curated, paced, and premium. It often treats type, image proportion, and whitespace as luxury signals in their own right.",
        "bullets": []
      },
      {
        "id": "origin",
        "title": "Origin and background",
        "content": "The style comes from fashion editorials, culture magazines, and high-end brand books. Digital teams adapted those cues to web experiences where tone and aspiration matter as much as function.",
        "bullets": []
      },
      {
        "id": "traits",
        "title": "Core traits",
        "content": "Hallmarks include elevated serif or serif-sans pairings, slow visual rhythm, asymmetrical crop choices, and a controlled feeling of abundance through space rather than through ornament.",
        "bullets": [
          "Large expressive headlines",
          "Elegant margins and pacing",
          "Image-led navigation or sectioning"
        ]
      },
      {
        "id": "visual",
        "title": "Color, type, and component patterns",
        "content": "Palettes are often restrained—cream, black, taupe, gold, charcoal, or muted jewel tones. Buttons and controls tend to be secondary to image and typography rather than visually loud.",
        "bullets": [
          "Serif display type with clean body text",
          "Muted premium color systems",
          "Fine rules, subtle dividers, and understated microcopy"
        ]
      },
      {
        "id": "examples",
        "title": "Representative products",
        "content": "It shows up in luxury retail, editorial storytelling, cultural institutions, and premium hospitality brands that want to feel curated instead of mass-market utilitarian.",
        "bullets": []
      },
      {
        "id": "fit",
        "title": "Where it works well",
        "content": "This style excels when the user journey should feel immersive, aspirational, and paced. It is strong for storytelling, high-end commerce, and brand surfaces where atmosphere carries meaning.",
        "bullets": [
          "Premium brand storytelling",
          "Culture and hospitality sites",
          "Content-led commerce experiences"
        ]
      },
      {
        "id": "cautions",
        "title": "Risks and misuse",
        "content": "When copied superficially, luxury styling becomes empty whitespace plus a serif font. It needs strong editorial judgment and careful conversion paths so the experience remains usable, not merely elegant.",
        "bullets": [
          "Weak task completion paths",
          "Too much image dependency",
          "Pretentious tone without substance"
        ]
      },
      {
        "id": "related",
        "title": "Related styles",
        "content": "Minimalism often provides the structural reduction, while Swiss style contributes typographic discipline. Aurora gradients may be layered into modern luxury work, but usually as accent rather than the whole system.",
        "bullets": []
      }
    ],
    "theme": {
      "background": "#f8f2ea",
      "surface": "#fffdfa",
      "surfaceAlt": "#efe6db",
      "text": "#271d1a",
      "muted": "#7b6559",
      "accent": "#8a5d3b",
      "accentSoft": "rgba(138,93,59,0.12)",
      "border": "rgba(39,29,26,0.1)",
      "shadow": "0 20px 48px rgba(61, 41, 27, 0.08)",
      "radius": "24px",
      "fontFamily": "\"Cormorant Garamond\", Georgia, serif",
      "heroPattern": "linear-gradient(135deg, rgba(138,93,59,0.08), transparent 45%)",
      "caseStyle": "capitalize",
      "cardStyle": "editorial"
    }
  }
];
