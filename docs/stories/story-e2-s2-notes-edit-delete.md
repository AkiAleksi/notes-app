# Story E2.S2: Muistiinpanon muokkaus ja poisto

**Story ID**: E2.S2
**Epic**: E2 - Muistiinpanojen CRUD
**Status**: ready-for-dev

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

- [ ] Toteuta getNote-funktio (single doc)
- [ ] Toteuta updateNote-funktio
- [ ] Toteuta deleteNote-funktio
- [ ] Luo NoteEditor-komponentti
- [ ] Lisää auto-save (debounce 1s)
- [ ] Luo NotePage
- [ ] Lisää delete-vahvistusmodali
- [ ] Lisää "Tallennettu" -indikaattori
- [ ] Lisää takaisin-navigointi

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

- [ ] Kaikki AC:t täyttyvät
- [ ] Muistiinpano avautuu oikein
- [ ] Auto-save toimii
- [ ] Poisto toimii vahvistuksella
