<div align="center">
<img src="public/fase0-logo-white.svg#gh-dark-mode-only" alt="Fase0" width="130">
<img src="public/fase0-logo-black.svg#gh-light-mode-only" alt="Fase0" width="130">
<p>Real time chat with friends, from the first message.</p>
</div>

---

Fase0 is a web chat app for the conversations you come back to all day. Your chat list stays organized, messages land live without refreshing, and the common stuff like pinning a chat, finding a friend, or fixing a typo you just sent is always one tap away.

![Fase0 chat interface, in English, with the options menu open on a lower conversation](docs/screenshots/chat-interface.png)


> [!NOTE]
> *Chats, names, messages, and photos are fictional mock data. The signed in account is real.*

## Highlights

- **Messages that keep up with you.** Live delivery over WebSockets, optimistic sends so your own messages show up instantly, and read receipts when the other person has seen them.
- **A chat list you can actually tame.** Search, filters for unread and favorites, pinning, and clear unread counts so nothing gets buried.
- **Small details, done right.** Sticky date separators while you scroll, replies, time limited edits and deletes with a countdown, and destructive actions that ask before they run.
- **Friends without the friction.** Send, cancel, accept and reject requests, search people by username, and remove friends when you need to.
- **Made for your phone too.** Touch swipe actions on chats and messages, a collapsible desktop sidebar, bottom navigation on mobile, and English and Spanish built in.

## Features

### Messaging

- Real time messages with optimistic updates
- Reply, copy, edit, delete for you, or delete for everyone
- Edits and deletes for everyone are time limited, with the remaining time shown in the menu
- Read receipts, from a single check to the blue double check
- Date grouped conversation history with sticky separators
- Scroll to bottom shortcut when you are reading older messages

### Chats

- Search chats by name or username
- Filter by All, Unread, or Favorites, with an unread counter
- Pin chats, mark favorites, and mark a chat as read
- Clear a chat, delete it, or block and unblock a user, each behind a confirmation
- Paginated loading with a running count of fetched chats

### Friends and profiles

- Friend requests you can send, cancel, accept, or reject
- Remove friends and see sent requests in their own section
- Search users by username and open their public profile
- Profile settings for your name and username, with live username availability checks
- Avatar upload, change, and removal

### Authentication

- Email and password sign up and sign in
- Session confirmation by email code
- Password recovery flow by email code, up to setting a new password

### Sync and preferences

- Live sync for messages, chats, friend events, and profile or avatar updates
- English and Spanish, remembered across visits
- Optional sound when a new message arrives
- Collapsible sidebar on desktop and swipe actions on touch screens

## Tech Stack

| | |
|---|---|
| **Framework** | React 19, TypeScript, Vite 8 |
| **Routing** | React Router 7 |
| **State** | Zustand 5, React Context |
| **Forms and validation** | React Hook Form 7 with Zod 3 |
| **HTTP** | Axios, with a bearer token interceptor |
| **Real time** | Socket.IO client |
| **Styling** | Tailwind CSS 4, tailwind-merge, clsx |
| **Internationalization** | i18next, with English and Spanish resources |
| **Lint** | ESLint 9 with TypeScript, React Hooks, JSX a11y, and Tailwind plugins |

## Getting Started

This repository is the web client. It talks to a Fase0 API over REST for data and WebSockets for live events, so you will need a running API to sign in and chat for real.

### Prerequisites

- Node.js 22 or newer
- pnpm

### Installation

```bash
pnpm install
```

### Environment

Copy `.env.example` to `.env` and fill in your API values:

| Variable | What it is for |
|---|---|
| `VITE_API_URL` | Base URL of the REST API |
| `VITE_WS_URL` | WebSocket endpoint for live events |
| `VITE_API_TIMEOUT` | Request timeout |
| `VITE_CHATS_PER_PAGE` | Chats fetched per page |
| `VITE_FRIENDS_PER_PAGE` | Friends fetched per page |
| `VITE_MESSAGES_PER_PAGE` | Messages fetched per page |

### Development

```bash
pnpm dev
```

### Build

```bash
pnpm build
```

### Lint

```bash
pnpm lint
```

## Architecture

The code is organized by feature, so each part of the product owns its pages, components, hooks, stores, and services.

```text
src/
├── config/
│   ├── providers/      # App wide providers
│   └── routes/         # Router, layouts, and route guards
├── features/
│   ├── app/            # Shell layout, header, sidebar, and mobile nav
│   ├── auth/           # Sign up, sign in, session confirmation, recovery
│   ├── chats/          # Chat list, chat view, and chat actions
│   ├── friends/        # Friends, requests, and user search
│   ├── landing/        # Entry route
│   ├── media/          # Avatar and image handling
│   ├── messages/       # Message list, bubbles, and message actions
│   └── users/          # Profiles and settings
├── lib/
│   ├── axios.ts        # API client with auth interceptor
│   ├── socket.ts       # WebSocket connection
│   └── i18n/           # English and Spanish resources
├── shared/
│   ├── components/     # Reusable UI, modals, toasts, and dropdowns
│   ├── hooks/
│   ├── store/
│   ├── types/
│   └── utils/
└── index.tsx
```

## License

MIT
