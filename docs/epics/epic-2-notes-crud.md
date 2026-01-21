# Epic 2: Muistiinpanojen CRUD

**Epic ID**: E2
**Title**: Muistiinpanojen CRUD-toiminnot
**Status**: Ready

---

## Epic Goal

Mahdollistaa muistiinpanojen luominen, lukeminen, muokkaaminen ja poistaminen Markdown-tuella.

## Business Value

Tämä on sovelluksen ydinominaisuus - ilman CRUD-toimintoja sovellus on hyödytön. Markdown-tuki erottaa sovelluksen tavallisista muistilapuista.

## Acceptance Criteria

- Käyttäjä voi luoda uuden muistiinpanon
- Käyttäjä näkee listan omista muistiinpanoistaan
- Käyttäjä voi avata ja lukea muistiinpanon
- Käyttäjä voi muokata muistiinpanoa
- Käyttäjä voi poistaa muistiinpanon
- Markdown renderöityy oikein esikatselussa

## Stories

| Story ID | Title | Priority | Status |
|----------|-------|----------|--------|
| E2.S1 | Muistiinpanojen listaus ja luominen | High | Ready |
| E2.S2 | Muistiinpanon muokkaus ja poisto | High | Ready |
| E2.S3 | Markdown-editori ja esikatselu | High | Ready |

## Dependencies

- Epic 1 (Authentication) valmis
- Firestore security rules asetettu

## Technical Notes

- Muistiinpanot tallennetaan `/users/{userId}/notes/` collectioniin
- NotesContext hallinnoi notes statea
- react-markdown renderöintiin
