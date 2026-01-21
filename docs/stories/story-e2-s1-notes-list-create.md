# Story E2.S1: Muistiinpanojen listaus ja luominen

**Story ID**: E2.S1
**Epic**: E2 - Muistiinpanojen CRUD
**Status**: completed
**Completed**: 2026-01-20
**Implemented by**: Dev Agent with BMAD workflow

---

## User Story

**As a** logged-in user
**I want** to see my notes and create new ones
**So that** I can manage my notes collection

## Acceptance Criteria

### AC1: Muistiinpanojen listaus
- **Given** käyttäjä on dashboardilla
- **When** sivu latautuu
- **Then** käyttäjän muistiinpanot näytetään listana
- **And** jokaisesta näkyy otsikko ja luontipäivä
- **And** lista on järjestetty uusin ensin

### AC2: Tyhjä tila
- **Given** käyttäjällä ei ole muistiinpanoja
- **When** dashboard latautuu
- **Then** näytetään "Ei muistiinpanoja" -viesti
- **And** "Luo ensimmäinen muistiinpano" -nappi

### AC3: Uuden muistiinpanon luominen
- **Given** käyttäjä on dashboardilla
- **When** käyttäjä klikkaa "Uusi muistiinpano"
- **Then** uusi tyhjä muistiinpano luodaan
- **And** käyttäjä ohjataan muokkausnäkymään

### AC4: Reaaliaikainen päivitys
- **Given** muistiinpanoja on listattu
- **When** käyttäjä luo uuden muistiinpanon
- **Then** lista päivittyy automaattisesti (Firestore real-time)

## Tasks

- [x] Luo NotesContext (state, actions)
- [x] Toteuta getNotes Firestore-query
- [x] Toteuta createNote Firestore-add
- [x] Luo NoteList-komponentti
- [x] Luo NoteCard-komponentti
- [x] Lisää loading-tila
- [x] Lisää tyhjä tila UI
- [x] Lisää "Uusi muistiinpano" -nappi
- [x] Päivitä DashboardPage

## Dev Notes

### Firestore Query
```typescript
const notesRef = collection(db, `users/${userId}/notes`);
const q = query(notesRef, orderBy('createdAt', 'desc'));
onSnapshot(q, (snapshot) => { ... });
```

### Note Default Values
```typescript
{
  title: 'Untitled',
  content: '',
  folderId: null,
  tags: [],
  createdAt: serverTimestamp(),
  updatedAt: serverTimestamp()
}
```

## Definition of Done

- [x] Kaikki AC:t täyttyvät
- [x] Muistiinpanot näkyvät listana
- [x] Uusi muistiinpano voidaan luoda
- [x] Real-time päivitys toimii
