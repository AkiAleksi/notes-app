# Story E3.S1: Kansioiden hallinta

**Story ID**: E3.S1
**Epic**: E3 - Organisointi
**Status**: completed
**Completed**: 2026-01-21
**Implemented by**: Dev Agent with BMAD workflow

---

## User Story

**As a** user with many notes
**I want** to organize notes into folders
**So that** I can find them more easily

## Acceptance Criteria

### AC1: Kansioiden listaus
- **Given** käyttäjä on dashboardilla
- **When** sivu latautuu
- **Then** kansiot näkyvät sivupalkissa
- **And** "Kaikki muistiinpanot" näkyy oletuksena

### AC2: Kansion luominen
- **Given** käyttäjä on dashboardilla
- **When** käyttäjä klikkaa "Uusi kansio"
- **Then** kansion nimi kysytään
- **And** kansio luodaan Firestoreen

### AC3: Muistiinpanon siirtäminen kansioon
- **Given** muistiinpano on auki
- **When** käyttäjä valitsee kansion dropdownista
- **Then** muistiinpanon folderId päivittyy

### AC4: Suodatus kansion mukaan
- **Given** käyttäjä klikkaa kansiota sivupalkissa
- **When** kansio valitaan
- **Then** vain kyseisen kansion muistiinpanot näytetään

### AC5: Kansion poisto
- **Given** käyttäjä haluaa poistaa kansion
- **When** käyttäjä klikkaa poista-ikonia
- **Then** kansio poistetaan
- **And** muistiinpanojen folderId nollataan

## Tasks

- [x] Luo FoldersContext
- [x] Toteuta getFolders, createFolder, deleteFolder
- [x] Luo FolderList-komponentti sivupalkkiin
- [x] Lisää folder dropdown NoteEditoriin
- [x] Toteuta suodatus kansion mukaan
- [x] Lisää kansion poisto vahvistuksella

## Definition of Done

- [x] Kaikki AC:t täyttyvät
- [x] Kansiot toimivat CRUD:lla
- [x] Suodatus toimii
