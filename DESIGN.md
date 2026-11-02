# DESIGN.md

## Direction
- **Surface / Job**: Multi-Page B2B E-Commerce Fulfillment Platform & Warehouse Execution Portal (`winninghouse.id`) — *"Is PT Winning House real, operationally capable for my SKU category, and genuinely cheaper than running my own warehouse or conventional 3PL?"*
- **Feel in 3 words**: Architectural, Isometric, Precision-Engineered.
- **References**:
  - `design/ref-winninghouse-mood.jpg` ("DockSync — Warehouse Execution") — Primary mood & layout anchor: cool stone `#F6F6F7` canvas, floating `#FFFFFF` stadium pill header with `/` Vermilion slash prefixes, monumental full-bleed uppercase display word (`FULFILLMENT`), 3-column bento around a 3D isometric Cinema4D/Octane logistics centerpiece, dark `#121316` obsidian command blocks, and Safety Vermilion `#ED553E` / `#C83E2B` accents.
  - `design/refs/www.flexport.com` — Transfers: hairline `1px` architectural data bento for the `>58%` (`Rp 6.400.000/bln`) savings simulation, giant tabular numerals, and 5-stage operational spine.
  - `design/refs/www.stord.com` — Transfers: split typographic hero + category-specific handling proof (*Skincare & Body Care*, *Susu & Pangan Fungsional FEFO*, *Herbal & Botol Cair*).
  - `design/refs/www.shipbob.com` — Transfers: marketplace integration bar (*Shopee, TikTok Shop, Tokopedia, Lazada, Shopify, WooCommerce*) and interactive volume calculator UX.
  - `design/refs/getbyrd.com-en` — Transfers: numbered vertical operational spine (`01` to `05`) from Inbound QC to RTO Return Management.
- **Multi-Page Architecture (8 Static Routes)**:
  1. `/` — **Home (`index.astro`)**: DockSync Hero (`FULFILLMENT` banner + 3-column isometric bento), 9-Brand Portfolio & Category Handling, Problem vs Solution Matrix, 5-Stage WMS Workflow, All-In Pricing Simulator, Dual Hub Network, 4-Step Onboarding & FAQ, and WhatsApp Brief Builder.
  2. `/layanan/` — **Layanan End-to-End & Sistem WMS (`layanan.astro`)**: `OPERATIONS` banner, 3D isometric WMS order sync centerpiece, 5-stage operational deep-dive with system checkpoints, 4-layer packaging engineering schematic, and 4-step onboarding SOP.
  3. `/harga/` — **Skema Harga All-In & Kalkulator Penghematan (`harga.astro`)**: `ALL-IN PRICE` banner, 4 Jaminan `Rp 0` cards, interactive monthly volume simulator (`1.500 paket/bulan` default → hemat `Rp 6.400.000/bulan`), 5-row comparison matrix, and 4 gratis packaging materials.
  4. `/gudang/` — **Jaringan Gudang Dual Hub Jakarta & Surabaya (`gudang/index.astro`)**: `DUAL HUB` banner, West–East distribution schematic, Hub Jakarta & Hub Surabaya comparison, and 6-corridor Indonesia transit SLA matrix.
  5. `/gudang/jakarta-timur/` — **Hub Jakarta Timur (`gudang/jakarta-timur.astro`)**: `HUB JAKARTA` banner, Central Cakung Business Park Blok L16 & G2-56 technical specs, courier cut-off schedule, and Jabodetabek/Jabar/Sumatera coverage.
  6. `/gudang/surabaya-sidoarjo/` — **Hub Surabaya – Sidoarjo (`gudang/surabaya-sidoarjo.astro`)**: `HUB SURABAYA` banner, Pergudangan Ramajaya No 3 By Pass Juanda technical specs, courier cut-off schedule, and Jatim/Bali/Kalimantan/Sulawesi coverage.
  7. `/klien/` — **Portofolio 9 Brand & Studi Kasus Kategori (`klien.astro`)**: `PORTFOLIO` banner, interactive category handling filter, and full 9-brand audit matrix (challenge, protocol, impact).
  8. `/tentang/` — **Tentang PT Winning House Fulfillment Indonesia (`tentang.astro`)**: `WINNING HOUSE` banner, company profile, Vision & 4 Missions, 3 Core Values (*Flexible, Communicative, No Extra Cost*), and official legal/contact ledger.
