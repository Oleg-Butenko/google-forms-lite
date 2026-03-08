# Google Forms Lite

A simplified Google Forms clone built as a monorepo with React + TypeScript + Redux RTK Query on the frontend and a Node.js + Apollo GraphQL server on the backend.

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React 18, TypeScript, Redux Toolkit, RTK Query, React Router v6, CSS Modules |
| Backend | Node.js, Apollo Server 4, GraphQL, in-memory store |
| Tooling | Vite, ts-node-dev, npm workspaces |

## Project Structure

```
google-forms-lite/
├── client/                  # React application
│   ├── src/
│   │   ├── api/             # RTK Query endpoints + generated types
│   │   ├── components/      # Reusable UI components
│   │   ├── hooks/           # Business logic hooks (useFormBuilder, useFormFiller)
│   │   ├── pages/           # Route-level page components
│   │   ├── router/          # React Router config
│   │   ├── store/           # Redux store, slices, typed hooks
│   │   ├── styles/          # Global CSS
│   │   └── utils/           # Pure utility functions
│   └── package.json
├── server/                  # GraphQL API
│   ├── src/
│   │   ├── index.ts         # Entry point (Apollo Server)
│   │   ├── schema.ts        # GraphQL type definitions
│   │   ├── resolvers.ts     # Query & Mutation resolvers
│   │   ├── store.ts         # In-memory data store (Map)
│   │   └── types.ts         # TypeScript interfaces
│   └── package.json
├── package.json             # Root workspace config + concurrently
└── README.md
```

## Prerequisites

- **Node.js** v18 or higher
- **npm** v8 or higher (ships with Node 18)

## Setup & Running Locally

### 1. Clone the repository

```bash
git clone <repo-url>
cd google-forms-lite
```

### 2. Install all dependencies

```bash
npm install
```

This installs dependencies for both `client` and `server` workspaces via npm workspaces.

### 3. Start both client and server

```bash
npm run dev
```

This runs both concurrently:
- **GraphQL Server** → [http://localhost:4000](http://localhost:4000)
- **React Client** → [http://localhost:3000](http://localhost:3000)

### 4. Open the app

Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

---

## Running Separately

**Server only:**
```bash
npm run dev --workspace=server
```

**Client only:**
```bash
npm run dev --workspace=client
```

---

## GraphQL API

The GraphQL sandbox is available at [http://localhost:4000](http://localhost:4000) when the server is running.

### Queries

```graphql
# List all forms
query { forms { id title description createdAt questions { id text type required options } } }

# Get single form
query { form(id: "...") { id title questions { id text type options } } }

# Get responses for a form
query { responses(formId: "...") { id submittedAt answers { questionId value values } } }
```

### Mutations

```graphql
# Create a form
mutation {
  createForm(
    title: "My Form"
    description: "Optional"
    questions: [
      { text: "Your name?", type: TEXT, required: true }
      { text: "Favourite color?", type: MULTIPLE_CHOICE, options: ["Red", "Blue", "Green"] }
    ]
  ) { id title }
}

# Submit a response
mutation {
  submitResponse(
    formId: "..."
    answers: [
      { questionId: "...", value: "Alice" }
      { questionId: "...", value: "Blue" }
    ]
  ) { id submittedAt }
}
```

---

## Pages & Routes

| Route | Description |
|-------|-------------|
| `/` | Homepage — list of all forms |
| `/forms/new` | Form Builder — create a new form |
| `/forms/:id/fill` | Form Filler — fill out and submit a form |
| `/forms/:id/responses` | Responses — view all submitted responses |

---

## Architecture Notes

- **Business logic lives in hooks and utils**, not in components. Components are kept thin.
- **RTK Query** handles all data fetching, caching, and invalidation — no manual loading state management.
- **Redux slice** (`formBuilderSlice`) manages the form creation draft state.
- **Validation** is done in `formUtils.ts` and surfaced via hooks.
- **In-memory store** on the server resets on restart — this is by design per the requirements.

---

## Available Question Types

| Type | Input |
|------|-------|
| `TEXT` | Text input |
| `MULTIPLE_CHOICE` | Radio buttons |
| `CHECKBOX` | Checkboxes (multi-select) |
| `DATE` | Date picker |
