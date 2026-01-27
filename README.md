# NotesApp - Markdown Muistiinpanosovellus

Modern, cloud-based note-taking application with Markdown support, built with React and Firebase.

**[Live Demo](https://notes-app-chi-lemon-93.vercel.app/)** | **[Documentation](./docs/)**

---

## Features

- **Markdown Editor** - Write notes with full Markdown support and live preview
- **Cloud Sync** - All notes automatically synced to Firebase
- **Folders & Tags** - Organize notes with folders and custom tags
- **Search** - Quick search across all notes by title or content
- **AI Assistant** - Built-in AI-powered writing assistance
- **Responsive Design** - Works seamlessly on desktop and mobile
- **Authentication** - Secure login with email/password or Google

---

## Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | React 19, TypeScript, Vite |
| **Styling** | Tailwind CSS 4, Framer Motion |
| **Backend** | Firebase (Auth, Firestore, Hosting) |
| **Markdown** | react-markdown, remark-gfm |
| **AI** | Anthropic Claude API |
| **Routing** | React Router 7 |

---

## Screenshots

### Dashboard
The main dashboard showing all notes with folder navigation and tag filtering.

```
┌──────────────────────────────────────────────────────────┐
│  NotesApp                                    [User] [Logout] │
├─────────────┬────────────────────────────────────────────┤
│  FOLDERS    │  [Search...]              [+ New Note]     │
│  ─────────  │                                            │
│  All Notes  │  ┌─────────────┐  ┌─────────────┐         │
│  Work       │  │ Meeting     │  │ Project     │         │
│  Personal   │  │ Notes       │  │ Ideas       │         │
│             │  │ #work       │  │ #important  │         │
│  TAGS       │  └─────────────┘  └─────────────┘         │
│  #work      │                                            │
│  #important │                                            │
└─────────────┴────────────────────────────────────────────┘
```

### Note Editor
Split-view editor with Markdown input and live preview.

```
┌──────────────────────────────────────────────────────────┐
│  ← Back                              [Folder ▼] [Delete] │
├────────────────────────┬─────────────────────────────────┤
│  # My Note Title       │  My Note Title                  │
│                        │  ═══════════════                │
│  Some **bold** text    │  Some bold text and             │
│  and *italic* here.    │  italic here.                   │
│                        │                                  │
│  - List item 1         │  • List item 1                  │
│  - List item 2         │  • List item 2                  │
│                        │                                  │
│  ```javascript         │  ┌─────────────────────┐        │
│  const x = 42;         │  │ const x = 42;       │        │
│  ```                   │  └─────────────────────┘        │
├────────────────────────┴─────────────────────────────────┤
│  Tags: [work] [important] [+ Add tag]                    │
└──────────────────────────────────────────────────────────┘
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- Firebase account

### Installation

```bash
# Clone the repository
git clone https://github.com/AkiAleksi/notes-app.git
cd notes-app

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Firebase config

# Start development server
npm run dev
```

### Environment Variables

Create a `.env.local` file with your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### Deployment

```bash
npm run build
firebase deploy --only hosting
```

---

## Project Structure

```
notes-app/
├── docs/                    # BMAD Method documentation
│   ├── prd.md              # Product Requirements Document
│   ├── architecture.md     # Architecture Document
│   ├── epics/              # Epic definitions
│   └── stories/            # User stories
├── src/
│   ├── components/         # React components
│   │   ├── auth/          # Authentication components
│   │   ├── layout/        # Layout components (Header, Sidebar)
│   │   ├── notes/         # Note-related components
│   │   └── ui/            # Reusable UI components
│   ├── contexts/          # React Context providers
│   ├── lib/               # Utilities (Firebase, AI)
│   ├── pages/             # Page components
│   └── types/             # TypeScript types
├── firebase.json          # Firebase configuration
└── firestore.rules        # Firestore security rules
```

---

## BMAD Method

This project was developed using the **BMAD Method** (Breakthrough Method of Agile AI-Driven Development), an AI-powered agile framework for software development.

### Documentation Created with BMAD Agents:

| Document | Agent | Description |
|----------|-------|-------------|
| [PRD](./docs/prd.md) | PM Agent (John) | Product Requirements Document |
| [Architecture](./docs/architecture.md) | Architect Agent (Winston) | Technical architecture |
| [Epics](./docs/epics/) | PM Agent | 3 feature epics |
| [Stories](./docs/stories/) | PM Agent | 9 user stories |

### Implemented Stories:

- **E1: Authentication** - Email/password registration, login, Google Sign-In
- **E2: Notes CRUD** - Create, read, update, delete notes with Markdown
- **E3: Organization** - Folders, tags, and search functionality

All 9 stories were implemented following the BMAD workflow with clear acceptance criteria and definition of done.

---

## Links

- **Live Demo:** https://notes-app-chi-lemon-93.vercel.app
- **GitHub:** https://github.com/AkiAleksi/notes-app
- **Firebase Console:** https://console.firebase.google.com/project/notes-app-f0357

---

## License

MIT License - feel free to use this project for learning or as a starting point for your own applications.

---

## Author

Built with BMAD Method and Claude AI assistance.
