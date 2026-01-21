# Story E1.S3: Kirjautuminen ja Google Sign-In

**Story ID**: E1.S3
**Epic**: E1 - Käyttäjäautentikointi
**Status**: completed
**Completed**: 2026-01-19
**Implemented by**: Dev Agent with BMAD workflow

---

## User Story

**As a** registered user
**I want** to log in with email/password or Google
**So that** I can access my notes

## Acceptance Criteria

### AC1: Kirjautumislomake
- **Given** käyttäjä on kirjautumissivulla
- **When** sivu latautuu
- **Then** kirjautumislomake näytetään
- **And** lomakkeessa on kentät: sähköposti, salasana

### AC2: Kirjautuminen sähköpostilla
- **Given** käyttäjä syöttää oikeat tiedot
- **When** käyttäjä klikkaa "Kirjaudu"
- **Then** käyttäjä kirjataan sisään
- **And** käyttäjä ohjataan dashboardille

### AC3: Google Sign-In
- **Given** käyttäjä on kirjautumissivulla
- **When** käyttäjä klikkaa "Kirjaudu Googlella"
- **Then** Google-popup aukeaa
- **And** onnistuneen kirjautumisen jälkeen käyttäjä ohjataan dashboardille

### AC4: Uloskirjautuminen
- **Given** käyttäjä on kirjautuneena
- **When** käyttäjä klikkaa "Kirjaudu ulos"
- **Then** käyttäjä kirjataan ulos
- **And** käyttäjä ohjataan kirjautumissivulle

### AC5: Virhekäsittely
- **Given** käyttäjä syöttää väärän salasanan
- **When** käyttäjä yrittää kirjautua
- **Then** virheviesti näytetään

## Tasks

- [x] Luo LoginForm-komponentti
- [x] Toteuta signInWithEmailAndPassword
- [x] Luo GoogleSignIn-komponentti
- [x] Toteuta signInWithPopup (Google)
- [x] Lisää logout-toiminto AuthContextiin
- [x] Lisää logout-nappi Headeriin
- [x] Lisää virhekäsittely
- [x] Testaa auth flow kokonaisuutena

## Dev Notes

### Firebase Auth Functions
```typescript
signInWithEmailAndPassword(auth, email, password)
signInWithPopup(auth, googleProvider)
signOut(auth)
```

### Google Provider Setup
```typescript
import { GoogleAuthProvider } from 'firebase/auth';
const googleProvider = new GoogleAuthProvider();
```

### Error Messages
- `auth/user-not-found` → "Käyttäjää ei löydy"
- `auth/wrong-password` → "Väärä salasana"
- `auth/too-many-requests` → "Liian monta yritystä"

## Definition of Done

- [x] Kaikki AC:t täyttyvät
- [x] Email login toimii
- [x] Google login toimii
- [x] Logout toimii
- [x] Virhekäsittely toimii
