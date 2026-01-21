# Case Study: NotesApp - BMAD Method Implementation

## Project Overview

**Project:** NotesApp - Markdown Muistiinpanosovellus
**Duration:** January 19-21, 2026 (3 days)
**Team:** Solo developer with AI assistance (BMAD Method)
**Result:** Full-stack production application deployed to Firebase

---

## The Challenge

Build a modern, cloud-based note-taking application with the following requirements:

- User authentication (email/password and social login)
- Full CRUD operations for notes
- Markdown editing with live preview
- Organization features (folders, tags, search)
- Responsive design for mobile and desktop
- Production deployment with live URL

**Constraint:** Complete the project in 3 days using BMAD Method for AI-assisted agile development.

---

## BMAD Method Approach

### What is BMAD?

BMAD (Breakthrough Method of Agile AI-Driven Development) is an AI-powered agile framework that uses specialized AI agents to handle different aspects of software development:

| Agent | Role | Output |
|-------|------|--------|
| **PM Agent (John)** | Product Manager | PRD, Epics, Stories |
| **Architect Agent (Winston)** | Technical Architect | Architecture Document |
| **Dev Agent** | Developer | Implementation |
| **QA Agent** | Quality Assurance | Testing & Validation |

### Workflow Used

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  PM Agent   │────▶│  Architect  │────▶│  Dev Agent  │
│  (PRD)      │     │  (Design)   │     │  (Code)     │
└─────────────┘     └─────────────┘     └─────────────┘
      │                   │                   │
      ▼                   ▼                   ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Epics     │     │   Tech      │     │   Working   │
│   Stories   │     │   Stack     │     │   Features  │
└─────────────┘     └─────────────┘     └─────────────┘
```

---

## Development Timeline

### Day 1: Planning & Foundation

**Morning: Requirements & Architecture**
- Created PRD with PM Agent defining user personas, goals, and functional requirements
- Architect Agent designed the technical architecture (React + Firebase)
- Sharded PRD into 3 epics and 9 user stories

**Afternoon: Project Setup**
- Initialized Vite + React + TypeScript project
- Configured Tailwind CSS for styling
- Set up Firebase project (Auth, Firestore, Hosting)
- Implemented basic routing and layout components

**Stories Completed:** E1.S1 (Project Setup)

### Day 2: Core Features

**Morning: Authentication**
- Implemented email/password registration
- Added login functionality
- Integrated Google Sign-In
- Created AuthContext for state management

**Afternoon: Notes CRUD**
- Built NotesContext with Firestore integration
- Created NoteList and NoteCard components
- Implemented NoteEditor with auto-save
- Added Markdown preview with react-markdown

**Stories Completed:** E1.S2, E1.S3, E2.S1, E2.S2, E2.S3

### Day 3: Organization & Polish

**Morning: Folders, Tags, Search**
- Implemented FoldersContext and folder management
- Added tag system to notes
- Built search functionality with filtering
- Created Sidebar with folder/tag navigation

**Afternoon: Responsive Design & Deployment**
- Added mobile hamburger menu and slide-in drawer
- Polished UI with Framer Motion animations
- Deployed to Firebase Hosting
- Created documentation (README, Case Study)

**Stories Completed:** E3.S1, E3.S2, E3.S3

---

## Technical Decisions

### Why Firebase?

| Consideration | Decision | Rationale |
|--------------|----------|-----------|
| Backend complexity | Firebase | Serverless, no backend code needed |
| Real-time sync | Firestore | Built-in real-time listeners |
| Authentication | Firebase Auth | Multiple providers, easy setup |
| Hosting | Firebase Hosting | Free tier, CDN, easy deploy |
| Cost | Firebase | Free tier sufficient for MVP |

### Why React + Vite?

| Consideration | Decision | Rationale |
|--------------|----------|-----------|
| Build speed | Vite | 10x faster than CRA |
| Type safety | TypeScript | Catch errors at compile time |
| Styling | Tailwind CSS | Rapid UI development |
| Animations | Framer Motion | Smooth, declarative animations |

### Architecture Pattern

```
┌─────────────────────────────────────────────────────┐
│                    App.tsx                          │
│                  (Router Setup)                     │
└─────────────────────────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        ▼               ▼               ▼
┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│ AuthContext │ │NotesContext │ │FoldersContext│
│  (User)     │ │  (Notes)    │ │  (Folders)  │
└─────────────┘ └─────────────┘ └─────────────┘
        │               │               │
        └───────────────┼───────────────┘
                        ▼
              ┌─────────────────┐
              │    Firestore    │
              │   (Database)    │
              └─────────────────┘
