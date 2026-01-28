# NotesApp

A modern, cloud-based note-taking application with Markdown support and AI-powered writing assistance.

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://notes-app-chi-lemon-93.vercel.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-12-FFCA28?logo=firebase)](https://firebase.google.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)

**[Live Demo](https://notes-app-chi-lemon-93.vercel.app/)** | **[Documentation](./docs/)**

---

## Screenshots

<table>
  <tr>
    <td align="center"><b>Login</b></td>
    <td align="center"><b>Editor with AI Assistant</b></td>
  </tr>
  <tr>
    <td><img src="./docs/screenshots/login.png" width="350" alt="Login"></td>
    <td><img src="./docs/screenshots/editor-ai.png" width="350" alt="Editor"></td>
  </tr>
  <tr>
    <td align="center"><em>Secure authentication</em></td>
    <td align="center"><em>AI-powered writing assistance</em></td>
  </tr>
</table>

---

## Features

- **Markdown Editor** - Write notes with full Markdown support and live preview
- **Cloud Sync** - All notes automatically synced to Firebase in real-time
- **Folders & Tags** - Organize notes with folders and custom tags
- **Search** - Quick search across all notes by title or content
- **AI Assistant** - Built-in AI-powered writing assistance using Claude
- **Responsive Design** - Works seamlessly on desktop and mobile
- **Authentication** - Secure login with email/password or Google

---

## Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | React 19, TypeScript, Vite 7 |
| **Styling** | Tailwind CSS 4, Framer Motion |
| **Backend** | Firebase (Auth, Firestore) |
| **Markdown** | react-markdown, remark-gfm |
| **AI** | Anthropic Claude API |
| **Deployment** | Vercel |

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
│   │   ├── layout/        # Layout components
│   │   ├── notes/         # Note-related components
│   │   └── ui/            # Reusable UI components
│   ├── contexts/          # React Context providers
│   ├── lib/               # Utilities (Firebase, AI)
│   ├── pages/             # Page components
│   └── types/             # TypeScript types
└── api/                    # Vercel serverless functions
```

---

## BMAD Method

This project was developed using the **BMAD Method** (Breakthrough Method of Agile AI-Driven Development), an AI-powered agile framework that combines traditional agile practices with AI assistance for rapid, high-quality software development.

### Documentation Created with BMAD Agents

| Document | Agent | Description |
|----------|-------|-------------|
| [PRD](./docs/prd.md) | PM Agent | Product Requirements Document |
| [Architecture](./docs/architecture.md) | Architect Agent | Technical architecture design |
| [Epics](./docs/epics/) | PM Agent | Feature epics breakdown |
| [Stories](./docs/stories/) | PM Agent | Detailed user stories |

### Implemented Epics

- **E1: Authentication** - Email/password registration, login, Google Sign-In
- **E2: Notes CRUD** - Create, read, update, delete notes with Markdown support
- **E3: Organization** - Folders, tags, and search functionality

All 9 user stories were implemented following the BMAD workflow with clear acceptance criteria.

---

## Deployment

The app is deployed on Vercel with automatic deployments from the main branch.

```bash
npm run build
vercel deploy --prod
```

---

## Links

- **Live Demo:** https://notes-app-chi-lemon-93.vercel.app
- **GitHub:** https://github.com/AkiAleksi/notes-app

---

## License

MIT License - feel free to use this project for learning or as a starting point for your own applications.

---

## Author

Built with [BMAD Method](https://github.com/bmad-method/bmad-method) and Claude AI assistance.
