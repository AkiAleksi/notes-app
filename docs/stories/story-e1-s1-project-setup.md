# Story E1.S1: Projektin alustus ja Firebase setup

**Story ID**: E1.S1
**Epic**: E1 - Käyttäjäautentikointi
**Status**: ready-for-dev

---

## User Story

**As a** developer
**I want** the project structure and Firebase integration set up
**So that** I can start implementing features on a solid foundation

## Acceptance Criteria

### AC1: Projektirakenne
- **Given** tyhjä projektikansio
- **When** projekti on alustettu
- **Then** Vite + React + TypeScript projekti on luotu
- **And** Tailwind CSS on konfiguroitu
- **And** kansiorakenne vastaa arkkitehtuuridokumenttia

### AC2: Firebase-integraatio
- **Given** Firebase-projekti on luotu konsolissa
- **When** Firebase SDK on integroitu
- **Then** Firebase config on tallennettu lib/firebase.ts:ään
- **And** Auth ja Firestore ovat käytettävissä

### AC3: Routing
- **Given** projekti on alustettu
- **When** React Router on konfiguroitu
- **Then** navigointi toimii sivujen välillä
- **And** protected routes estävät pääsyn kirjautumattomilta

## Tasks

- [ ] Luo Vite + React + TypeScript projekti
- [ ] Asenna ja konfiguroi Tailwind CSS
- [ ] Luo kansiorakenne (components, contexts, hooks, pages, lib, types)
- [ ] Luo Firebase-projekti Google Consolessa
- [ ] Asenna Firebase SDK
- [ ] Luo lib/firebase.ts konfiguraatiolla
- [ ] Asenna React Router
- [ ] Luo perusreititys (/, /dashboard, /note/:id)
- [ ] Luo AuthContext placeholder
- [ ] Luo ProtectedRoute-komponentti
- [ ] Luo perussivut (AuthPage, DashboardPage, NotePage)
- [ ] Luo Layout-komponentti (Header, Sidebar)

## Dev Notes

### Dependencies
```
react-router-dom
firebase
react-markdown (later)
```

### Firebase Config
Luo .env.local tiedosto Firebase-avaimille

### File Structure Priority
1. lib/firebase.ts
2. contexts/AuthContext.tsx
3. App.tsx (routing)
4. components/layout/*

## Definition of Done

- [ ] Kaikki AC:t täyttyvät
- [ ] Koodi on TypeScript-tyypitetty
- [ ] `npm run dev` käynnistää sovelluksen
- [ ] Sivujen välillä voi navigoida
