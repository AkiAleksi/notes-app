# Story E3.S2: Tagit ja suodatus

**Story ID**: E3.S2
**Epic**: E3 - Organisointi
**Status**: completed
**Completed**: 2026-01-21
**Implemented by**: Dev Agent with BMAD workflow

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

- [x] Lisää tag input NoteEditoriin
- [x] Toteuta tagien lisäys/poisto
- [x] Näytä tagit NoteCardissa
- [x] Toteuta suodatus tagin mukaan
- [x] Kerää uniikit tagit sivupalkkiin

## Definition of Done

- [x] Tageja voi lisätä ja poistaa
- [x] Suodatus toimii
- [x] Tagit näkyvät listassa
