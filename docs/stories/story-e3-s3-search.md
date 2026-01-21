# Story E3.S3: Haku muistiinpanoista

**Story ID**: E3.S3
**Epic**: E3 - Organisointi
**Status**: ready-for-dev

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

- [ ] Luo SearchBar-komponentti
- [ ] Toteuta hakufilteri NotesContextissa
- [ ] Suodata muistiinpanot otsikon/sisällön mukaan
- [ ] Lisää tyhjän tuloksen käsittely
- [ ] Debounce haku (300ms)

## Definition of Done

- [ ] Haku toimii otsikon perusteella
- [ ] Haku toimii sisällön perusteella
- [ ] UI reagoi reaaliajassa
