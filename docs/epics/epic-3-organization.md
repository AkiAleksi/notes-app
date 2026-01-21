# Epic 3: Organisointi (Kansiot & Tagit)

**Epic ID**: E3
**Title**: Muistiinpanojen organisointi
**Status**: Ready

---

## Epic Goal

Mahdollistaa muistiinpanojen organisointi kansioihin ja tageihin, sekä suodatus ja haku.

## Business Value

Kun muistiinpanojen määrä kasvaa, organisointi on välttämätöntä. Kansiot ja tagit auttavat löytämään tarvittavat muistiinpanot nopeasti.

## Acceptance Criteria

- Käyttäjä voi luoda kansioita
- Käyttäjä voi siirtää muistiinpanon kansioon
- Käyttäjä voi lisätä tageja muistiinpanoihin
- Käyttäjä voi suodattaa muistiinpanoja kansion mukaan
- Käyttäjä voi suodattaa muistiinpanoja tagin mukaan
- Käyttäjä voi hakea muistiinpanoja otsikon/sisällön perusteella

## Stories

| Story ID | Title | Priority | Status |
|----------|-------|----------|--------|
| E3.S1 | Kansioiden hallinta | Medium | Ready |
| E3.S2 | Tagit ja suodatus | Medium | Ready |
| E3.S3 | Haku muistiinpanoista | Medium | Ready |

## Dependencies

- Epic 2 (Notes CRUD) valmis

## Technical Notes

- Kansiot tallennetaan `/users/{userId}/folders/` collectioniin
- Tagit tallennetaan muistiinpanon tags-arrayssa
- FoldersContext hallinnoi folders statea
