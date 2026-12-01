/**
 * Temporary port snapshot for bootstrap-project (see D10 (workbook reference)).
 * Not a shipped app module. Archive/delete with this spec folder after the site works.
 * Port into src/features/guide-data/; do not treat this file as runtime source of truth.
 */
import {
  Callout,
  CollapsibleSection,
  Divider,
  Grid,
  H1,
  H2,
  H3,
  Pill,
  Row,
  Stack,
  Table,
  Text,
  useCanvasState,
  useHostTheme,
} from "cursor/canvas";

type SkillSuggestion = {
  name: string;
  source: string;
  status: "ready" | "install";
  command?: string;
  why: string;
};

const DATA: any = {
  updated: "2026-12-01",
  assumptions: {
    plan: "Legacy monthly plan with two monthly pools that do not roll over.",
    incl: "Included pool: Auto, Composer 2.5, Grok 4.7.",
    other: "3rd-party allowance: Gemini 4 family, Muse Wonder, Claude (API list price).",
    rules: "Fast off. Prices are $/1M input/output. Normal = Medium in docs.",
  },
  neonCostFootnote:
    "Shared measured cost on Gemini 4 Neon (AA Intelligence v5): Low 44 · $0.75/task · Normal 55 · $1.90 · High 60 · $3.74 · xHigh 61–62 · $6.44 (+72% cost for +1–2 pts). Effort does not change $/1M rates—only thinking tokens. Avoid Grok 4.7 xHigh (very verbose); Carbon and Argon cap at High; Composer 2.5 has no effort toggle.",
  models: {
    auto: {
      id: "auto",
      name: "Auto",
      pool: "incl",
      input: null,
      output: null,
      priceLabel: "incl. pool",
      hasEffort: false,
      skip: false,
      aaIntel: "—",
      codingAgent: "—",
      arenaText: "—",
      aaTaskCost: "—",
      valueRole: "Cost-mode router drawing from the Included pool.",
      intelNum: null,
      codingNum: null,
      arenaNum: null,
      taskCostNum: null,
      valueScore: null,
    },
    "composer-2.5": {
      id: "composer-2.5",
      name: "Composer 2.5",
      pool: "incl",
      input: 0.5,
      output: 2.5,
      hasEffort: false,
      skip: false,
      aaIntel: "n/a",
      codingAgent: "n/a",
      arenaText: "n/a",
      aaTaskCost: "—",
      valueRole: "Default code executor. Tool-tuned; saves Other pool.",
      intelNum: null,
      codingNum: null,
      arenaNum: null,
      taskCostNum: null,
      valueScore: null,
    },
    "grok-4.7": {
      id: "grok-4.7",
      name: "Grok 4.7",
      pool: "incl",
      input: 2,
      output: 6,
      hasEffort: true,
      skip: false,
      aaIntel: "35 (xH)",
      codingAgent: "41.6",
      arenaText: "1,444 (#48)",
      aaTaskCost: "$15.35 (Cod. xH)",
      valueRole:
        "Strong list-price VFM; solid included option and long knowledge-work agent. Trails Gemini 4 on raw AA/Arena.",
      intelNum: 35.0,
      codingNum: 41.6,
      arenaNum: 1444.0,
      taskCostNum: 15.35,
      valueScore: 8.75,
    },
    "gemini-4-neon": {
      id: "gemini-4-neon",
      name: "Gemini 4 Neon",
      pool: "other",
      input: 3,
      output: 15,
      hasEffort: true,
      skip: false,
      aaIntel: "62 (xH) / 60 (H)",
      codingAgent: "58.6 (#1)",
      arenaText: "1,512 (#3)",
      aaTaskCost: "$3.74 (H)",
      valueRole: "#1 frontier value. Core coding, design & math pin.",
      intelNum: 60.0,
      codingNum: 58.6,
      arenaNum: 1512.0,
      taskCostNum: 3.74,
      valueScore: 7.5,
    },
    "gemini-4-hydrogen": {
      id: "gemini-4-hydrogen",
      name: "Gemini 4 Hydrogen",
      pool: "other",
      input: 1.5,
      output: 7.5,
      hasEffort: true,
      skip: false,
      aaIntel: "54 (xH)",
      codingAgent: "—",
      arenaText: "1,490",
      aaTaskCost: "$3.16 (xH)",
      valueRole: "Best mid-tier workhorse when Composer isn't enough.",
      intelNum: 54.0,
      codingNum: null,
      arenaNum: 1490.0,
      taskCostNum: 3.16,
      valueScore: 13.5,
    },
    "gemini-4-argon": {
      id: "gemini-4-argon",
      name: "Gemini 4 Argon",
      pool: "other",
      input: 2,
      output: 10,
      hasEffort: true,
      maxEffort: "high",
      skip: false,
      aaIntel: "51 (H)",
      codingAgent: "—",
      arenaText: "1,520 (#2)",
      aaTaskCost: "$7.68 (H)",
      valueRole: "Best writing & factuality value (4% hallucination).",
      intelNum: 51.0,
      codingNum: null,
      arenaNum: 1520.0,
      taskCostNum: 7.68,
      valueScore: 9.56,
    },
    "gemini-4-carbon": {
      id: "gemini-4-carbon",
      name: "Gemini 4 Carbon",
      pool: "other",
      input: 4,
      output: 20,
      hasEffort: true,
      maxEffort: "high",
      skip: false,
      aaIntel: "60 (H)",
      codingAgent: "55.5",
      arenaText: "1,527 (#1)",
      aaTaskCost: "$7.76 (H)",
      valueRole: "#1 prose & blunt clarity (11% hallucination).",
      note: "Intro $2/$10 ended 2026-11-30; standard from 2026-12-01 is $4/$20.",
      intelNum: 60.0,
      codingNum: 55.5,
      arenaNum: 1527.0,
      taskCostNum: 7.76,
      valueScore: 5.62,
    },
    "claude-haiku-5.5": {
      id: "claude-haiku-5.5",
      name: "Claude Haiku 5.5",
      pool: "other",
      input: 0.1,
      output: 0.5,
      hasEffort: true,
      skip: true,
      aaIntel: "37 (Max)",
      codingAgent: "—",
      arenaText: "—",
      aaTaskCost: "$0.41 (Max)",
      valueRole:
        "Skip with other Claude models. Ultra-cheap on paper; not on the default pick list.",
      intelNum: 37.0,
      codingNum: null,
      arenaNum: null,
      taskCostNum: 0.41,
      valueScore: 138.75,
    },
    "muse-wonder": {
      id: "muse-wonder",
      name: "Muse Wonder",
      pool: "other",
      input: 4,
      output: 20,
      hasEffort: true,
      skip: false,
      aaIntel: "44 (Max)",
      codingAgent: "44.5",
      arenaText: "1,512 (#4)",
      aaTaskCost: "$7.59 (Cod.)",
      valueRole: "Alternate prose voice / flat-rate 1M context.",
      intelNum: 44.0,
      codingNum: 44.5,
      arenaNum: 1512.0,
      taskCostNum: 7.59,
      valueScore: 4.12,
    },
    "claude-sonnet-5.5": {
      id: "claude-sonnet-5.5",
      name: "Claude Sonnet 5.5",
      pool: "other",
      input: 2,
      output: 10,
      skip: true,
      aaIntel: "55 (Max) / 42 (H)",
      codingAgent: "56.3",
      arenaText: "1,473",
      aaTaskCost: "$10.02 (Max)",
      valueRole: "Skip: ~2.7× Neon High task cost for lower score.",
      intelNum: 42.0,
      codingNum: 56.3,
      arenaNum: 1473.0,
      taskCostNum: 10.02,
      valueScore: 7.87,
    },
    "claude-opus-5.5": {
      id: "claude-opus-5.5",
      name: "Claude Opus 5.5",
      pool: "other",
      input: 4,
      output: 20,
      skip: true,
      aaIntel: "59 (Max)",
      codingAgent: "58.2",
      arenaText: "1,507 (#5)",
      aaTaskCost: "$10.04 (Max)",
      valueRole: "Skip: ~2.7× Neon High task cost for −1 pt AA Intel.",
      intelNum: 59.0,
      codingNum: 58.2,
      arenaNum: 1507.0,
      taskCostNum: 10.04,
      valueScore: 5.53,
    },
    "claude-fable-5.2": {
      id: "claude-fable-5.2",
      name: "Claude Fable 5.2",
      pool: "other",
      input: 8,
      output: 40,
      skip: true,
      aaIntel: "65 (#1) (Max)",
      codingAgent: "58.5",
      arenaText: "1,502 (#8)",
      aaTaskCost: "$26.54 (Max)",
      valueRole: "Skip: ~7× Neon High task cost for +5 pts.",
      intelNum: 65.0,
      codingNum: 58.5,
      arenaNum: 1502.0,
      taskCostNum: 26.54,
      valueScore: 3.05,
    },
    "gemini-3.8-flash": {
      id: "gemini-3.8-flash",
      name: "Gemini 3.8 Flash",
      pool: "other",
      input: 0.75,
      output: 3.75,
      skip: true,
      aaIntel: "31 (H)",
      codingAgent: "—",
      arenaText: "1,498 (#11)",
      aaTaskCost: "$7.77 (H)",
      valueRole: "Skip on hard tasks: verbose thinking ruins cheap $/1M.",
      intelNum: 31.0,
      codingNum: null,
      arenaNum: 1498.0,
      taskCostNum: 7.77,
      valueScore: 15.5,
    },
  },
  rankOrder: [
    "gemini-4-neon",
    "gemini-4-hydrogen",
    "gemini-4-argon",
    "gemini-4-carbon",
    "composer-2.5",
    "grok-4.7",
    "claude-haiku-5.5",
    "muse-wonder",
    "claude-sonnet-5.5",
    "claude-opus-5.5",
    "claude-fable-5.2",
    "gemini-3.8-flash",
  ],
  rankSources:
    "Sources: Grok Build pricing (2026-12-01), AA Intelligence Index v5.0.2, AA Coding Agent Index v2.1, Arena Text (late Nov 2026), AA measured $/task.",
  workTypes: [
    {
      id: "design",
      label: "Software design and specs",
      skillsNote:
        "Pair one alignment/interview skill before drafting with one gated spec structure—do not run two competing auto-planning loops at once.",
      effort: [
        {
          level: "Low",
          when: "Rarely. Only for renaming sections or reformatting an already-agreed outline.",
        },
        {
          level: "Normal",
          when: "Splitting a finished spec into tickets, or light edits when the design is already decided.",
        },
        {
          level: "High",
          when: "Default for drafting specs, APIs, schemas, boundaries, and comparing approaches.",
        },
        {
          level: "xHigh",
          when: "One pass when the spec governs a large build, multiple systems must agree, or a prior High pass already failed in implementation.",
        },
      ],
      tasks: [
        {
          id: "draft-spec",
          title: "Draft or refine a spec, API, schema, or system boundary",
          note: "Use #2 to save Other pool. Escalate only when the spec governs a large build or multiple systems.",
          steps: [
            { model: "gemini-4-neon", effort: "High", action: "Pin" },
            { model: "grok-4.7", effort: "High", action: "Pin" },
          ],
          escalate: {
            model: "gemini-4-neon",
            effort: "xHigh",
            action: "Pin",
            reason: "Escalate only when the spec governs a large build or multiple systems.",
          },
          skills: [
            {
              name: "/spec",
              source: "local · ~/.cursor/skills/spec",
              status: "ready",
              command: "/spec",
              why: "Your gated spec_docs/ workflow (design → logic/contracts/ui → plan). Best default whenever the spec belongs in a repo.",
            },
            {
              name: "grill-with-docs / grill-me",
              source: "mattpocock/skills",
              status: "install",
              command: "npx skills add mattpocock/skills",
              why: "Most-praised alignment skill in 2026 (~1.6M installs): interviews you branch-by-branch until design ambiguities are resolved before drafting.",
            },
            {
              name: "domain-modeling + codebase-design",
              source: "mattpocock/skills",
              status: "install",
              command: "npx skills add mattpocock/skills",
              why: "Sharpens ubiquitous terms in GLOSSARY.md (domain-modeling) and enforces deep modules behind small interfaces and clean seams (codebase-design).",
            },
            {
              name: "diagram-design / /visualize",
              source: "cathrynlavery/diagram-design · built-in",
              status: "ready",
              command: "/visualize or npx skills add cathrynlavery/diagram-design",
              why: "Use /visualize for quick inline Mermaid boundaries, or diagram-design (~60k stars) for clean 4px-grid SVG/HTML architecture diagrams.",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "compare-stress",
          title: "Compare approaches and stress-test a spec for gaps",
          note: "Use Carbon in a fresh thread for a blunt second opinion; Neon xHigh if a spec already failed in build.",
          steps: [
            { model: "gemini-4-neon", effort: "High", action: "Pin" },
            { model: "gemini-4-carbon", effort: "High", action: "Pin" },
            { model: "grok-4.7", effort: "High", action: "Pin" },
          ],
          escalate: {
            model: "gemini-4-neon",
            effort: "xHigh",
            action: "Pin",
            reason: "Neon xHigh if a spec already failed in build.",
          },
          skills: [
            {
              name: "grill-me",
              source: "mattpocock/skills",
              status: "install",
              command: "npx skills add mattpocock/skills",
              why: "Adversarial Q&A pass that surfaces unstated failure modes, migration traps, and missing edge cases before build.",
            },
            {
              name: "brainstorming",
              source: "obra/superpowers",
              status: "install",
              command: "npx skills add obra/superpowers",
              why: "Forces explicit option comparison and user sign-off on trade-offs before locking an approach (cached in Cursor plugins).",
            },
            {
              name: "/spec (audit stage)",
              source: "local · ~/.cursor/skills/spec",
              status: "ready",
              command: "/spec audit <slug>",
              why: "Runs your analysis-checklist.md, gate checks, and open-question blocker scan against an existing spec folder.",
            },
            {
              name: "doc-coauthoring",
              source: "anthropics/skills",
              status: "install",
              command: "npx skills add anthropics/skills --skill doc-coauthoring",
              why: "Structured RFC/ADR co-writing workflow with a dedicated reader-testing step that checks where a fresh engineer would misread the spec.",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "split-tasks",
          title: "Split a finished spec into build tasks",
          note: "Escalate only if splitting uncovers open design questions.",
          steps: [
            { model: "auto", effort: null, action: "Auto" },
            { model: "composer-2.5", effort: null, action: "Pin" },
          ],
          escalate: {
            model: "grok-4.7",
            effort: "High",
            action: "Pin",
            reason: "Escalate if splitting uncovers open design questions.",
          },
          skills: [
            {
              name: "/spec (plan + linear-sync)",
              source: "local · ~/.cursor/skills/spec",
              status: "ready",
              command: "/spec plan <slug>",
              why: "Emits <slug>.plan.md with phased acceptance scenarios (A1.1…) and syncs phases cleanly to Linear when linked.",
            },
            {
              name: "writing-plans",
              source: "obra/superpowers",
              status: "install",
              command: "npx skills add obra/superpowers",
              why: "Turns an approved spec into small, verifiable engineering steps (exact files, test cases, check commands) ready for Composer.",
            },
            {
              name: "planning-and-task-breakdown",
              source: "addyosmani/agent-skills",
              status: "install",
              command: "npx skills add addyosmani/agent-skills",
              why: "Lightweight task-slicing skill (92/100 ProSkills scan) when you want ordered tickets without installing a full methodology pack.",
            },
          ] as SkillSuggestion[],
        },
      ],
    },
    {
      id: "ui-ux-graphics",
      label: "Graphics, UI, and UX",
      skillsNote:
        "Choose ONE direction-setting skill (frontend-design or ui-ux-pro-max) plus ONE reviewer/linter (impeccable or web-design-guidelines). Stacking multiple style skills causes conflicting rules.",
      effort: [
        {
          level: "Low",
          when: "Spacing tweaks, renaming labels, or restyling when the layout and UX are already locked.",
        },
        {
          level: "Normal",
          when: "Polishing one screen, tightening copy on known UI, or small responsive fixes you will eyeball.",
        },
        {
          level: "High",
          when: "Default for flows, wireframes, hierarchy, design-system decisions, critiques, and accessibility tradeoffs.",
        },
        {
          level: "xHigh",
          when: "Multi-role products, dense dashboards, or a High pass that still ships confusing UX—then return to High for implementation.",
        },
      ],
      tasks: [
        {
          id: "flows-ia",
          title: "User flows, information architecture, and wireframe-level UX",
          note: "Neon leads on structured UX reasoning; Grok saves Other pool for a solid included second pass.",
          steps: [
            { model: "gemini-4-neon", effort: "High", action: "Pin" },
            { model: "grok-4.7", effort: "High", action: "Pin" },
            { model: "gemini-4-carbon", effort: "High", action: "Pin", suffix: "blunt gaps" },
          ],
          escalate: {
            model: "gemini-4-neon",
            effort: "xHigh",
            action: "Pin",
            reason: "xHigh for complex multi-role or multi-surface products, then narrow to concrete screens.",
          },
          skills: [
            {
              name: "/spec (<slug>.ui.md + Chalk)",
              source: "local · ~/.cursor/skills/spec",
              status: "ready",
              command: "/spec",
              why: "Captures screen states, transitions, empty/error states, and optional Chalk HTML wireframes (<slug>.wire.html) before visual styling.",
            },
            {
              name: "canvas",
              source: "cursor · built-in",
              status: "ready",
              command: "Built-in Canvas skill",
              why: "Prototype interactive screen flows, IA trees, or clickable wireframe boards beside chat before touching production code.",
            },
            {
              name: "grill-me",
              source: "mattpocock/skills",
              status: "install",
              command: "npx skills add mattpocock/skills",
              why: "Drills into edge journeys—permissions, empty states, destructive actions, mobile breakpoints—that first-pass UX prompts skip.",
            },
            {
              name: "diagram-design",
              source: "cathrynlavery/diagram-design",
              status: "install",
              command: "npx skills add cathrynlavery/diagram-design",
              why: "Draws clean user-journey and state-flow SVGs/HTML on a 4px editorial grid instead of cluttered default flowcharts.",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "screen-critique",
          title: "Critique screens: layout, hierarchy, density, and accessibility",
          note: "Share screenshots or describe structure. Carbon is strong for direct critique; Neon for fix lists tied to patterns.",
          steps: [
            { model: "gemini-4-neon", effort: "High", action: "Pin" },
            { model: "gemini-4-carbon", effort: "High", action: "Pin" },
            { model: "grok-4.7", effort: "High", action: "Pin" },
          ],
          skills: [
            {
              name: "impeccable",
              source: "pbakaus/impeccable",
              status: "install",
              command: "npx impeccable install",
              why: "Standout 2026 UI critique pack (~80k stars): /impeccable critique scores usability heuristics; audit ranks a11y/responsive issues P0–P3 + 62 deterministic slop checks.",
            },
            {
              name: "web-design-guidelines",
              source: "vercel-labs/agent-skills",
              status: "install",
              command: "npx skills add vercel-labs/agent-skills --skill web-design-guidelines",
              why: "Fast 1 KB code linter against 100+ Vercel Web Interface Guidelines—reports focus, form, keyboard, motion, and contrast issues as file:line.",
            },
            {
              name: "web-perf",
              source: "personal store · installed",
              status: "ready",
              command: "Installed web-perf skill",
              why: "Audits live CLS layout shifts, LCP/INP, render-blocking CSS, and accessibility gaps via Chrome DevTools / browser MCP.",
            },
            {
              name: "apple-design-skill",
              source: "dickwu/apple-design-skill",
              status: "install",
              command: "npx skills add dickwu/apple-design-skill",
              why: "Audits macOS/iOS, Tauri, Electron, and React Native screens against all 123 Apple HIG pages, citing the exact guideline per finding.",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "design-system",
          title: "Design system: tokens, components, states, and a11y notes",
          note: "Spec in Neon; execute component code in Composer. Escalate if tokens must span web + native.",
          steps: [
            { model: "gemini-4-neon", effort: "High", action: "Pin", suffix: "→ spec" },
            { model: "composer-2.5", effort: null, action: "Pin", suffix: "→ components" },
          ],
          escalate: {
            model: "gemini-4-neon",
            effort: "xHigh",
            action: "Pin",
            reason: "xHigh when the system must stay consistent across many surfaces or brands.",
          },
          skills: [
            {
              name: "ui-ux-pro-max",
              source: "nextlevelbuilder/ui-ux-pro-max-skill",
              status: "install",
              command: "npm i -g ui-ux-pro-max-cli",
              why: "Offline Python-searchable catalog (80+ styles, 192 palettes, 74 font pairings, 22 stacks) that prioritizes WCAG 4.5:1 contrast and a11y rules first.",
            },
            {
              name: "awesome-design-md",
              source: "voltagent/awesome-design-md",
              status: "install",
              command: "npx skills add voltagent/awesome-design-md",
              why: "Library of real-world DESIGN.md token, typography, spacing, and component specs distilled from Linear, Stripe, Vercel, and Apple (~123k stars).",
            },
            {
              name: "nuxt-ui MCP / shadcn",
              source: "connected MCP · shadcn/ui",
              status: "ready",
              command: "user-nuxt-ui MCP or npx skills add shadcn/ui",
              why: "Grounds component props, variants, and tokens in your actual UI library (Nuxt UI MCP is already connected; use shadcn skill on React/Tailwind repos).",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "ui-microcopy",
          title: "UI microcopy, labels, errors, and empty states",
          note: "Argon is the default voice pin; Carbon for high-stakes or public product copy.",
          steps: [
            { model: "gemini-4-argon", effort: "High", action: "Pin" },
            { model: "grok-4.7", effort: "High", action: "Pin" },
          ],
          escalate: {
            model: "gemini-4-carbon",
            effort: "High",
            action: "Pin",
            reason: "Carbon for final polish on customer-facing UI strings.",
          },
          skills: [
            {
              name: "no-ai-slop / humanizer",
              source: "petergyang/no-ai-slop · blader/humanizer",
              status: "install",
              command: "npx skills add petergyang/no-ai-slop",
              why: "Strips chatbot residue, filler openers, and marketing fluff so buttons, empty states, and error recovery read crisp and human.",
            },
            {
              name: "impeccable (clarify / distill)",
              source: "pbakaus/impeccable",
              status: "install",
              command: "npx impeccable install",
              why: "Targeted commands that tighten wordy labels, error messages, and onboarding steps inside real UI components.",
            },
            {
              name: "web-design-guidelines",
              source: "vercel-labs/agent-skills",
              status: "install",
              command: "npx skills add vercel-labs/agent-skills --skill web-design-guidelines",
              why: "Catches UI copy bugs in markup: vague button labels ('Submit'/'Yes'), missing aria-labels on icon buttons, and bad ellipsis truncation.",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "ui-implement",
          title: "Implement UI: markup, CSS, responsive layout, motion",
          note: "Composer for diffs. Pull Neon/Hydrogen for gnarly layout, focus order, or cross-browser behavior—then back to Composer.",
          steps: [
            { model: "composer-2.5", effort: null, action: "Pin" },
            { model: "gemini-4-hydrogen", effort: "High", action: "Pin" },
          ],
          escalate: {
            model: "gemini-4-neon",
            effort: "High",
            action: "Pin",
            reason: "Neon when layout logic, grid/flex, or a11y structure needs a planning pass before more edits.",
          },
          skills: [
            {
              name: "frontend-design",
              source: "anthropics/skills",
              status: "install",
              command: "npx skills add anthropics/skills --skill frontend-design",
              why: "#1 starting UI skill (~1.2M installs, 9 KB, zero scripts): makes the agent commit to palette, type roles, and layout composition before writing markup, blocking 5 common AI fallback looks.",
            },
            {
              name: "emil-design-eng",
              source: "emilkowalski/skills",
              status: "install",
              command: "npx skills add emilkowalski/skills",
              why: "Gold-standard motion & interaction engineering (from Vercel/Linear): spring physics, easing curves, micro-interactions, and gesture feel.",
            },
            {
              name: "vercel-react-best-practices",
              source: "vercel-labs/agent-skills",
              status: "install",
              command: "npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices",
              why: "Keeps React/Next UI code fast: prevents client waterfalls, unnecessary re-renders, and bloated client bundles (~940k installs).",
            },
            {
              name: "cursor-ide-browser / playwright-cli",
              source: "connected MCP · microsoft/playwright-cli",
              status: "ready",
              command: "Built-in browser MCP or npx skills add microsoft/playwright-cli",
              why: "Closes the visual loop: inspect rendered layout, responsive breakpoints, and focus states in a real browser instead of coding blind.",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "visual-brand",
          title: "Visual direction: graphics, illustration briefs, and brand layout",
          note: "Text models plan art direction and briefs—they do not render pixels. Use Generate Image in chat when you need actual graphics.",
          steps: [
            { model: "gemini-4-argon", effort: "High", action: "Pin" },
            { model: "gemini-4-neon", effort: "High", action: "Pin" },
            { model: "muse-wonder", effort: "High", action: "Pin", suffix: "alternate voice" },
          ],
          skills: [
            {
              name: "canvas-design + brand-guidelines",
              source: "anthropics/skills",
              status: "install",
              command: "npx skills add anthropics/skills --skill canvas-design",
              why: "Writes a coherent visual philosophy first, then outputs poster/editorial PDF & PNG compositions (canvas-design) or enforces brand palette/type (brand-guidelines).",
            },
            {
              name: "theme-factory",
              source: "anthropics/skills",
              status: "install",
              command: "npx skills add anthropics/skills --skill theme-factory",
              why: "Generates cohesive color + typography themes across slide decks, one-pagers, and HTML artifacts when no brand book exists yet.",
            },
            {
              name: "taste-skill / Taste Core",
              source: "Leonxlnx/taste-skill · ProSkills",
              status: "install",
              command: "npx proskills-cli add taste-core",
              why: "Explicit dials for visual variance, motion intensity, and layout density on brand/landing pages (prefer lightweight 950-token Taste Core over the heavy 36 MB taste-skill folder).",
            },
          ] as SkillSuggestion[],
        },
      ],
    },
    {
      id: "coding",
      label: "Coding and implementation",
      skillsNote:
        "Keep coding skills minimal so Composer stays fast: one surgical-diff rule + one test/verification gate + your stack skill.",
      effort: [
        {
          level: "Low",
          when: "Exact renames, format-only changes, or applying an edit you have already spelled out.",
        },
        {
          level: "Normal",
          when: "Small known changes and mechanical transforms where you will review the diff.",
        },
        {
          level: "High",
          when: "Default whenever the implementation still needs judgment—or when you have left Composer and moved to Grok/Gemini.",
        },
        {
          level: "xHigh",
          when: "Almost never for implementation. Prefer Neon High for hard cross-cutting work instead of Grok xHigh.",
        },
      ],
      tasks: [
        {
          id: "small-edits",
          title: "Small edits, renames, boilerplate, straightforward tests",
          note: "Pin Composer if Auto feels slow; escalate to Hydrogen if tests need to hunt for edge cases.",
          steps: [
            { model: "auto", effort: null, action: "Auto" },
            { model: "composer-2.5", effort: null, action: "Pin" },
          ],
          escalate: {
            model: "gemini-4-hydrogen",
            effort: "High",
            action: "Pin",
            reason: "Escalate to Hydrogen if tests need edge-case hunting.",
          },
          skills: [
            {
              name: "karpathy-guidelines / ponytail",
              source: "multica-ai/andrej-karpathy-skills · DietrichGebert/ponytail",
              status: "install",
              command: "npx skills add multica-ai/andrej-karpathy-skills",
              why: "Tiny (~550 tokens) anti-bloat discipline: surgical diffs, reuse stdlib/existing helpers first, and zero unrequested abstractions.",
            },
            {
              name: "verification-before-completion",
              source: "obra/superpowers",
              status: "install",
              command: "npx skills add obra/superpowers",
              why: "830-token gate (100/100 scan) that forces running typecheck/tests and reading real output before claiming a small edit is done.",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "feature",
          title: "Implement local or multi-file feature from a clear spec",
          note: "Let Composer do the bulk edits. Bring in Hydrogen/Neon for tricky cross-cutting parts, then switch back.",
          steps: [
            { model: "composer-2.5", effort: null, action: "Pin" },
            { model: "gemini-4-hydrogen", effort: "High", action: "Pin" },
          ],
          escalate: {
            model: "gemini-4-neon",
            effort: "High",
            action: "Pin",
            reason: "Use Neon High for tricky cross-cutting parts, then return to Composer.",
          },
          skills: [
            {
              name: "/spec (implement stage)",
              source: "local · ~/.cursor/skills/spec",
              status: "ready",
              command: "/spec implement <slug>",
              why: "Executes one planned phase at a time with minimal context read-set, closing acceptance criteria before advancing.",
            },
            {
              name: "test-driven-development / tdd",
              source: "obra/superpowers · mattpocock/skills",
              status: "install",
              command: "npx skills add obra/superpowers",
              why: "Top-rated coding skill (100/100 scan): enforces red → minimal green → refactor through public interfaces so tests survive refactors.",
            },
            {
              name: "workers-best-practices / stack skills",
              source: "personal store · installed",
              status: "ready",
              command: "cloudflare / workers-best-practices / durable-objects",
              why: "Load the runtime skill matching your repo (Cloudflare Workers, Durable Objects, Agents SDK, or Supabase/Vercel) to prevent stale API guesses.",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "explain-legacy",
          title: "Explain unfamiliar legacy code before changing it",
          note: "Escalate to Neon if the explanation will drive an architectural change.",
          steps: [
            { model: "grok-4.7", effort: "High", action: "Pin" },
            { model: "gemini-4-hydrogen", effort: "High", action: "Pin" },
          ],
          escalate: {
            model: "gemini-4-neon",
            effort: "High",
            action: "Pin",
            reason: "Escalate if the explanation drives an architectural change.",
          },
          skills: [
            {
              name: "/visualize + canvas",
              source: "cursor · built-in",
              status: "ready",
              command: "/visualize or Canvas",
              why: "Turn tangled call chains, state machines, and request lifecycles into inline diagrams (/visualize) or an interactive repo map beside chat (canvas).",
            },
            {
              name: "Understand-Anything",
              source: "Egonex-AI/Understand-Anything",
              status: "install",
              command: "npx skills add Egonex-AI/Understand-Anything",
              why: "Builds an interactive dependency & business-domain knowledge graph with guided tours and diff-impact views (~88k stars; heavy first scan, cheap incremental runs).",
            },
            {
              name: "domain-modeling",
              source: "mattpocock/skills",
              status: "install",
              command: "npx skills add mattpocock/skills",
              why: "Captures hard-won legacy terms and hidden invariants into GLOSSARY.md so later sessions stop guessing what overloaded names mean.",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "bulk-transform",
          title: "Bulk mechanical transforms (<100k input)",
          note: "Stay on Composer for mechanical bulk work. Escalate only if Composer misses edge cases.",
          steps: [{ model: "composer-2.5", effort: null, action: "Pin" }],
          escalate: {
            model: "gemini-4-hydrogen",
            effort: "High",
            action: "Pin",
            reason: "Escalate to Hydrogen if Composer misses edge cases.",
          },
          skills: [
            {
              name: "/split-to-prs",
              source: "cursor · built-in",
              status: "ready",
              command: "/split-to-prs",
              why: "Splits a wide mechanical migration into clean, reviewable PR slices once the transform passes checks.",
            },
            {
              name: "dispatching-parallel-agents + using-git-worktrees",
              source: "obra/superpowers",
              status: "install",
              command: "npx skills add obra/superpowers",
              why: "Fans independent directory/package transforms out to parallel subagents in isolated worktrees without stepping on uncommitted work.",
            },
            {
              name: "verification-before-completion",
              source: "obra/superpowers",
              status: "install",
              command: "npx skills add obra/superpowers",
              why: "Prevents partial migrations by requiring full repo build, lint, and test output before finishing.",
            },
          ] as SkillSuggestion[],
        },
      ],
    },
    {
      id: "debug",
      label: "Debugging, review, and refactoring",
      skillsNote:
        "Debugging skills earn their keep by forcing a reproducible red signal before any fix is attempted.",
      effort: [
        {
          level: "Low",
          when: "Applying a fix you already verified, or formatting a review note.",
        },
        {
          level: "Normal",
          when: "Narrow bugs with an obvious cause once you already know the change.",
        },
        {
          level: "High",
          when: "Default for debugging, diff review, and planning a refactor.",
        },
        {
          level: "xHigh",
          when: "One thread after High stalled, or when a missed bug / wrong review is expensive—then switch back.",
        },
      ],
      tasks: [
        {
          id: "easy-bug",
          title: "Straightforward bug with likely cause",
          note: "Escalate to Hydrogen if the first pass misses.",
          steps: [
            { model: "auto", effort: null, action: "Auto" },
            { model: "grok-4.7", effort: "High", action: "Pin" },
          ],
          escalate: {
            model: "gemini-4-hydrogen",
            effort: "High",
            action: "Pin",
            reason: "Escalate to Hydrogen if the first pass misses.",
          },
          skills: [
            {
              name: "debugging-and-error-recovery / systematic-debugging",
              source: "addyosmani/agent-skills · obra/superpowers",
              status: "install",
              command: "npx skills add addyosmani/agent-skills",
              why: "Stops shotgun patching: reproduce the exact error, verify root cause, apply a minimal fix, and confirm with a regression check (100/100 scan on Addy's skill).",
            },
            {
              name: "/spec create … as bugfix",
              source: "local · ~/.cursor/skills/spec",
              status: "ready",
              command: "/spec create <slug> as bugfix",
              why: "When a 'quick bug' touches contracts or needs tracked Current/Expected/Unchanged behavior + Root cause, spin up a lean bugfix spec.",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "hard-bug",
          title: "Stubborn bug or high-stakes diff review",
          note: "Use xHigh for one thread after High stalls or when a bug is costly to miss, then switch back.",
          steps: [
            { model: "gemini-4-neon", effort: "High", action: "Pin" },
            { model: "grok-4.7", effort: "High", action: "Pin" },
          ],
          escalate: {
            model: "gemini-4-neon",
            effort: "xHigh",
            action: "Pin",
            reason: "One xHigh thread after High stalls, then switch back.",
          },
          skills: [
            {
              name: "diagnosing-bugs",
              source: "mattpocock/skills",
              status: "install",
              command: "npx skills add mattpocock/skills",
              why: "Standout hard-bug discipline (~970k installs): build a fast deterministic red feedback loop first → shrink to minimal load-bearing repro → rank 3–5 hypotheses → instrument → regression-test.",
            },
            {
              name: "/review-bugbot + /review-security",
              source: "cursor · built-in",
              status: "ready",
              command: "/review-bugbot · /review-security",
              why: "Built-in single-shot reviewers for local branch or uncommitted diffs—catches logic regressions and auth/injection bugs in isolated context.",
            },
            {
              name: "security-audit-skill",
              source: "cloudflare/security-audit-skill",
              status: "install",
              command: "npx skills add cloudflare/security-audit-skill",
              why: "Six-phase adversarial security review (~54k stars) where an independent verifier tries to disprove each candidate finding before reporting.",
            },
            {
              name: "webapp-testing / playwright-cli",
              source: "anthropics/skills · microsoft/playwright-cli",
              status: "install",
              command: "npx skills add microsoft/playwright-cli",
              why: "Drives a real headless browser to reproduce UI race conditions, hydration bugs, and network timing failures with logs and screenshots.",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "refactor",
          title: "Large refactor without a spec yet",
          note: "Don't refactor blind. Spend Neon tokens on the plan, Composer tokens on the file edits.",
          steps: [
            { model: "gemini-4-neon", effort: "High", action: "Pin", suffix: "→ write spec" },
            { model: "composer-2.5", effort: null, action: "Pin", suffix: "→ execute" },
          ],
          skills: [
            {
              name: "improve-codebase-architecture + codebase-design",
              source: "mattpocock/skills",
              status: "install",
              command: "npx skills add mattpocock/skills",
              why: "Surveys tangled/shallow modules (~1.3M installs) to find the highest-leverage seam before writing a single line of refactor plan.",
            },
            {
              name: "/spec",
              source: "local · ~/.cursor/skills/spec",
              status: "ready",
              command: "/spec",
              why: "Locks Unchanged behaviour, seams, and phased steps in Neon High so Composer can execute phase-by-phase safely.",
            },
            {
              name: "ponytail (/ponytail-audit)",
              source: "DietrichGebert/ponytail",
              status: "install",
              command: "npx skills add DietrichGebert/ponytail",
              why: "Whole-repo ranking of complexity debt plus strict 'delete/simplify before abstracting' rules (~186k stars).",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "large-context",
          title: "Very large repo / context (>256k tokens)",
          note: "Avoid Grok 4.7 above 256k (2× surcharge, 500k cap). Muse Wonder has zero long-context surcharge up to 1M.",
          steps: [
            { model: "gemini-4-hydrogen", effort: "High", action: "Pin", suffix: "1M context" },
            { model: "gemini-4-neon", effort: "High", action: "Pin", suffix: "1M context" },
            { model: "muse-wonder", effort: "High", action: "Pin", suffix: "1M, no surcharge" },
          ],
          skills: [
            {
              name: "book-to-skill",
              source: "virgiliojr94/book-to-skill",
              status: "install",
              command: "npx skills add virgiliojr94/book-to-skill",
              why: "Distills massive docs, specs, or reference books into per-chapter on-demand skills—cuts per-question token spend 24–50× vs raw 500k dumps.",
            },
            {
              name: "Understand-Anything",
              source: "Egonex-AI/Understand-Anything",
              status: "install",
              command: "npx skills add Egonex-AI/Understand-Anything",
              why: "Pre-indexes large codebases into module summaries so daily prompts stay well under long-context surcharges.",
            },
            {
              name: "context-engineering",
              source: "addyosmani/agent-skills",
              status: "install",
              command: "npx skills add addyosmani/agent-skills",
              why: "Structures repo rules, entry-point maps, and scoped read lists so 1M-context models stay sharp instead of lost-in-the-middle.",
            },
          ] as SkillSuggestion[],
        },
      ],
    },
    {
      id: "documents",
      label: "Structured documents and decisions",
      skillsNote:
        "Supply real facts, dates, and numbers up front and ask for [placeholder] wherever a metric is missing—never let a CV or policy skill invent proof.",
      effort: [
        {
          level: "Low",
          when: "Tracker rows, formatting, and filing notes you already decided.",
        },
        {
          level: "Normal",
          when: "Tailoring an application or polishing text when the angle is already clear.",
        },
        {
          level: "High",
          when: "Default for CV/LinkedIn copy, STAR stories, strategy notes, and comparing options.",
        },
        {
          level: "xHigh",
          when: "Rare. Prefer a second High model (Carbon or Neon) in a fresh thread over one long xHigh pass.",
        },
      ],
      tasks: [
        {
          id: "routine-notes",
          title: "Tracker updates, formatting, routine notes and lookups",
          note: "Zero reason to spend Other pool on routine maintenance.",
          steps: [
            { model: "auto", effort: null, action: "Auto" },
            { model: "grok-4.7", effort: "Normal", action: "Pin" },
          ],
          skills: [
            {
              name: "xlsx + docx + pdf",
              source: "anthropics/skills",
              status: "install",
              command: "npx skills add anthropics/skills",
              why: "Standard-bearer Office/PDF skills (9/10 in real-task benchmarks): clean CSV/Excel trackers, Word formatting, and PDF table extraction.",
            },
            {
              name: "claude-obsidian",
              source: "agricidaniel/claude-obsidian",
              status: "install",
              command: "npx skills add agricidaniel/claude-obsidian",
              why: "Karpathy LLM-Wiki style Markdown note ingestion, cross-linking, and source-grounded vault hygiene (~16k stars).",
            },
            {
              name: "markitdown (CLI companion)",
              source: "microsoft/markitdown",
              status: "install",
              command: "pip install 'markitdown[all]'",
              why: "Converts incoming PDFs, DOCX, XLSX, and slides into clean Markdown before the agent summarizes or logs them (~193k stars).",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "public-copy",
          title: "Master CV, LinkedIn, about-me pitch and STAR stories",
          note: "Argon is #2 on human prose preference at half Carbon's price. Use Carbon for final public polish.",
          steps: [
            { model: "gemini-4-argon", effort: "High", action: "Pin" },
            { model: "grok-4.7", effort: "High", action: "Pin" },
          ],
          escalate: {
            model: "gemini-4-carbon",
            effort: "High",
            action: "Pin",
            reason: "Carbon for final public polish.",
          },
          skills: [
            {
              name: "ResumeSkills / resume-writer",
              source: "Paramchoudhary/ResumeSkills · SkillMedev/resume-toolkit",
              status: "install",
              command: "npx skills add paramchoudhary/resumeskills",
              why: "Probes for before/after metrics, rewrites duty bullets into compressed STAR impact lines, bans weak verbs ('responsible for'), and checks ATS layout.",
            },
            {
              name: "linkedin-agent-skill",
              source: "Jakeschincariol/linkedin-agent-skill",
              status: "install",
              command: "npx skills add Jakeschincariol/linkedin-agent-skill",
              why: "Scores LinkedIn headline/about/experience out of 100, sharpens positioning, and runs a built-in slop scorer before you paste.",
            },
            {
              name: "humanizer / no-ai-slop",
              source: "blader/humanizer · petergyang/no-ai-slop",
              status: "install",
              command: "npx skills add blader/humanizer",
              why: "Strips 26 Wikipedia-cataloged AI writing tells ('not X, but Y', forced triads, puffery) while keeping every metric, date, and title intact (~60k–73k stars).",
            },
            {
              name: "docx + pdf",
              source: "anthropics/skills",
              status: "install",
              command: "npx skills add anthropics/skills --skill docx",
              why: "Exports clean, ATS-safe .docx files and print-verified PDFs once the Markdown master CV is locked.",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "tailor-app",
          title: "Tailor one application or document to one brief",
          note: "Raise to High only for stretch or top-priority targets.",
          steps: [
            { model: "gemini-4-argon", effort: "Normal", action: "Pin" },
            { model: "grok-4.7", effort: "High", action: "Pin" },
          ],
          escalate: {
            model: "gemini-4-argon",
            effort: "High",
            action: "Pin",
            reason: "Raise to High for stretch or top-priority targets.",
          },
          skills: [
            {
              name: "ai-job-search",
              source: "MadsLorentzen/ai-job-search",
              status: "install",
              command: "npx skills add MadsLorentzen/ai-job-search",
              why: "Praised end-to-end job-application pack (~60k stars): scores role fit against your master profile, pairs a drafter + reviewer on CV/cover letter, and tracks status.",
            },
            {
              name: "job-description-analyzer + resume-tailor",
              source: "Paramchoudhary/ResumeSkills",
              status: "install",
              command: "npx skills add paramchoudhary/resumeskills",
              why: "Lightweight single-task alternative when you already have the posting open and want honest keyword mapping + gap analysis.",
            },
            {
              name: "avoid-ai-writing / no-ai-slop",
              source: "wshobson/agents · petergyang/no-ai-slop",
              status: "install",
              command: "npx skills add petergyang/no-ai-slop",
              why: "Minimum-effective-edit pass on cover letters so they never open or close with recognizable LLM clichés.",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "decisions",
          title: "Direction, priorities and comparing options",
          note: "Carbon gives clear, unpadded tradeoffs with low hallucination. Use Neon for a second angle.",
          steps: [
            { model: "gemini-4-carbon", effort: "High", action: "Pin" },
            { model: "grok-4.7", effort: "High", action: "Pin" },
          ],
          escalate: {
            model: "gemini-4-neon",
            effort: "High",
            action: "Pin",
            reason: "Fresh Neon High thread for a second angle.",
          },
          skills: [
            {
              name: "grill-me",
              source: "mattpocock/skills",
              status: "install",
              command: "npx skills add mattpocock/skills",
              why: "Works outside code too: challenges hidden assumptions, constraints, and reversal costs instead of giving a polite 'both options work' summary.",
            },
            {
              name: "canvas",
              source: "cursor · built-in",
              status: "ready",
              command: "Built-in Canvas skill",
              why: "Render weighted decision matrices, side-by-side offer/strategy scorecards, and sensitivity tables as a persistent artifact beside chat.",
            },
            {
              name: "doc-coauthoring",
              source: "anthropics/skills",
              status: "install",
              command: "npx skills add anthropics/skills --skill doc-coauthoring",
              why: "Turns messy option notes into a crisp decision memo or career/product strategy doc structured around explicit trade-offs.",
            },
          ] as SkillSuggestion[],
        },
      ],
    },
    {
      id: "prose",
      label: "Dramatic prose and creative writing",
      skillsNote:
        "Use narrative-architecture skills for plot/decisions and 'render, don't explain' skills for scenes. Run anti-slop skills in detect mode so they flag tells without flattening your own voice.",
      effort: [
        {
          level: "Low",
          when: "Almost never—creative work needs room to think.",
        },
        {
          level: "Normal",
          when: "Tightening a paragraph you already like, or light polish.",
        },
        {
          level: "High",
          when: "Default for brainstorming, drafting scenes, dialogue, and voice work.",
        },
        {
          level: "xHigh",
          when: "Usually skip. Prefer switching voice (Carbon / Muse) or Neon High for broken structure.",
        },
      ],
      tasks: [
        {
          id: "brainstorm-draft",
          title: "Brainstorm premise/character and draft scenes",
          note: "Start with Argon (#2 prose, half price). Try Muse Wonder when you want a non-Google voice.",
          steps: [
            { model: "gemini-4-argon", effort: "High", action: "Pin" },
            { model: "gemini-4-carbon", effort: "High", action: "Pin" },
            { model: "muse-wonder", effort: "High", action: "Pin" },
          ],
          skills: [
            {
              name: "human-narrative-craft (Fair & Rosa)",
              source: "hellocloudwebdev/human-narrative-craft",
              status: "install",
              command: "npx skills add hellocloudwebdev/human-narrative-craft",
              why: "Standout literary realism pack: Fair builds psychological/institutional stories around decision → constraint → consequence → unresolved remainder; Rosa builds temporal/memory-driven arcs.",
            },
            {
              name: "fiction-scene-writer / fiction-writing-prose",
              source: "SkillMedev/fiction-writers-room · alt-code-ai/agent",
              status: "install",
              command: "npx skills add SkillMedev/fiction-writers-room",
              why: "Enforces 'render, don't explain': goal–conflict–turn scene beats, physical sensory grounding, and subtext instead of named emotions.",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "dialogue-voice",
          title: "Dialogue, subtext, voice and rhythm revision",
          note: "Carbon is #1 on Arena Text for prose quality; Muse Wonder is a strong #4 alternate voice.",
          steps: [
            { model: "gemini-4-carbon", effort: "High", action: "Pin" },
            { model: "gemini-4-argon", effort: "High", action: "Pin" },
            { model: "muse-wonder", effort: "High", action: "Pin" },
          ],
          skills: [
            {
              name: "ghostwriter + manuscript-reviser",
              source: "SkillMedev/fiction-writers-room",
              status: "install",
              command: "npx skills add SkillMedev/fiction-writers-room",
              why: "Builds an explicit voice/rhythm profile from your own writing samples (ghostwriter) and checks POV slips, on-the-nose dialogue, and cadence (manuscript-reviser).",
            },
            {
              name: "no-ai-slop (detect mode)",
              source: "petergyang/no-ai-slop",
              status: "install",
              command: "npx skills add petergyang/no-ai-slop",
              why: "Use detect mode on literary prose: quotes dramatic fragments, colon reveals, em-dash tics, and fake-profound endings so you revise them in your own hand.",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "structure-tighten",
          title: "Story structure/pacing and tightening finished prose",
          note: "Use Normal for light polish; switch to Neon High when plot logic or act order is broken.",
          steps: [
            {
              model: "auto",
              effort: null,
              action: "Auto",
              suffix: "or Argon · Normal for tightening",
            },
            { model: "gemini-4-argon", effort: "Normal", action: "Pin", suffix: "tightening" },
            { model: "gemini-4-neon", effort: "High", action: "Pin", suffix: "structure" },
          ],
          skills: [
            {
              name: "novel-architect / story-structure-architect",
              source: "nawawwow/skills · SkillMedev/fiction-writers-room",
              status: "install",
              command: "npx skills add nawawwow/skills --skill novel-architect",
              why: "Audits act/beat pacing, saggy middles, Want-vs-Need character arcs, and Dwight Swain Scene & Sequel cause-and-effect chains.",
            },
            {
              name: "manuscript-reviser",
              source: "SkillMedev/fiction-writers-room",
              status: "install",
              command: "npx skills add SkillMedev/fiction-writers-room",
              why: "Dedicated second/third-draft pass for cutting dead weight, fixing dragging transitions, and checking setup/payoff continuity.",
            },
          ] as SkillSuggestion[],
        },
      ],
    },
    {
      id: "numbers",
      label: "Home economy, budgets, and numbers",
      skillsNote:
        "Golden rule for spreadsheet/finance skills: every calculated cell must be a live formula (=SUM, never hardcoded numbers computed in chat), with explicit check cells.",
      effort: [
        {
          level: "Low",
          when: "Copying totals you already checked into a clean table.",
        },
        {
          level: "Normal",
          when: "Cleaning or labelling figures you supply and trust.",
        },
        {
          level: "High",
          when: "Default for budget review, statement reconciliation, and option comparisons—ask it to show arithmetic.",
        },
        {
          level: "xHigh",
          when: "Tax or multi-year commitments after High is not enough; then re-check numbers in a fresh High thread.",
        },
      ],
      tasks: [
        {
          id: "budget-routine",
          title: "Clean/total figures and routine monthly budget review",
          note: "Always ask the model to show its arithmetic step by step.",
          steps: [
            { model: "auto", effort: null, action: "Auto" },
            { model: "gemini-4-hydrogen", effort: "High", action: "Pin" },
            { model: "grok-4.7", effort: "High", action: "Pin" },
          ],
          skills: [
            {
              name: "xlsx",
              source: "anthropics/skills",
              status: "install",
              command: "npx skills add anthropics/skills --skill xlsx",
              why: "Top-tested spreadsheet skill (9/10): writes dynamic Excel formulas instead of hardcoded numbers so you can paste new monthly rows cleanly.",
            },
            {
              name: "spending-review + zero-based-budget + subscription-audit",
              source: "openaccountant/skills",
              status: "install",
              command: "npx skills add openaccountant/skills",
              why: "Open-source personal-finance SKILL.md pack for monthly category variance, recurring-subscription audits, and lifestyle-creep detection.",
            },
            {
              name: "canvas",
              source: "cursor · built-in",
              status: "ready",
              command: "Built-in Canvas skill",
              why: "Builds interactive monthly spending breakdowns, category bars, and trend views beside chat.",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "reconcile",
          title: "Reconcile multiple bank / PDF statements",
          note: "Argon (4%) and Carbon (11%) have the lowest hallucination rates on document-heavy analysis.",
          steps: [
            { model: "gemini-4-argon", effort: "High", action: "Pin" },
            { model: "gemini-4-carbon", effort: "High", action: "Pin" },
            { model: "grok-4.7", effort: "High", action: "Pin" },
          ],
          skills: [
            {
              name: "pdf + xlsx",
              source: "anthropics/skills",
              status: "install",
              command: "npx skills add anthropics/skills",
              why: "Extracts tables cleanly from statement PDFs (pdf) and cross-checks opening/closing balances with live reconciliation formulas (xlsx).",
            },
            {
              name: "financial-services (reconciliation patterns)",
              source: "anthropics/financial-services",
              status: "install",
              command: "npx skills add anthropics/financial-services",
              why: "Official Anthropic finance workflows (~41k stars): enforces strict sign conventions, audit trails, and explicit variance/unmatched-row staging.",
            },
          ] as SkillSuggestion[],
        },
        {
          id: "long-commitments",
          title: "Loans, mortgage, insurance, tax and multi-year models",
          note: "Keep source rules in context. Cross-check final numbers in a fresh High thread.",
          steps: [
            { model: "gemini-4-neon", effort: "High", action: "Pin" },
            { model: "gemini-4-carbon", effort: "High", action: "Pin" },
          ],
          escalate: {
            model: "gemini-4-neon",
            effort: "xHigh",
            action: "Pin",
            reason: "xHigh for multi-year / tax complexity, then verify in a fresh High thread.",
          },
          skills: [
            {
              name: "xlsx + financial-analysis",
              source: "anthropics/skills · anthropics/financial-services",
              status: "install",
              command: "npx skills add anthropics/skills --skill xlsx",
              why: "Institutional modeling rules: isolated assumptions block, zero hardcoded outputs, section-by-section verification gates, and rate/term sensitivity tables.",
            },
            {
              name: "debt-payoff + insurance-audit + net-worth",
              source: "openaccountant/skills",
              status: "install",
              command: "npx skills add openaccountant/skills",
              why: "Structured household modeling checklists (avalanche vs snowball payoff, coverage gaps, multi-year net worth)—always verify local tax/contract rules.",
            },
            {
              name: "canvas",
              source: "cursor · built-in",
              status: "ready",
              command: "Built-in Canvas skill",
              why: "Compare fixed vs variable mortgage scenarios, amortization curves, and tax/after-cost timelines interactively beside chat.",
            },
          ] as SkillSuggestion[],
        },
      ],
    },
  ],
  reasoning: [
    {
      title: "Why the two-pool split drives the strategy",
      paras: [
        "Your legacy monthly plan gives two separate buckets every month—Included (Auto, Composer, Grok) and Other Models (Gemini, Muse, Claude)—and unused quota disappears at reset.",
        "Using only Included wastes frontier quality you already pay for in Other Models. Using only Other Models burns third-party allowance on routine edits and leaves Included idle.",
        "Rule of thumb: spend Included on volume, boilerplate, routine updates, executing finished specs, and UI code diffs. Spend Other Models (mainly Gemini 4) on thinking, specs, UX flows, hard bugs, prose you care about, and financial/document accuracy.",
      ],
    },
    {
      title: "Why Gemini 4 Neon (High) is the frontier pick—and Claude is skipped",
      paras: [
        "Per-token list price misleads; measured cost per completed task includes thinking tokens.",
        "Gemini 4 Neon (High) scores 60 AA Intel and leads Coding Agent (~58.6 at xHigh) at about $3.74/task at High. Opus 5.5 Max is ~59 / 58.2 at about $10.04/task (~2.7×). Sonnet 5.5 Max averages ~$10.02/task despite a cheaper list price. Fable 5.2 Max leads overall (~65) at ~$26.54/task (~7× Neon High).",
        "Skipping Claude on value matches both list prices and measured token spend.",
      ],
    },
    {
      title: "Why Argon and Carbon beat Neon for prose and documents",
      paras: [
        "On Arena Text, Carbon (#1, 1527) and Argon (#2, 1520) lead Neon (#3, 1512) and sit far above Grok 4.7 (#48).",
        "Argon ~4% and Carbon ~11% hallucination on AA-Omniscience vs ~50% on Opus 5.5—safer for statements, CVs, and policy PDFs.",
        "After Carbon’s intro discount ended (2026-12-01: $4/$20), Argon ($2/$10) is the default writing pin; Carbon is for final polish or blunt tradeoffs. Muse Wonder (#4 Arena Text) is the alternate non-Google voice with flat-rate 1M context.",
      ],
    },
    {
      title: "Why Composer 2.5 and Grok 4.7 stay central",
      paras: [
        "Composer 2.5 is a first-party agent model for tool calls and diffs. At $0.50/$2.50 in Included, it is the cheapest way to execute a finished spec.",
        "Grok 4.7 trails Gemini on general ranks but is strong on agentic knowledge work and lives in Included—keep it at High; xHigh is very token-heavy.",
        "Gemini 3.8 Flash looks cheap per token but can cost as much as Carbon per hard task while scoring far lower—use Hydrogen as the mid Gemini instead.",
      ],
    },
    {
      title: "Maintenance checklist",
      paras: [
        "When models or prices move: (1) Did anything beat Neon High’s score-per-dollar (~60 AA Intel / ~$3.74/task)? (2) Did GPT-6 / GPT-6.2 appear in your picker? (3) Did promo pricing expire or long-context rules change? (4) How are the two monthly pools pacing—promote Grok/Composer if Other is tight; use Neon/Argon more freely if Other has surplus at month-end.",
      ],
    },
  ],
  skillGuide: [
    {
      title: "Why skills change which model you need",
      paras: [
        "A model brings raw reasoning and prose voice; a SKILL.md brings repeatable process, domain checklists, deterministic linters, and file-handling scripts. A focused skill (like /spec, tdd, frontend-design, or xlsx) often lets Composer 2.5 or Argon match an unguided run on a much pricier model.",
        "Skills extend what the agent knows how to do; MCP servers (Linear, Nuxt UI, browser, Figma) give it live tools. Pair them rather than treating one as a substitute for the other.",
      ],
    },
    {
      title: "Context budget & the 'one builder + one reviewer' rule",
      paras: [
        "Every installed skill keeps ~50–100 tokens of metadata in context on every turn, and loads its full SKILL.md (typically 1–5k tokens) once triggered. Keep 5–15 high-use skills active rather than installing 100 overlapping packs.",
        "Never stack two opinionated direction-setters on the same job (e.g. frontend-design + taste-skill, or /spec + automatic superpowers hooks on the same repo)—they give conflicting instructions. Pair one builder skill with one narrow reviewer/linter (e.g. frontend-design + web-design-guidelines, or Argon + no-ai-slop).",
      ],
    },
    {
      title: "Security, install counts, and vetting (late-2026 lessons)",
      paras: [
        "Treat raw skills.sh install telemetry loosely—CLI telemetry omits plugin installs and can be gamed by tiny repos. Prefer named maintainers and audited repos: anthropics/skills, obra/superpowers, mattpocock/skills, vercel-labs/agent-skills, pbakaus/impeccable, addyosmani/agent-skills.",
        "Skills run with full agent permissions. A 2026 marketplace scan of 31k skills flagged issues in 26% (2.1× higher when bundling scripts). Prefer plain-Markdown skills when possible, and read any bundled Python/Node script before installing.",
      ],
    },
    {
      title: "Installing in Cursor",
      paras: [
        "Cursor reads project skills from .cursor/skills/ or .agents/skills/, user skills from ~/.cursor/skills/, and personal-store skills across workspaces. Most open skills install cleanly via npx skills add <owner/repo> --skill <name>.",
      ],
    },
  ],
};

type Page = "decide" | "rank";
type SortKey =
  | "default"
  | "name"
  | "pool"
  | "inputPrice"
  | "aaIntel"
  | "codingAgent"
  | "arenaText"
  | "aaTaskCost"
  | "valueScore"
  | "valueRole";

type ValueBasis = "intel" | "coding" | "arena";

/**
 * Soft floor on the cost denominator only (not on quality).
 * Stops $0.10 models from dominating Value, without zeroing mid-priced models like Grok.
 */
const VALUE_COST_FLOOR = 2;

const VALUE_BASIS_LABEL: Record<ValueBasis, string> = {
  intel: "AA Intel",
  coding: "Coding Agent",
  arena: "Arena Text",
};

const COLUMN_HELP: { key: string; title: string; body: string }[] = [
  {
    key: "valueScore",
    title: "Value score",
    body: `Value for money on this overview page: selected quality score (Intel, Coding, or Arena) ÷ blended list price (input + output÷3), with a $${VALUE_COST_FLOOR} minimum on the denominator so ultra-cheap models cannot runaway. No quality floor—Grok and other mid scores still count. Uses list price, not AA $/task (that column is separate; Grok’s $/task is high at xHigh because it is verbose).`,
  },
  {
    key: "pool",
    title: "Pool",
    body: "Billing bucket on your plan: included (Auto, Composer, Grok) vs 3rd-party allowance. Shown for context; this page is a general pick overview, not an included-vs-3rd-party strategy board.",
  },
  {
    key: "price",
    title: "$/1M in/out",
    body: "API list price in dollars per million input / output tokens at standard speed (Fast off). Sort by Input $ uses the input figure only.",
  },
  {
    key: "aaIntel",
    title: "AA Intel",
    body: "Artificial Analysis Intelligence Index v5 (0–100): knowledge work, coding, science, and general. Higher is better. When High and xHigh are listed, the High figure is used for Value.",
  },
  {
    key: "codingAgent",
    title: "Coding Agent",
    body: "Artificial Analysis Coding Agent Index v2.1: model + coding harness on hard repo/agent tasks. Higher is better.",
  },
  {
    key: "arenaText",
    title: "Arena Text",
    body: "Blind human preference rating for chat/writing. Higher Elo-like score is preferred more often.",
  },
  {
    key: "aaTaskCost",
    title: "AA $/task",
    body: "Measured average API spend per Artificial Analysis task (includes thinking tokens). Informative, but not the Value denominator—verbose models can look expensive here even when list $/1M is low.",
  },
  {
    key: "valueRole",
    title: "Value role",
    body: "Short note on where the model tends to fit when picking. Skip-list rows are models that are usually poor value for private work.",
  },
];

function formatPrice(model: any): string {
  if (model.priceLabel) return model.priceLabel;
  if (model.input == null) return "—";
  const fmt = (n: number) =>
    Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0$/, "").replace(/\.0$/, "");
  return `$${fmt(model.input)} / $${fmt(model.output)}`;
}

function qualityForBasis(model: any, basis: ValueBasis): number | null {
  if (basis === "intel") return model.intelNum ?? null;
  if (basis === "coding") return model.codingNum ?? null;
  return model.arenaNum ?? null;
}

function getValueScore(model: any, basis: ValueBasis): number | null {
  const quality = qualityForBasis(model, basis);
  if (quality == null) return null;
  if (model.input == null) return null;
  const blended = model.input + (model.output || 0) / 3;
  const cost = Math.max(blended, VALUE_COST_FLOOR);
  if (cost <= 0) return null;
  return Math.round((quality / cost) * 100) / 100;
}

function formatValue(score: number | null | undefined): string {
  if (score == null) return "—";
  return score.toFixed(2);
}

function NavButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  const theme = useHostTheme();
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e: { key: string; preventDefault: () => void }) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      style={{
        textAlign: "left",
        padding: "9px 10px",
        borderRadius: 8,
        cursor: "pointer",
        border: `1px solid ${active ? theme.accent.primary : "transparent"}`,
        background: active ? theme.fill.secondary : "transparent",
        color: theme.text.primary,
        fontSize: 13,
        lineHeight: 1.35,
      }}
    >
      {label}
    </div>
  );
}

function Badge({ children, tone }: { children: string; tone?: "accent" | "muted" | "warn" }) {
  const theme = useHostTheme();
  const bg =
    tone === "accent"
      ? theme.fill.secondary
      : tone === "warn"
        ? theme.fill.tertiary
        : theme.fill.tertiary;
  const border = tone === "accent" ? theme.accent.primary : theme.stroke.tertiary;
  const color = tone === "accent" ? theme.text.primary : theme.text.secondary;
  return (
    <span
      style={{
        display: "inline-block",
        fontSize: 11,
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
        padding: "3px 8px",
        borderRadius: 999,
        border: `1px solid ${border}`,
        background: bg,
        color,
      }}
    >
      {children}
    </span>
  );
}

function StepRow({
  rank,
  title,
  poolLabel,
  price,
  reason,
  escalate,
  thirdPartyMarked,
}: {
  rank: string;
  title: string;
  poolLabel: string;
  price: string;
  reason: string;
  escalate: boolean;
  thirdPartyMarked: boolean;
}) {
  const theme = useHostTheme();
  return (
    <div
      style={{
        border: `1px solid ${escalate ? theme.stroke.secondary : theme.stroke.tertiary}`,
        borderRadius: 8,
        padding: 12,
        background: escalate ? theme.fill.tertiary : theme.bg.editor,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          alignItems: "baseline",
          marginBottom: 6,
        }}
      >
        <span
          style={{
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontSize: 12,
            color: theme.text.tertiary,
            minWidth: 36,
          }}
        >
          {rank}
        </span>
        <span style={{ fontWeight: 600, fontSize: 15, color: theme.text.primary }}>
          {title}
        </span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 4 }}>
        <Badge tone={poolLabel === "included" ? "accent" : "muted"}>{poolLabel}</Badge>
        <Badge>{price}</Badge>
        {thirdPartyMarked ? <Badge tone="warn">3rd-party spend</Badge> : null}
      </div>
      <div style={{ color: theme.text.secondary, fontSize: 13, marginTop: 4 }}>{reason}</div>
    </div>
  );
}

function SkillRow({ skill }: { skill: SkillSuggestion }) {
  const theme = useHostTheme();
  return (
    <div
      style={{
        border: `1px solid ${theme.stroke.tertiary}`,
        borderRadius: 8,
        padding: 12,
        background: theme.bg.elevated,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          alignItems: "center",
          marginBottom: 6,
        }}
      >
        <span
          style={{
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontWeight: 600,
            fontSize: 14,
            color: theme.text.primary,
          }}
        >
          {skill.name}
        </span>
        {skill.status === "ready" ? <Badge tone="accent">in your setup</Badge> : null}
        <Badge>{skill.source}</Badge>
        {skill.command ? <Badge>{skill.command}</Badge> : null}
      </div>
      <div style={{ color: theme.text.secondary, fontSize: 13, lineHeight: 1.45 }}>
        {skill.why}
      </div>
    </div>
  );
}

export default function ModelSelectionWorkbook() {
  const theme = useHostTheme();
  const [page, setPage] = useCanvasState<Page>("page", "decide");
  const [workTypeId, setWorkTypeId] = useCanvasState("workTypeId", DATA.workTypes[0].id);
  const [taskId, setTaskId] = useCanvasState("taskId", DATA.workTypes[0].tasks[0].id);
  const [preferIncluded, setPreferIncluded] = useCanvasState("preferIncluded", false);
  const [poolFilter, setPoolFilter] = useCanvasState<"all" | "incl" | "other">("poolFilter", "all");
  const [showSkip, setShowSkip] = useCanvasState("showSkip", true);
  const [valueBasis, setValueBasis] = useCanvasState<ValueBasis>("valueBasis", "intel");
  const [sortKey, setSortKey] = useCanvasState<SortKey>("sortKey", "valueScore");
  const [sortDir, setSortDir] = useCanvasState<"asc" | "desc">("sortDir", "desc");

  const workType = DATA.workTypes.find((w: any) => w.id === workTypeId) || DATA.workTypes[0];
  const task = workType.tasks.find((t: any) => t.id === taskId) || workType.tasks[0];

  function selectWorkType(id: string) {
    const wt = DATA.workTypes.find((w: any) => w.id === id);
    if (!wt) return;
    setWorkTypeId(id);
    setTaskId(wt.tasks[0].id);
  }

  function buildSteps() {
    const steps = task.steps.map((s: any) => ({ ...s, kind: "step" }));
    if (task.escalate) steps.push({ ...task.escalate, kind: "escalate" });
    if (!preferIncluded) return steps;
    const incl: any[] = [];
    const other: any[] = [];
    steps.forEach((s: any) => {
      const model = DATA.models[s.model];
      if (model && model.pool === "incl") incl.push(s);
      else other.push(s);
    });
    return [...incl, ...other];
  }

  function onSort(key: SortKey) {
    if (sortKey === key) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      const ascDefault =
        key === "name" ||
        key === "pool" ||
        key === "valueRole" ||
        key === "inputPrice" ||
        key === "aaTaskCost";
      setSortDir(ascDefault ? "asc" : "desc");
    }
  }

  function sortMarker(key: SortKey) {
    if (sortKey !== key) return "";
    return sortDir === "asc" ? " ↑" : " ↓";
  }

  const rankedIds = (() => {
    const ids = DATA.rankOrder.filter((id: string) => {
      const m = DATA.models[id];
      if (!m) return false;
      if (m.skip && !showSkip) return false;
      return true;
    });
    if (sortKey === "default") return ids;
    const dir = sortDir === "asc" ? 1 : -1;
    return [...ids].sort((aId: string, bId: string) => {
      const a = DATA.models[aId];
      const b = DATA.models[bId];
      let av: any;
      let bv: any;
      switch (sortKey) {
        case "name":
          av = a.name.toLowerCase();
          bv = b.name.toLowerCase();
          break;
        case "pool":
          av = a.pool;
          bv = b.pool;
          break;
        case "inputPrice":
          av = a.input;
          bv = b.input;
          break;
        case "aaIntel":
          av = a.intelNum;
          bv = b.intelNum;
          break;
        case "codingAgent":
          av = a.codingNum;
          bv = b.codingNum;
          break;
        case "arenaText":
          av = a.arenaNum;
          bv = b.arenaNum;
          break;
        case "aaTaskCost":
          av = a.taskCostNum;
          bv = b.taskCostNum;
          break;
        case "valueScore":
          av = getValueScore(a, valueBasis);
          bv = getValueScore(b, valueBasis);
          break;
        case "valueRole":
          av = (a.valueRole || "").toLowerCase();
          bv = (b.valueRole || "").toLowerCase();
          break;
        default:
          return 0;
      }
      const aMissing = av == null || av === "";
      const bMissing = bv == null || bv === "";
      if (aMissing && bMissing) return 0;
      if (aMissing) return 1;
      if (bMissing) return -1;
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
      return String(av).localeCompare(String(bv)) * dir;
    });
  })();

  const steps = buildSteps();
  const taskSkills: SkillSuggestion[] = task.skills || [];

  return (
    <Stack gap={20}>
      <Stack gap={8}>
        <H1>AI Model Selection Workbook</H1>
        <Text tone="secondary" size="small">
          Updated {DATA.updated}. {DATA.assumptions.plan}{" "}
          <Text as="span" weight="semibold">
            incl.
          </Text>{" "}
          {DATA.assumptions.incl}{" "}
          <Text as="span" weight="semibold">
            3rd-party
          </Text>{" "}
          {DATA.assumptions.other} {DATA.assumptions.rules}
        </Text>
        <Row gap={8} wrap>
          <Pill active={page === "decide"} onClick={() => setPage("decide")}>
            Decide
          </Pill>
          <Pill active={page === "rank"} onClick={() => setPage("rank")}>
            Price vs rank
          </Pill>
        </Row>
      </Stack>

      {page === "decide" ? (
        <Stack gap={14}>
          <Callout tone="info" title="How to read this page">
            Left sidebar picks what you are looking up (work type and task)—that is navigation,
            not a model ranking. Priority order lists models to try 1 → 2, with Escalate only
            if earlier steps stall. Below that, Suggested skills pairs the task with vetted
            frontier SKILL.md workflows (badged when already in your Cursor setup vs installable
            via CLI).
          </Callout>

          <Grid columns="minmax(220px, 280px) 1fr" gap={16}>
            <div
              style={{
                border: `1px solid ${theme.stroke.tertiary}`,
                borderRadius: 10,
                padding: 14,
                background: theme.bg.elevated,
              }}
            >
              <Stack gap={12}>
                <Stack gap={6}>
                  <Text weight="semibold" size="small">
                    Work type
                  </Text>
                  <Stack gap={4}>
                    {DATA.workTypes.map((wt: any) => (
                      <NavButton
                        key={wt.id}
                        label={wt.label}
                        active={wt.id === workType.id}
                        onClick={() => selectWorkType(wt.id)}
                      />
                    ))}
                  </Stack>
                </Stack>
                <Divider />
                <Stack gap={6}>
                  <Text weight="semibold" size="small">
                    Task
                  </Text>
                  <Stack gap={4}>
                    {workType.tasks.map((t: any) => (
                      <NavButton
                        key={t.id}
                        label={t.title}
                        active={t.id === task.id}
                        onClick={() => setTaskId(t.id)}
                      />
                    ))}
                  </Stack>
                </Stack>
              </Stack>
            </div>

            <Stack gap={12}>
              <div
                style={{
                  border: `1px solid ${theme.stroke.tertiary}`,
                  borderRadius: 10,
                  padding: 14,
                  background: theme.bg.elevated,
                }}
              >
                <Stack gap={10}>
                  <Row gap={8} align="center" wrap>
                    <Text size="small" tone="secondary">
                      3rd-party model priority
                    </Text>
                    <Pill active={!preferIncluded} onClick={() => setPreferIncluded(false)}>
                      Best fit first
                    </Pill>
                    <Pill active={preferIncluded} onClick={() => setPreferIncluded(true)}>
                      Prefer included first
                    </Pill>
                  </Row>
                  <Text size="small" tone="secondary">
                    {preferIncluded
                      ? "Included models move to the front. 3rd-party steps stay listed and are marked."
                      : "Keep the recommended order (best fit for this task first)."}
                  </Text>
                  <Divider />
                  <Stack gap={4}>
                    <H2>Priority order</H2>
                    <Text size="small" tone="secondary">
                      Try the numbered steps in order. Escalate is optional—only after the
                      numbered options fail or the stakes are high enough.
                    </Text>
                    <Text tone="secondary">{task.note}</Text>
                  </Stack>
                  <Stack gap={8}>
                    {steps.map((step: any, index: number) => {
                      const model = DATA.models[step.model];
                      if (!model) return null;
                      const isEscalate = step.kind === "escalate";
                      const rank = isEscalate ? "Esc." : `${index + 1}.`;
                      const effort = step.effort
                        ? ` · ${step.effort}`
                        : model.hasEffort === false && model.id !== "auto"
                          ? " · no effort control"
                          : "";
                      const title =
                        step.action === "Auto" || model.id === "auto"
                          ? `Auto${effort}`
                          : `Pin ${model.name}${effort}`;
                      const suffix = step.suffix ? ` ${step.suffix}` : "";
                      return (
                        <StepRow
                          key={`${step.model}-${index}-${step.kind}`}
                          rank={rank}
                          title={`${title}${suffix}`}
                          poolLabel={model.pool === "incl" ? "included" : "3rd-party"}
                          price={formatPrice(model)}
                          reason={
                            step.reason ||
                            (isEscalate
                              ? "Escalate: use only after the numbered steps are not enough."
                              : "Priority step: try this before later numbers.")
                          }
                          escalate={isEscalate}
                          thirdPartyMarked={preferIncluded && model.pool === "other"}
                        />
                      );
                    })}
                  </Stack>
                </Stack>
              </div>

              {taskSkills.length > 0 ? (
                <Stack gap={10} style={{ paddingTop: 4 }}>
                  <Stack gap={4}>
                    <H2>Suggested skills for this task</H2>
                    <Text size="small" tone="secondary">
                      Frontier SKILL.md workflows commonly praised for this job. Pick one or two
                      that fit—avoid installing overlapping skills that compete on the same turn.
                    </Text>
                    {workType.skillsNote ? (
                      <Text size="small" tone="secondary">
                        {workType.skillsNote}
                      </Text>
                    ) : null}
                  </Stack>
                  <Stack gap={8}>
                    {taskSkills.map((skill) => (
                      <SkillRow key={skill.name} skill={skill} />
                    ))}
                  </Stack>
                </Stack>
              ) : null}

              <Divider />

              <Stack gap={8}>
                <H2>Effort for this work type</H2>
                <Table
                  headers={["Setting", "When to use"]}
                  rows={workType.effort.map((row: any) => [row.level, row.when])}
                  striped
                />
                <Text size="small" tone="secondary">
                  {DATA.neonCostFootnote}
                </Text>
              </Stack>

              <Divider />

              <CollapsibleSection title="Why these model choices">
                <Stack gap={12}>
                  {DATA.reasoning.map((block: any) => (
                    <Stack key={block.title} gap={6}>
                      <H3>{block.title}</H3>
                      {block.paras.map((p: string, i: number) => (
                        <Text key={i} size="small" tone="secondary">
                          {p}
                        </Text>
                      ))}
                    </Stack>
                  ))}
                </Stack>
              </CollapsibleSection>

              <CollapsibleSection title="Frontier skills: how to pick, combine, and vet">
                <Stack gap={12}>
                  {DATA.skillGuide.map((block: any) => (
                    <Stack key={block.title} gap={6}>
                      <H3>{block.title}</H3>
                      {block.paras.map((p: string, i: number) => (
                        <Text key={i} size="small" tone="secondary">
                          {p}
                        </Text>
                      ))}
                    </Stack>
                  ))}
                </Stack>
              </CollapsibleSection>
            </Stack>
          </Grid>
        </Stack>
      ) : (
        <Stack gap={14}>
          <Row gap={8} wrap>
            <Pill active={poolFilter === "all"} onClick={() => setPoolFilter("all")}>
              All pools
            </Pill>
            <Pill active={poolFilter === "incl"} onClick={() => setPoolFilter("incl")}>
              Included only
            </Pill>
            <Pill active={poolFilter === "other"} onClick={() => setPoolFilter("other")}>
              3rd-party only
            </Pill>
            <Pill active={showSkip} onClick={() => setShowSkip(!showSkip)}>
              {showSkip ? "Hide skip list" : "Show skip list"}
            </Pill>
          </Row>

          <Stack gap={6}>
            <Text size="small" tone="secondary">
              Value score basis
            </Text>
            <Row gap={8} wrap>
              {(
                [
                  ["intel", "Intel"],
                  ["coding", "Coding"],
                  ["arena", "Arena"],
                ] as [ValueBasis, string][]
              ).map(([key, label]) => (
                <Pill
                  key={key}
                  active={valueBasis === key}
                  onClick={() => {
                    setValueBasis(key);
                    setSortKey("valueScore");
                    setSortDir("desc");
                  }}
                >
                  {label}
                </Pill>
              ))}
            </Row>
            <Text size="small" tone="secondary">
              Value = {VALUE_BASIS_LABEL[valueBasis]} ÷ blended list $/1M (min $
              {VALUE_COST_FLOOR} in the denominator). This is a pick overview by
              value-for-money—not an included-vs-3rd-party board. Sort under the table. Rows
              prefixed with · are outside the pool filter.
            </Text>
          </Stack>

          <Table
            headers={[
              `Model${sortMarker("name")}`,
              `Pool${sortMarker("pool")}`,
              `$/1M${sortMarker("inputPrice")}`,
              `Value (${VALUE_BASIS_LABEL[valueBasis]})${sortMarker("valueScore")}`,
              `AA Intel${sortMarker("aaIntel")}`,
              `Coding${sortMarker("codingAgent")}`,
              `Arena${sortMarker("arenaText")}`,
              `$/task${sortMarker("aaTaskCost")}`,
              `Role${sortMarker("valueRole")}`,
            ]}
            rows={rankedIds.map((id: string) => {
              const m = DATA.models[id];
              const dim = poolFilter !== "all" && m.pool !== poolFilter;
              const cells = [
                `${m.name}${m.skip ? " (skip)" : ""}`,
                m.pool === "incl" ? "included" : "3rd-party",
                formatPrice(m),
                formatValue(getValueScore(m, valueBasis)),
                m.aaIntel || "—",
                m.codingAgent || "—",
                m.arenaText || "—",
                m.aaTaskCost || "—",
                m.valueRole || "",
              ];
              if (dim) cells[0] = `· ${cells[0]}`;
              return cells;
            })}
            striped
            stickyHeader
          />

          <Row gap={8} wrap>
            <Text size="small" tone="secondary">
              Sort by:
            </Text>
            {(
              [
                ["valueScore", "Value"],
                ["inputPrice", "Input $"],
                ["aaIntel", "AA Intel"],
                ["codingAgent", "Coding"],
                ["arenaText", "Arena"],
                ["aaTaskCost", "$/task"],
                ["name", "Name"],
                ["pool", "Pool"],
              ] as [SortKey, string][]
            ).map(([key, label]) => (
              <Pill key={key} active={sortKey === key} onClick={() => onSort(key)}>
                {label}
                {sortMarker(key)}
              </Pill>
            ))}
          </Row>

          <Text size="small" tone="secondary">
            {DATA.rankSources} Value = {VALUE_BASIS_LABEL[valueBasis]} ÷ max(blended list $/1M, $
            {VALUE_COST_FLOOR}). Example: Grok at ~$4 blended with Intel 35 scores above Neon at
            ~$8 blended with Intel 60, because it is not half as capable on that index.
          </Text>

          <CollapsibleSection title="What the columns mean">
            <Stack gap={8}>
              {COLUMN_HELP.map((c) => (
                <Stack key={c.key} gap={2}>
                  <Text weight="semibold">{c.title}</Text>
                  <Text size="small" tone="secondary">
                    {c.body}
                  </Text>
                </Stack>
              ))}
            </Stack>
          </CollapsibleSection>
        </Stack>
      )}
    </Stack>
  );
}
