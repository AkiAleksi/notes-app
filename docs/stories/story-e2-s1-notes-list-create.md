# Story E2.S1: Muistiinpanojen listaus ja luominen

**Story ID**: E2.S1
**Epic**: E2 - Muistiinpanojen CRUD
**Status**: ready-for-dev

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

- [ ] Luo NotesContext (state, actions)
- [ ] Toteuta getNotes Firestore-query
- [ ] Toteuta createNote Firestore-add
- [ ] Luo NoteList-komponentti
- [ ] Luo NoteCard-komponentti
- [ ] Lisää loading-tila
- [ ] Lisää tyhjä tila UI
- [ ] Lisää "Uusi muistiinpano" -nappi
- [ ] Päivitä DashboardPage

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

- [ ] Kaikki AC:t täyttyvät
- [ ] Muistiinpanot näkyvät listana
- [ ] Uusi muistiinpano voidaan luoda
- [ ] Real-time päivitys toimii
