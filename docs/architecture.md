# Architecture Document

**Project**: NotesApp - Markdown Muistiinpanosovellus
**Author**: Architect Agent (Winston)
**Date**: 2026-01-19
**Version**: 1.0

---

## 1. Architecture Overview

NotesApp käyttää modernia serverless-arkkitehtuuria, jossa Firebase toimii backend-alustana. Frontend on React-pohjainen SPA (Single Page Application), joka kommunikoi suoraan Firebasen kanssa.

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              React Application (Vite)                │   │
│  │  ┌───────────┬───────────┬───────────┬───────────┐  │   │
│  │  │   Auth    │  Notes    │  Folders  │    UI     │  │   │
│  │  │  Context  │  Context  │  Context  │Components │  │   │
│  │  └───────────┴───────────┴───────────┴───────────┘  │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                       FIREBASE                               │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐   │
│  │  Firebase     │  │   Firestore   │  │   Firebase    │   │
│  │  Auth         │  │   Database    │  │   Hosting     │   │
│  └───────────────┘  └───────────────┘  └───────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## 2. Technology Stack

### Frontend
| Technology | Purpose | Rationale |
|------------|---------|-----------|
| **React 18** | UI Framework | Komponenttipohjainen, laaja ekosysteemi |
| **Vite** | Build Tool | Nopea kehitysympäristö, ES modules |
| **TypeScript** | Type Safety | Vähentää bugeja, parantaa DX |
| **Tailwind CSS** | Styling | Utility-first, nopea kehitys |
| **React Router** | Routing | SPA-navigointi |
| **react-markdown** | Markdown Rendering | Luotettava, aktiivisesti ylläpidetty |

### Backend (Firebase)
| Service | Purpose | Rationale |
|---------|---------|-----------|
| **Firebase Auth** | Authentication | Helppo integrointi, Google Sign-In |
| **Firestore** | Database | NoSQL, reaaliaikaisuus, skaalautuvuus |
| **Firebase Hosting** | Deployment | CDN, HTTPS, helppo deploy |

## 3. Project Structure

```
notes-app/
├── docs/
│   ├── prd.md
│   ├── architecture.md
│   ├── epics/
│   └── stories/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── RegisterForm.tsx
│   │   │   └── GoogleSignIn.tsx
│   │   ├── notes/
│   │   │   ├── NoteList.tsx
│   │   │   ├── NoteCard.tsx
│   │   │   ├── NoteEditor.tsx
│   │   │   └── MarkdownPreview.tsx
│   │   ├── folders/
│   │   │   ├── FolderList.tsx
│   │   │   └── FolderItem.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Layout.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Input.tsx
│   │       ├── Modal.tsx
│   │       └── SearchBar.tsx
│   ├── contexts/
│   │   ├── AuthContext.tsx
│   │   ├── NotesContext.tsx
│   │   └── FoldersContext.tsx
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useNotes.ts
│   │   └── useFolders.ts
│   ├── lib/
│   │   └── firebase.ts
│   ├── pages/
│   │   ├── AuthPage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── NotePage.tsx
│   │   └── SettingsPage.tsx
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── firebase.json
├── firestore.rules
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

## 4. Data Architecture

### Firestore Collections

```
/users/{userId}
  - email: string
  - displayName: string
  - createdAt: timestamp

/users/{userId}/notes/{noteId}
  - title: string
  - content: string
  - folderId: string | null
  - tags: string[]
  - createdAt: timestamp
  - updatedAt: timestamp

/users/{userId}/folders/{folderId}
  - name: string
  - createdAt: timestamp
```

### TypeScript Interfaces

```typescript
interface User {
  id: string;
  email: string;
  displayName: string | null;
  createdAt: Date;
}

