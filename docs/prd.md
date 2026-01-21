# Product Requirements Document (PRD)

**Project**: NotesApp - Markdown Muistiinpanosovellus
**Author**: PM Agent (John)
**Date**: 2026-01-19
**Version**: 1.0

---

## 1. Executive Summary

NotesApp on moderni, Firebase-pohjainen muistiinpanosovellus, joka mahdollistaa käyttäjille Markdown-muotoisten muistiinpanojen luomisen, organisoinnin kansioihin ja tagien avulla. Sovellus toimii responsiivisesti sekä mobiilissa että desktopilla.

## 2. Problem Statement

### Käyttäjän ongelma
Käyttäjät tarvitsevat yksinkertaisen mutta tehokkaan tavan:
- Tallentaa muistiinpanoja pilveen turvallisesti
- Organisoida muistiinpanoja loogisiin kategorioihin
- Käyttää muistiinpanoja miltä tahansa laitteelta
- Muotoilla tekstiä Markdown-syntaksilla

### Nykyiset ratkaisut ja puutteet
- Paikalliset tekstitiedostot: ei synkronointia, ei organisointia
- Monimutkaiset sovellukset: liian paljon ominaisuuksia, jyrkkä oppimiskäyrä
- Ilmaiset muistilaput: ei Markdown-tukea, rajoitettu organisointi

## 3. Target Users

### Primary Persona: Tero Tekijä
- **Ikä**: 25-45
- **Ammatti**: Kehittäjä, opiskelija, tietotyöläinen
- **Tarpeet**:
  - Nopea muistiinpanojen kirjoitus
  - Markdown-formatointi koodinpätkille
  - Pääsy usealta laitteelta
- **Tekninen osaaminen**: Keskitaso tai korkeampi

### Secondary Persona: Maija Muistelija
- **Ikä**: 30-55
- **Ammatti**: Toimistotyöntekijä, yrittäjä
- **Tarpeet**:
  - Yksinkertainen käyttöliittymä
  - Luotettava tallennus
  - Haku muistiinpanoista

## 4. Product Goals & Success Metrics

### Goals
1. **G1**: Mahdollistaa muistiinpanojen CRUD-toiminnot
2. **G2**: Tarjota turvallinen autentikointi
3. **G3**: Organisoida muistiinpanot kansioilla ja tageilla
4. **G4**: Toimia responsiivisesti kaikilla laitteilla

### Success Metrics
| Metric | Target | Measurement |
|--------|--------|-------------|
| Rekisteröityneet käyttäjät | 100+ | Firebase Analytics |
| Luodut muistiinpanot | 500+ | Firestore count |
| Mobiili vs Desktop käyttö | 40/60% | Analytics |
| Sivun latausaika | <2s | Lighthouse |

## 5. Functional Requirements

### FR1: Käyttäjähallinta (Authentication)
- **FR1.1**: Rekisteröityminen sähköpostilla ja salasanalla
- **FR1.2**: Kirjautuminen sähköpostilla ja salasanalla
- **FR1.3**: Kirjautuminen Google-tilillä
- **FR1.4**: Uloskirjautuminen
- **FR1.5**: Salasanan palautus sähköpostilla

### FR2: Muistiinpanojen hallinta (Notes CRUD)
- **FR2.1**: Uuden muistiinpanon luominen
- **FR2.2**: Muistiinpanon lukeminen ja katselu
- **FR2.3**: Muistiinpanon muokkaaminen
- **FR2.4**: Muistiinpanon poistaminen
- **FR2.5**: Muistiinpanojen listaus
- **FR2.6**: Muistiinpanojen haku (otsikko/sisältö)

### FR3: Markdown-tuki
- **FR3.1**: Markdown-editori kirjoitusnäkymässä
- **FR3.2**: Live-esikatselu Markdown-renderöinnillä
- **FR3.3**: Tuetut elementit: otsikot, listat, koodilohkot, lihavointi, kursiivi, linkit

### FR4: Organisointi
- **FR4.1**: Kansioiden luominen
- **FR4.2**: Muistiinpanon siirtäminen kansioon
- **FR4.3**: Tagien lisääminen muistiinpanoihin
- **FR4.4**: Suodatus kansion tai tagin mukaan

## 6. Non-Functional Requirements

### NFR1: Suorituskyky
- Sivun lataus < 3 sekuntia
- API-vastaus < 500ms