```

**Key Decisions:**
- React Context over Redux (simpler for this scale)
- Firestore subcollections for user data isolation
- Real-time listeners for automatic UI updates

---

## Challenges & Solutions

### Challenge 1: Real-time Sync Complexity

**Problem:** Managing real-time Firestore listeners without memory leaks.

**Solution:** Used `onSnapshot` with proper cleanup in `useEffect`:
```typescript
useEffect(() => {
  const unsubscribe = onSnapshot(query, (snapshot) => {
    // Update state
  });
  return unsubscribe; // Cleanup on unmount
}, [user]);
```

### Challenge 2: Auto-save Without Excessive Writes

**Problem:** Saving on every keystroke would be expensive and slow.

**Solution:** Implemented debounced auto-save (1 second delay):
```typescript
const debouncedSave = useMemo(
  () => debounce((updates) => updateNote(noteId, updates), 1000),
  [noteId]
);
```

### Challenge 3: Mobile Navigation

**Problem:** Desktop sidebar doesn't work well on mobile.

**Solution:** Created separate MobileSidebar component with:
- Hamburger menu button in header
- Slide-in drawer with backdrop
- Touch-friendly navigation
- Auto-close on selection

### Challenge 4: Markdown Styling

**Problem:** Raw Markdown rendered without proper styling.

**Solution:** Used Tailwind Typography plugin with prose classes:
```typescript
<div className="prose prose-violet max-w-none">
  <ReactMarkdown remarkPlugins={[remarkGfm]}>
    {content}
  </ReactMarkdown>
</div>
```

---

## Metrics & Results

### Development Velocity

| Metric | Value |
|--------|-------|
| Total development time | ~20 hours |
| Stories completed | 9/9 (100%) |
| Components created | 18 |
| Lines of code | ~3,500 |

### Application Metrics

| Metric | Value |
|--------|-------|
| Build size (gzipped) | 278 KB JS, 11 KB CSS |
| Lighthouse Performance | 90+ |
| First Contentful Paint | < 1.5s |
| Time to Interactive | < 2.5s |

### BMAD Method Effectiveness

| Aspect | Impact |
|--------|--------|
| Planning time saved | ~60% (AI-generated PRD/Architecture) |
| Story clarity | High (clear ACs and DoD) |
| Scope creep | Minimal (well-defined stories) |
| Documentation | Comprehensive (auto-generated) |

---

## Lessons Learned

### What Worked Well

1. **AI-assisted planning** - PRD and Architecture documents provided clear direction
2. **Story-driven development** - Small, focused stories prevented scope creep
3. **Firebase ecosystem** - Reduced backend complexity significantly
4. **Tailwind CSS** - Rapid UI development without context switching
5. **Real-time listeners** - Simplified state management (no manual refreshes)

### What Could Be Improved

1. **Testing** - No automated tests due to time constraints
2. **Error boundaries** - Could add more graceful error handling
3. **Offline support** - Service worker for offline capability
4. **Performance** - Code splitting for smaller initial bundle

### Recommendations for Future Projects

1. **Start with BMAD planning** - Even for small projects, the structure helps
2. **Use Firebase for MVPs** - Fastest path to production
3. **Mobile-first design** - Easier to scale up than down
4. **Document as you go** - BMAD stories serve as living documentation

---

## Conclusion

The BMAD Method proved highly effective for rapid application development:

- **3 days** from concept to production
- **9 user stories** fully implemented
- **Full-stack application** with authentication, CRUD, and organization features
- **Production deployment** with live URL

The combination of AI-assisted planning (PRD, Architecture) and structured execution (Epics, Stories) enabled focused development without losing sight of the bigger picture.

---

## Links

| Resource | URL |
|----------|-----|
| Live Application | https://notes-app-f0357.web.app |
| GitHub Repository | https://github.com/AkiAleksi/notes-app |
| PRD Document | [docs/prd.md](./docs/prd.md) |
| Architecture | [docs/architecture.md](./docs/architecture.md) |
| User Stories | [docs/stories/](./docs/stories/) |

---

*This case study documents the development of NotesApp using the BMAD Method for AI-driven agile development.*
