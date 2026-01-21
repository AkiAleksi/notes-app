# Story E1.S2: Rekisteröityminen sähköpostilla

**Story ID**: E1.S2
**Epic**: E1 - Käyttäjäautentikointi
**Status**: completed
**Completed**: 2026-01-19
**Implemented by**: Dev Agent with BMAD workflow

---

## User Story

**As a** new user
**I want** to register with email and password
**So that** I can create an account and start using the app

## Acceptance Criteria

### AC1: Rekisteröitymislomake
- **Given** käyttäjä on kirjautumissivulla
- **When** käyttäjä klikkaa "Rekisteröidy"
- **Then** rekisteröitymislomake näytetään
- **And** lomakkeessa on kentät: sähköposti, salasana, salasanan vahvistus

### AC2: Validointi
- **Given** käyttäjä täyttää lomakkeen
- **When** sähköposti on virheellinen
- **Then** virheviesti näytetään
- **And** lomaketta ei lähetetä

### AC3: Rekisteröityminen onnistuu
- **Given** käyttäjä on täyttänyt validit tiedot
- **When** käyttäjä klikkaa "Luo tili"
- **Then** Firebase Auth luo tilin
- **And** käyttäjä kirjataan automaattisesti sisään
- **And** käyttäjä ohjataan dashboardille

### AC4: Virhekäsittely
- **Given** sähköposti on jo käytössä
- **When** käyttäjä yrittää rekisteröityä
- **Then** virheviesti näytetään ("Sähköposti on jo käytössä")

## Tasks

- [x] Luo RegisterForm-komponentti
- [x] Lisää kentät: email, password, confirmPassword
- [x] Lisää lomakkeen validointi
- [x] Toteuta createUserWithEmailAndPassword Firebase Authilla
- [x] Lisää loading-tila rekisteröinnin aikana
- [x] Lisää virhekäsittely Firebase-virheille
- [x] Päivitä AuthContext register-funktiolla
- [x] Lisää navigointi dashboardille onnistuneen rekisteröinnin jälkeen

## Dev Notes

### Firebase Auth Errors
- `auth/email-already-in-use` → "Sähköposti on jo käytössä"
- `auth/invalid-email` → "Virheellinen sähköpostiosoite"
- `auth/weak-password` → "Salasanan tulee olla vähintään 6 merkkiä"

### Form Validation
- Email: regex pattern
- Password: min 6 characters
- Confirm: must match password

## Definition of Done

- [x] Kaikki AC:t täyttyvät
- [x] Lomake on responsiivinen
- [x] Virheviestit ovat suomeksi
- [x] Loading-indikaattori näkyy