### NFR2: Turvallisuus
- Firebase Security Rules käyttäjäkohtaiseen dataan
- HTTPS kaikessa liikenteessä
- Ei salasanojen tallennusta selväkielisenä

### NFR3: Käytettävyys
- Responsiivinen design (mobile-first)
- Toimii Chrome, Firefox, Safari selaimilla
- WCAG 2.1 AA -tason saavutettavuus

### NFR4: Luotettavuus
- 99% uptime (Firebase SLA)
- Automaattinen tallennus muokkauksissa

## 7. User Flows

### Flow 1: Uusi käyttäjä rekisteröityy ja luo ensimmäisen muistiinpanon
1. Käyttäjä avaa sovelluksen
2. Käyttäjä klikkaa "Rekisteröidy"
3. Käyttäjä syöttää sähköpostin ja salasanan
4. Järjestelmä luo tilin ja kirjaa käyttäjän sisään
5. Käyttäjä näkee tyhjän muistiinpanolistan
6. Käyttäjä klikkaa "Uusi muistiinpano"
7. Käyttäjä kirjoittaa otsikon ja sisällön
8. Käyttäjä tallentaa muistiinpanon
9. Muistiinpano näkyy listassa

### Flow 2: Käyttäjä organisoi muistiinpanoja
1. Käyttäjä luo uuden kansion "Työasiat"
2. Käyttäjä valitsee muistiinpanon
3. Käyttäjä siirtää muistiinpanon kansioon
4. Käyttäjä lisää tagin "tärkeä"
5. Käyttäjä suodattaa näkymän tagin mukaan

### Flow 3: Käyttäjä kirjautuu mobiililaitteella
1. Käyttäjä avaa sovelluksen puhelimella
2. Käyttäjä kirjautuu Google-tilillä
3. Käyttäjä näkee muistiinpanot mobiilioptimoituna
4. Käyttäjä muokkaa muistiinpanoa
5. Muutokset synkronoituvat automaattisesti

## 8. UI/UX Requirements

### Näkymät (Views)
1. **Landing/Auth Page**: Kirjautumis- ja rekisteröitymislomakkeet
2. **Dashboard**: Muistiinpanojen lista, kansiot, hakupalkki
3. **Note Editor**: Markdown-editori ja esikatselu vierekkäin/päällekkäin
4. **Settings** (optional): Käyttäjäasetukset

### Design Principles
- Minimalistinen ja selkeä
- Dark mode -tuki (nice-to-have)
- Nopea navigointi

## 9. Technical Constraints

- **Frontend**: React (Vite)
- **Backend**: Firebase (Auth, Firestore, Hosting)
- **Styling**: Tailwind CSS
- **Markdown**: react-markdown tai vastaava kirjasto
- **Deployment**: Firebase Hosting

## 10. Out of Scope (V1)

- Muistiinpanojen jakaminen muille käyttäjille
- Reaaliaikainen yhteismuokkaus
- Kuvien lataus muistiinpanoihin
- Offline-tuki
- Native mobiilisovellus
- Export PDF/Word

## 11. Risks & Mitigations

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Firebase kustannukset kasvavat | Medium | Low | Free tier riittää MVP:lle |
| Markdown-editori buginen | Medium | Medium | Käytä testattua kirjastoa |
| Mobiili-UX heikko | High | Medium | Mobile-first design |

## 12. Timeline & Milestones

| Milestone | Description | Target |
|-----------|-------------|--------|
| M1 | PRD & Architecture valmis | Day 1 |
| M2 | Epics & Stories shardattu | Day 1 |
| M3 | Auth + Basic CRUD toimii | Day 2 |
| M4 | Kansiot & Tagit toimii | Day 2 |
| M5 | UI viimeistelty & Deploy | Day 3 |

## 13. Appendix

### Data Model (High-level)
```
User
├── id: string
├── email: string
├── displayName: string
└── createdAt: timestamp

Note
├── id: string
├── userId: string
├── title: string
├── content: string (markdown)
├── folderId: string | null
├── tags: string[]
├── createdAt: timestamp
└── updatedAt: timestamp

Folder
├── id: string
├── userId: string
├── name: string
└── createdAt: timestamp
```

---

**Document Status**: APPROVED
**Next Step**: Architecture Design with Architect Agent
