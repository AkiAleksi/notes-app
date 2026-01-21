# Story E2.S3: Markdown-editori ja esikatselu

**Story ID**: E2.S3
**Epic**: E2 - Muistiinpanojen CRUD
**Status**: ready-for-dev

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

- [ ] Asenna react-markdown
- [ ] Asenna remark-gfm (GitHub Flavored Markdown)
- [ ] Luo MarkdownPreview-komponentti
- [ ] Päivitä NoteEditor split-näkymällä
- [ ] Lisää tyylitykset Markdown-elementeille (prose)
- [ ] Toteuta mobile toggle (Edit/Preview tabs)
- [ ] Lisää syntax highlighting koodilohkoille (optional)
- [ ] Testaa kaikki tuetut Markdown-elementit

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

- [ ] Kaikki AC:t täyttyvät
- [ ] Markdown renderöityy oikein
- [ ] Layout on responsiivinen
- [ ] Koodilohkot näyttävät hyvältä
