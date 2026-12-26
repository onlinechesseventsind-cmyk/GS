# The Past, Packed.

A hand-drawn, memory-first revision kit for **Chapter 01 — Introduction (Indian History)**, built from three photographed textbook pages. Every fact on the pages is packed into three visual note sheets, 21 memory hooks, and a 129-card flashcard deck.

## Run it

```bash
npm install
npm run dev        # local dev server (Vite)
npm run typecheck  # TypeScript only
npm run build      # typecheck + production bundle in dist/
npm run preview    # serve the production bundle
```

## The three views

| View | What it does |
| --- | --- |
| **Notes** | Three sheets: `Time & eras` (pages 1–2), `Periods & chronology` (page 3 + top of 2), `Sources` (page 3). Each ends with a last-look strip and a *Test this sheet* button that opens flashcards pre-filtered to that sheet. |
| **Memory Lab** | 21 Jim Kwik-style hooks — acronyms, sound-alike rules and ladders. Every letter/token has a plain-English explanation, plus a picture cue and a one-line “how to use it” loop. |
| **Flashcards** | 129 cards in five formats: recall, fill-blank, multiple choice, calculation and ordering. Rounds can be 10, 20 or all cards; fresh shuffle or revisit pile; progress is saved in `localStorage` (`past-packed-progress-v1`). |

## Day / Night mode

A single **Day / Night** switch sits in the sidebar on desktop and as a compact sun/moon switch in the mobile header. Night mode is a lamp-lit study desk — deep green-black paper, warm parchment ink, dark-tinted pastel cards and brighter accents — so every sheet, hook, flashcard format, modal and footer stays readable without becoming a plain black inversion.

- The choice is saved in `localStorage` (`past-packed-theme-v1`).
- Until you pick a side, the app follows your operating system's `prefers-color-scheme` and keeps tracking it live.
- A tiny script in `index.html` sets the theme before first paint, so night readers never see a cream flash (the browser `theme-color` meta follows too).
- Switching cross-fades for ~0.4 s, and the transition is skipped when `prefers-reduced-motion` is set.

## Project map

```
src/
├─ App.tsx                     view + note + "launch flashcards for chapter" state
├─ main.tsx                    fonts + global CSS entry
├─ types/study.ts              shared domain types (views, cards, chapters, guides)
├─ data/chapters.ts            chapter metadata used by navigation and setup
├─ lib/random.ts               shuffle helpers (stable for order cards)
├─ context/ProgressContext.tsx mastered / review / sessions persistence
├─ context/ThemeContext.tsx    day/night state, localStorage + OS preference, cross-fade
├─ styles/
│  ├─ tokens.css               colors, fonts, spacing, shadows (day + night palettes)
│  ├─ base.css                 reset, typography, paper background
│  ├─ ui.css                   buttons, pills, eyebrows, small components
│  └─ night.css                night-only component overrides, scoped to [data-theme='night']
├─ components/
│  ├─ icons/Icon.tsx           one inline SVG icon set
│  ├─ layout/                  AppShell, Sidebar, MobileHeader, TopBar, BrandMark, LabHero, ThemeToggle
│  └─ sketches/                hand-coded SVG illustrations (rope, ruler, still life, doodles)
└─ features/
   ├─ notes/
   │  ├─ NotesView.tsx         sheet masthead + tabs
   │  ├─ sheets/               TimeNotes, PeriodNotes, SourcesNotes
   │  ├─ components/           SheetHero, NoteBlock, StickyNote, LastLook, SourceTree
   │  ├─ data/                 eras.ts (18 eras + mnemonic groups), sourceTree.ts
   │  ├─ notes.css             imports the style partials below
   │  └─ styles/               shell.css, time.css, periods.css, sources.css, responsive.css
   ├─ memory/
   │  ├─ memoryGuides.ts       all 21 hooks as data
   │  ├─ MemoryView.tsx        lab hero, 3-pass loop, filters, guide grid
   │  ├─ GuideCard.tsx         expandable guide card
   │  └─ memory.css
   └─ flashcards/
      ├─ flashcardData.ts      all 129 cards as data
      ├─ flashcardUtils.ts     pools, round building, answer checking
      ├─ FlashcardsView.tsx    setup → session → summary state machine
      ├─ components/           CardsSetup, CardSession, RoundSummary, AnswerText
      └─ flashcards.css
```

## Where the content lives

- **Eras**: `src/features/notes/data/eras.ts` — the 18-row era ladder, grouped into three mnemonic clusters (`KSBJVS`, `KGBHH`, `KNCLSIR`).
- **Source tree**: `src/features/notes/data/sourceTree.ts` — the full literary classification and the three archaeological points.
- **Memory hooks**: `src/features/memory/memoryGuides.ts` — each guide carries its chapter, kind, hook, letter-by-letter decode, picture scene and mini story.
- **Flashcards**: `src/features/flashcards/flashcardData.ts` — built with tiny helpers (`recall`, `cloze`, `mcq`, `calc`, `order`), so a new card is a one-liner. Counts on the setup screen are derived, never hard-coded.

To add a flashcard, append a call inside the right chapter array (`timeCards`, `periodCards` or `sourceCards`). To add a memory hook, append to `MEMORY_GUIDES`; the Memory Lab filters and counts update on their own.

## Source quirks preserved as printed

These are kept exactly as they appear on the pages, even where they look unusual:

- Modern India 1757–1990, then Post-modern India 1991–till date.
- Medieval Period heading 647–1757, while its listed sub-periods end at 1707.
- Colonial stages 1757–1813, 1813–1858 and 1860–1947.
- Hazrat Muhammad’s life shown as 570–632 AD; the page-1 timeline uses a `0` divider between 1 BC and 1 AD.
- Ilahi era reckoned from 1556 AD but founded in 1584 AD and abolished in 1658 AD.
- Spellings such as Kalchuri, Nevari/Nepali, Raj Saka, Malawa and Krita.

Where the printed material is ambiguous (for example bipartite *Pre-Historic* running to 600 BC while tripartite *Pre-Historic* ends at 2500 BC), the notes state the printed range and flag the difference in a small source note.

## Browser support

Modern evergreen browsers. The styling is plain CSS with custom properties and `color-mix()`, with breakpoints audited from 1440 px down to 360 px (no horizontal overflow). Animations respect `prefers-reduced-motion`. Fonts (Fraunces, Manrope, Caveat, JetBrains Mono) are bundled locally via `@fontsource`, so the app works offline once built.