interface Note {
  id: string;
  title: string;
  content: string;
  folderId: string | null;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

interface Folder {
  id: string;
  name: string;
  createdAt: Date;
}
```

## 5. Security Architecture

### Firebase Security Rules (Firestore)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;

      match /notes/{noteId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }

      match /folders/{folderId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

### Authentication Flow

```
1. User enters credentials
2. Firebase Auth validates
3. Auth state changes → AuthContext updates
4. Protected routes check auth state
5. Firestore queries include userId filter
```

## 6. Component Architecture

### State Management

```
┌─────────────────────────────────────────┐
│           AuthContext                    │
│  - user: User | null                    │
│  - loading: boolean                     │
│  - login(), logout(), register()        │
└─────────────────────────────────────────┘
                    │
    ┌───────────────┴───────────────┐
    ▼                               ▼
┌───────────────────┐   ┌───────────────────┐
│   NotesContext    │   │  FoldersContext   │
│  - notes: Note[]  │   │  - folders: []    │
│  - addNote()      │   │  - addFolder()    │
│  - updateNote()   │   │  - deleteFolder() │
│  - deleteNote()   │   │                   │
└───────────────────┘   └───────────────────┘
```

### Routing Structure

| Path | Component | Auth Required |
|------|-----------|---------------|
| `/` | AuthPage | No |
| `/dashboard` | DashboardPage | Yes |
| `/note/:id` | NotePage | Yes |
| `/settings` | SettingsPage | Yes |

## 7. API Design (Firebase SDK)

### Notes Operations

```typescript
// Create
const createNote = async (note: Omit<Note, 'id'>) => {
  const docRef = await addDoc(
    collection(db, `users/${userId}/notes`),
    { ...note, createdAt: serverTimestamp(), updatedAt: serverTimestamp() }
  );
  return docRef.id;
};

// Read
const getNotes = () => {
  return onSnapshot(
    collection(db, `users/${userId}/notes`),
    (snapshot) => {
      const notes = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setNotes(notes);
    }
  );
};

// Update
const updateNote = async (noteId: string, updates: Partial<Note>) => {
  await updateDoc(
    doc(db, `users/${userId}/notes/${noteId}`),
    { ...updates, updatedAt: serverTimestamp() }
  );
};

// Delete
const deleteNote = async (noteId: string) => {
  await deleteDoc(doc(db, `users/${userId}/notes/${noteId}`));
};
```

## 8. UI/UX Architecture

### Responsive Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| Mobile | < 768px | Stacked, hamburger menu |
| Tablet | 768px - 1024px | Collapsible sidebar |
| Desktop | > 1024px | Fixed sidebar |

### Key Components Layout

**Desktop:**
```
┌──────────────────────────────────────────────────┐
│                    Header                        │
├────────────┬─────────────────────────────────────┤
│            │                                     │
│  Sidebar   │         Main Content               │
│  (Folders) │   (Note List / Note Editor)        │
│            │                                     │
│            │                                     │
└────────────┴─────────────────────────────────────┘
```

**Mobile:**
```
┌─────────────────────┐
│   Header + Menu     │
├─────────────────────┤
│                     │
│   Main Content      │
│   (Full Width)      │
│                     │
│                     │
└─────────────────────┘
```

## 9. Performance Considerations

### Optimizations
1. **Lazy Loading**: React.lazy() sivuille
2. **Memoization**: useMemo/useCallback raskaissa operaatioissa
3. **Firestore Indexes**: Compound indexes hakuun
4. **Image Optimization**: Ei kuvia V1:ssä

### Caching Strategy
- Firestore offline persistence enabled
- React Query / SWR ei tarpeen (Firestore hoitaa)

## 10. Deployment Architecture

```
┌─────────────────┐      ┌─────────────────┐
│   Developer     │      │    Firebase     │
│                 │      │    Hosting      │
│  npm run build  │─────▶│                 │
│  firebase deploy│      │   CDN (Global)  │
└─────────────────┘      └─────────────────┘
                                  │
                                  ▼
                         ┌─────────────────┐
                         │    End Users    │
                         │  (Browser)      │
                         └─────────────────┘
```

### Deploy Commands
```bash
npm run build
firebase deploy
```

## 11. Architecture Decisions

### ADR-1: React Context over Redux
**Decision**: Käytetään React Contextiä state managementiin
**Rationale**: Sovellus on riittävän pieni, Context riittää, vähemmän boilerplatea

### ADR-2: Firestore over Realtime Database
**Decision**: Käytetään Firestorea
**Rationale**: Parempi queryng, hierarkkinen data, offline-tuki

### ADR-3: TypeScript
**Decision**: Käytetään TypeScriptiä
**Rationale**: Type safety, parempi IDE-tuki, vähemmän runtime-virheitä

### ADR-4: Tailwind CSS
**Decision**: Käytetään Tailwindiä
**Rationale**: Nopea kehitys, ei CSS-tiedostoja ylläpidettäväksi

## 12. Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| Firestore cold starts | Pre-warm with initial query |
| Large note content | Limit content size (100KB) |
| Too many notes | Pagination (20/page) |

---

**Document Status**: APPROVED
**Next Step**: Create Epics and Stories with PM Agent