- **Composition Contract**:
  - `C1`: DockSync Hero on `#F6F6F7` — centered floating `#FFFFFF` stadium pill navigation, asymmetric headline + value proposition row, monumental edge-to-edge uppercase display word (`FULFILLMENT`), and 12-column 3-card bento (`3 cols` Left Dark Telemetry Card + `6 cols` Center 3D Isometric Warehouse Hub Card + `3 cols` Right Dark WMS Sync & `Rp 0` Guarantees Card).
  - `C2`: Architectural hairline grid (`1px solid var(--border-subtle)`) and `16px–20px` bento cards—single container level, zero nested `card-in-card`.
  - `C3`: Alternating canvas rhythm (`#F6F6F7` Stone ↔ `#FFFFFF` Pure Card Surface ↔ `#121316` Deep Obsidian) without horizontal `<hr>` dividers between sections.
- **Photo & Asset Style**: Custom 3D isometric Cinema4D/Octane matte-clay & safety-vermilion renders (`iso-hero-warehouse-network.webp`, `iso-wms-order-sync.webp`, `iso-packaging-protection.webp`) + 4500K studio category staging `.webp` assets (`category-skincare-bodycare.webp`, `category-nutrition-fefo.webp`, `category-herbal-protection.webp`) + inline technical SVGs.
- **Motion Profile**: Subtle (`150ms–200ms cubic-bezier(0.22, 1, 0.36, 1)` on tab switches and live calculator updates; instant under `prefers-reduced-motion: reduce`).
- **3 "Won't Do" Rules**:
  1. Never use `Sparkles` icons, decorative gradient blobs, or stock photos of cargo airplanes/ships.
  2. Never place WhatsApp links in the header, hero, sticky bar, or floating widget; never use `#25D366` green buttons (strictly 1 brand-accent WhatsApp CTA in `#konsultasi`).
  3. Never nest bordered cards inside bordered cards (`card-in-card`) or invent unverified metrics outside the Master Document.

## Tokens

### Colour
- `--bg-canvas`: `#F6F6F7` (Cool Alabaster Stone — primary page background)
- `--bg-surface`: `#FFFFFF` (Pure Architectural White — elevated bento cards & pill nav)
- `--bg-muted`: `#ECECEE` (Soft Industrial Grey — secondary cells & table headers)
- `--bg-obsidian`: `#121316` (Deep Supply-Chain Obsidian — dark command cards & Dual Hub section)
- `--bg-obsidian-elevated`: `#1B1D22` (Dark Surface Cell)
- `--text-primary`: `#121316` (Contrast `16.8:1` on `#F6F6F7`, `18.5:1` on `#FFFFFF`)
- `--text-secondary`: `#52555E` (Contrast `6.8:1` on `#F6F6F7`, `7.5:1` on `#FFFFFF`)
- `--text-muted`: `#686B75` (Contrast `4.7:1` on `#F6F6F7`, `5.2:1` on `#FFFFFF` — passes AA)
- `--text-on-dark`: `#F6F6F7` (Contrast `16.8:1` on `#121316`)
- `--text-on-dark-muted`: `#9EA2AE` (Contrast `7.4:1` on `#121316`)
- `--accent-primary`: `#C83E2B` (Deep Vermilion — Contrast `5.3:1` on `#FFFFFF` for AA text & buttons)
- `--accent-bright`: `#ED553E` (Safety Vermilion — DockSync brand accent, badges & highlights on dark `#121316`)
- `--accent-hover`: `#A93221` (Dark Vermilion Hover — Contrast `6.9:1` on `#FFFFFF`)
- `--accent-tint`: `#FDF0ED` (Soft Vermilion Tint Surface)
- `--semantic-free-text`: `#065F46` (Emerald Ink — Contrast `7.8:1` on `#ECFDF5`)
- `--semantic-free-bg`: `#ECFDF5` (Emerald Surface Tint for `Rp 0 (GRATIS)` badges)
- `--border-subtle`: `#E2E3E7` (`1px` structural hairline)
- `--border-strong`: `#C8CAD0` (Interactive input border)

