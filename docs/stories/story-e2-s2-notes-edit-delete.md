# Story E2.S2: Muistiinpanon muokkaus ja poisto

**Story ID**: E2.S2
**Epic**: E2 - Muistiinpanojen CRUD
**Status**: completed
**Completed**: 2026-01-20
**Implemented by**: Dev Agent with BMAD workflow

---

## User Story

**As a** logged-in user
**I want** to edit and delete my notes
**So that** I can keep my notes up to date

## Acceptance Criteria

### AC1: Muistiinpanon avaaminen
- **Given** käyttäjä on dashboardilla
- **When** käyttäjä klikkaa muistiinpanoa
- **Then** muistiinpano avautuu muokkausnäkymässä
- **And** URL muuttuu `/note/:id`

### AC2: Muistiinpanon muokkaus
- **Given** muistiinpano on auki
- **When** käyttäjä muokkaa otsikkoa tai sisältöä
- **Then** muutokset tallentuvat automaattisesti (debounce)
- **And** "Tallennettu" -indikaattori näkyy

### AC3: Muistiinpanon poisto
- **Given** muistiinpano on auki
- **When** käyttäjä klikkaa "Poista"
- **Then** vahvistusmodali näytetään
- **And** vahvistuksen jälkeen muistiinpano poistetaan
- **And** käyttäjä ohjataan takaisin dashboardille

### AC4: Takaisin navigointi
- **Given** muistiinpano on auki
- **When** käyttäjä klikkaa "Takaisin"
- **Then** käyttäjä palaa dashboardille
- **And** muutokset ovat tallentuneet

## Tasks

- [x] Toteuta getNote-funktio (single doc)
- [x] Toteuta updateNote-funktio
- [x] Toteuta deleteNote-funktio
- [x] Luo NoteEditor-komponentti
- [x] Lisää auto-save (debounce 1s)
- [x] Luo NotePage
- [x] Lisää delete-vahvistusmodali
- [x] Lisää "Tallennettu" -indikaattori
- [x] Lisää takaisin-navigointi

## Dev Notes

### Auto-save Implementation
```typescript
const debouncedSave = useMemo(
  () => debounce((updates) => updateNote(noteId, updates), 1000),
  [noteId]
);
```

### Delete Confirmation
Käytä Modal-komponenttia: "Haluatko varmasti poistaa muistiinpanon?"

### Save Indicator States
- "Tallennetaan..." (saving)
- "Tallennettu" (saved)
- Fade out after 2s

## Definition of Done

- [x] Kaikki AC:t täyttyvät
- [x] Muistiinpano avautuu oikein
- [x] Auto-save toimii
- [x] Poisto toimii vahvistuksella
