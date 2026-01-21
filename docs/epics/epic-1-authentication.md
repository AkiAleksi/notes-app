# Epic 1: Käyttäjäautentikointi

**Epic ID**: E1
**Title**: Käyttäjäautentikointi
**Status**: Ready

---

## Epic Goal

Mahdollistaa käyttäjien turvallinen rekisteröityminen, kirjautuminen ja uloskirjautuminen sovelluksesta Firebase Auth -palvelun avulla.

## Business Value

Autentikointi on perusedellytys sovellukselle - ilman sitä käyttäjät eivät voi tallentaa henkilökohtaisia muistiinpanoja. Google Sign-In madaltaa rekisteröitymiskynnystä.

## Acceptance Criteria

- Käyttäjä voi rekisteröityä sähköpostilla ja salasanalla
- Käyttäjä voi kirjautua sisään olemassa olevalla tilillä
- Käyttäjä voi kirjautua Google-tilillä
- Käyttäjä voi kirjautua ulos
- Kirjautumattomat käyttäjät ohjataan kirjautumissivulle

## Stories

| Story ID | Title | Priority | Status |
|----------|-------|----------|--------|
| E1.S1 | Projektin alustus ja Firebase setup | High | Ready |
| E1.S2 | Rekisteröityminen sähköpostilla | High | Ready |
| E1.S3 | Kirjautuminen ja Google Sign-In | High | Ready |

## Dependencies

- Firebase projekti luotu Google Consolessa
- Firebase SDK asennettu

## Technical Notes

- Käytetään Firebase Auth SDK:ta
- AuthContext hallinnoi auth statea
- Protected routes React Routerilla
