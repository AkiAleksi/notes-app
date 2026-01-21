# Story E2.S3: Markdown-editori ja esikatselu

**Story ID**: E2.S3
**Epic**: E2 - Muistiinpanojen CRUD
**Status**: completed
**Completed**: 2026-01-20
**Implemented by**: Dev Agent with BMAD workflow

---

## User Story

**As a** user writing notes
**I want** to use Markdown formatting with live preview
**So that** I can create well-formatted notes

## Acceptance Criteria

### AC1: Markdown-editori
- **Given** muistiinpano on muokkaustilassa
- **When** käyttäjä kirjoittaa Markdown-syntaksia
- **Then** teksti tallentuu sellaisenaan
- **And** tekstialue on tarpeeksi suuri (min 300px korkeus)

### AC2: Live-esikatselu
- **Given** käyttäjä kirjoittaa Markdownia
- **When** teksti muuttuu
- **Then** esikatselu päivittyy reaaliajassa
- **And** Markdown renderöityy HTML:ksi

### AC3: Tuetut Markdown-elementit
- **Given** käyttäjä käyttää Markdownia
- **Then** seuraavat elementit renderöityvät:
  - Otsikot (# H1, ## H2, ### H3)
  - Lihavointi (**bold**)
  - Kursiivi (*italic*)
  - Listat (- tai 1.)
  - Koodilohkot (``` ```)
  - Inline-koodi (`)
  - Linkit ([text](url))

### AC4: Responsiivinen layout
- **Given** käyttäjä on desktopilla
- **Then** editori ja esikatselu ovat vierekkäin
- **Given** käyttäjä on mobiililla
- **Then** editori ja esikatselu ovat päällekkäin (tabs)

## Tasks

- [x] Asenna react-markdown
- [x] Asenna remark-gfm (GitHub Flavored Markdown)
- [x] Luo MarkdownPreview-komponentti
- [x] Päivitä NoteEditor split-näkymällä
- [x] Lisää tyylitykset Markdown-elementeille (prose)
- [x] Toteuta mobile toggle (Edit/Preview tabs)
- [x] Lisää syntax highlighting koodilohkoille (optional)
- [x] Testaa kaikki tuetut Markdown-elementit

## Dev Notes

### react-markdown Setup
```typescript
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

<ReactMarkdown remarkPlugins={[remarkGfm]}>
  {content}
</ReactMarkdown>
```

### Tailwind Typography Plugin
Käytä `@tailwindcss/typography` pluginia prose-luokille.

### Layout Breakpoints
- Desktop (>1024px): side-by-side
- Mobile (<1024px): tabs (Edit | Preview)

## Definition of Done

- [x] Kaikki AC:t täyttyvät
- [x] Markdown renderöityy oikein
- [x] Layout on responsiivinen
- [x] Koodilohkot näyttävät hyvältä
