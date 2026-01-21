# Story E3.S3: Haku muistiinpanoista

**Story ID**: E3.S3
**Epic**: E3 - Organisointi
**Status**: completed
**Completed**: 2026-01-21
**Implemented by**: Dev Agent with BMAD workflow

---

## User Story

**As a** user
**I want** to search my notes by title or content
**So that** I can quickly find what I'm looking for

## Acceptance Criteria

### AC1: Hakukenttä
- **Given** käyttäjä on dashboardilla
- **When** sivu latautuu
- **Then** hakukenttä näkyy ylhäällä

### AC2: Haku otsikon perusteella
- **Given** käyttäjä kirjoittaa hakukenttään
- **When** hakutermi vastaa otsikkoa
- **Then** vastaavat muistiinpanot näytetään

### AC3: Haku sisällön perusteella
- **Given** käyttäjä kirjoittaa hakukenttään
- **When** hakutermi vastaa sisältöä
- **Then** vastaavat muistiinpanot näytetään

### AC4: Tyhjä hakutulos
- **Given** hakutermi ei vastaa mitään
- **When** haku suoritetaan
- **Then** "Ei tuloksia" -viesti näytetään

## Tasks

- [x] Luo SearchBar-komponentti
- [x] Toteuta hakufilteri NotesContextissa
- [x] Suodata muistiinpanot otsikon/sisällön mukaan
- [x] Lisää tyhjän tuloksen käsittely
- [x] Debounce haku (300ms)

## Definition of Done

- [x] Haku toimii otsikon perusteella
- [x] Haku toimii sisällön perusteella
- [x] UI reagoi reaaliajassa