### Type
- **Families (Max 2)**:
  - `--font-sans`: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
  - `--font-mono`: `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace` (with `font-variant-numeric: tabular-nums`)
- **Scale**:
  - `--text-banner` (Monumental Display Banner Word): `clamp(3.25rem, 11.5vw, 10.25rem)` · line-height `0.88` · letter-spacing `-0.045em` · weight `800` · uppercase
  - `--text-display` (H1): `clamp(2rem, 3.2vw + 0.85rem, 3.15rem)` · line-height `1.1` · letter-spacing `-0.025em` · weight `700`
  - `--text-h2` (Section Title): `clamp(1.625rem, 2.2vw + 0.75rem, 2.35rem)` · line-height `1.16` · letter-spacing `-0.02em` · weight `700`
  - `--text-h3` (Sub-heading): `clamp(1.125rem, 1vw + 0.75rem, 1.375rem)` · line-height `1.32` · weight `600`
  - `--text-body-lg` (Lead Paragraph): `1.125rem` (`18px`) · line-height `1.65` · max-width `65ch`
  - `--text-body` (Standard Copy): `1rem` (`16px`) · line-height `1.65` · max-width `68ch`
  - `--text-sm` (Table Cells / Secondary Info): `0.875rem` (`14px`) · line-height `1.5`
  - `--text-mono-kpi` (Financial / Savings Numerals): `clamp(1.75rem, 2.5vw + 0.5rem, 2.5rem)` · `--font-mono` · weight `700`
  - `--text-mono-label` (Step Indices / Eyebrows / Badges): `0.75rem` (`12px`) · `--font-mono` · uppercase · letter-spacing `0.06em` · weight `600`

### Radius
- `--radius-xs`: `6px` (Technical tags, status indicators)
- `--radius-sm`: `10px` (Buttons, form inputs, select controls)
- `--radius-md`: `16px` (Architectural bento cards, image frames, comparison tables)
- `--radius-pill`: `9999px` (Floating DockSync stadium navigation pill)

### Spacing
- **Base unit**: `8px` (`0.5rem`)
- **Scale**: `4px` (`0.25rem`), `8px` (`0.5rem`), `12px` (`0.75rem`), `16px` (`1rem`), `24px` (`1.5rem`), `32px` (`2rem`), `48px` (`3rem`), `64px` (`4rem`), `96px` (`6rem`)
- **Section Vertical Rhythm**: `64px` (`4rem`) on mobile (`360px`), `96px` (`6rem`) on desktop (`1440px`)
- **Container Max-Width**: `1280px` with `20px` horizontal padding on mobile, `32px` on tablet/desktop

### Motion
- **Durations**: `150ms` for hover/focus state transitions and calculator updates; `200ms` for tab panel swaps.
- **Easing**: `cubic-bezier(0.22, 1, 0.36, 1)` (smooth out-quint, never `ease-in` or `transition: all`).
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` sets all transition and animation durations to `0.01ms` and disables smooth scroll.

## Allow
allow: duplicate-href — Header navigation links, section deep-dive links, and footer quick-navigation links intentionally point to the same multi-page routes (/layanan/, /harga/, /gudang/, /klien/, /tentang/) for cross-page discoverability.
allow: section-count — Homepage intentionally presents the complete 8-section executive overview of the Master Document alongside dedicated multi-page routes.
