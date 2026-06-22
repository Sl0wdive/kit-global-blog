# Blog App

A modern blog application built with Next.js 15, TypeScript, Redux Toolkit, and Firebase Firestore. Full CRUD, filtering, validation, and unit tests.

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Redux Toolkit**
- **Firebase Firestore**
- **React Hook Form** + **Zod**
- **Tailwind CSS**
- **Jest**

## Features

- Create, edit, delete, and view posts
- Comments with author name and date
- Search by title, filter by category, sort by date
- Form validation with Zod
- Responsive design (mobile + desktop)
- Unit tests for API, Redux, and schema

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/Sl0wdive/kit-global-blog.git
cd kit-global-blog
npm install
```

### 2. Configure Firebase

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

### 3. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Testing

```bash
npm run test
```

Tests cover:

- **Firestore API** — `getPosts`, `getPostById`, `createPost`, `updatePost`, `deletePost`, `getComments`, `createComment`
- **Redux slice** — reducers (`setPosts`, `setLoading`) and async thunk (`fetchPosts`)
- **Zod schema** — all validation rules for post fields

Firestore is fully mocked with Jest — no real Firebase connection needed to run tests.

## Routes

| Route | Description |
|---|---|
| `/` | Post list with search and filters |
| `/posts/new` | Create a new post |
| `/posts/[id]` | Post detail with comments |
| `/posts/edit/[id]` | Edit an existing post |

## Data Flow

```
Firestore → postApi → Redux Store → UI Components
```

- Firestore is the single source of truth
- Comments are stored as subcollections inside posts (`posts/{id}/comments`)
- `PostForm` is reused for both create and edit
- Server components handle data fetching; client components handle interactivity
