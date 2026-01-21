# Story E3.S2: Tagit ja suodatus

**Story ID**: E3.S2
**Epic**: E3 - Organisointi
**Status**: ready-for-dev

---

## User Story

**As a** user
**I want** to add tags to my notes
**So that** I can categorize and filter them flexibly

## Acceptance Criteria

### AC1: Tagien lisääminen
- **Given** muistiinpano on auki
- **When** käyttäjä lisää tagin
- **Then** tagi tallentuu muistiinpanon tags-arrayyn
- **And** tagi näkyy muistiinpanon yhteydessä

### AC2: Tagien poistaminen
- **Given** muistiinpanolla on tageja
- **When** käyttäjä klikkaa tagin X-ikonia
- **Then** tagi poistetaan

### AC3: Suodatus tagin mukaan
- **Given** käyttäjä on dashboardilla
- **When** käyttäjä klikkaa tagia
- **Then** vain kyseisellä tagilla varustetut muistiinpanot näytetään

### AC4: Tagien näyttäminen listassa
- **Given** muistiinpanolistaus näytetään
- **Then** jokaisen muistiinpanon tagit näkyvät NoteCardissa

## Tasks

- [ ] Lisää tag input NoteEditoriin
- [ ] Toteuta tagien lisäys/poisto
- [ ] Näytä tagit NoteCardissa
- [ ] Toteuta suodatus tagin mukaan
- [ ] Kerää uniikit tagit sivupalkkiin

## Definition of Done

- [ ] Tageja voi lisätä ja poistaa
- [ ] Suodatus toimii
- [ ] Tagit näkyvät listassa
