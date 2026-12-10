# Language Tool

Language Tool is a full-stack language learning platform initially focused on Japanese. It is a personal project designed to support my own language studies, particularly speaking, vocabulary acquisition, reading, and listening comprehension.

The project combines language learning with software development, aiming to create a modular, extensible, and practical study environment.

## Project Status

**Currently in development.**

The application is being developed incrementally, with a focus on maintainability, scalability, modular architecture, and an intuitive user experience.

## Current Features

### General
- Responsive user interface.
- Light and dark themes.
- Portuguese and English interface support.
- Persistent interface preferences.
- Modular navigation system.

### Flashcards
- Shared deck catalog.
- Deck search and content preview.
- Personal deck collection.
- Deck addition and removal.

### Kanji Writing
- Interactive drawing canvas.
- Drawing and erasing tools.
- Undo and redo functionality.
- Customizable writing guidelines.
- Preliminary handwriting comparison using KanjiVG reference data.

### Backend and Database
- REST API built with Express and TypeScript.
- PostgreSQL database integration.
- Database connection pooling.
- Environment-based configuration.
- SQL migration system with transaction and rollback support.

## Planned Features

- Spaced Repetition System (SRS).
- Persistent study progress and review history.
- Hiragana, Katakana, Kanji, and vocabulary decks.
- Speech recognition and pronunciation practice.
- Contextual speaking exercises.
- NHK NEWS WEB EASY integration, subject to content availability and usage permissions.
- Reading and listening comprehension exercises.
- Interactive vocabulary lookup.
- User authentication and cross-device synchronization.
- Improved Kanji handwriting assessment.
- Support for additional languages.

## Technologies

### Frontend
- HTML5
- CSS3
- TypeScript

### Backend
- Node.js
- Express
- TypeScript

### Database
- PostgreSQL
- node-postgres (pg)

### Development Tools
- npm
- Git
- GitHub
- Visual Studio Code
- pgAdmin

## Project Architecture

The frontend and backend are maintained within a single repository, with independent TypeScript configurations and centralized dependency management.

| Directory | Responsibility |
|---|---|
| frontend/ | User interface, study modules, and frontend assets |
| backend/ | REST API, database connections, and migrations |

The platform is designed to share learning content across different study modules while maintaining independent user progress for each learning activity.

## Getting Started

### Prerequisites

- Node.js 26 LTS
- npm
- PostgreSQL

### Installation

Clone the repository and install the project dependencies:

```bash
git clone https://github.com/MateusNoguera/language-tool.git
cd language-tool
npm install
```

Create a PostgreSQL database and configure the environment variables using the provided `.env.example` file as a reference.

### Available Commands

| Command | Description |
|---|---|
| npm run build:frontend | Compile the frontend |
| npm run dev:frontend | Watch and compile frontend changes |
| npm run build:backend | Compile the backend |
| npm run migrate | Build the backend and execute pending database migrations |
| npm start | Start the backend server |

The frontend can currently be accessed using a local static server serving the frontend directory.

### API Health Checks

| Endpoint | Description |
|---|---|
| GET /api/health | Check API availability |
| GET /api/health/database | Check PostgreSQL connectivity |

The backend uses port 3000 by default.

## Project Goals

- Create a practical tool for my personal Japanese studies.
- Improve speaking confidence through contextual language practice.
- Integrate multiple learning methods into a single platform.
- Develop a maintainable and scalable full-stack application.
- Strengthen practical software development skills through a real-world project.

## Author

**Mateus Nogueira**

- GitHub: https://github.com/MateusNoguera
- Portfolio: https://mateusnogueira.com

---

This project is under active development. Features, architecture, and documentation may evolve as development progresses.