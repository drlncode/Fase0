<div align="center">
    <img src="public/fase0-icon-white.png#gh-dark-mode-only"
        title="Fase0" alt="Fase0 logo" width="120" style="padding-bottom: 24px;" />
    <img src="public/fase0-icon-black.png#gh-light-mode-only"
        title="Fase0" alt="Fase0 logo" width="120" style="padding-bottom: 24px;" />
    <h1>Fase0</h1>
    <p>
        Live messages, organized chats, and everything one tap away.
    </p>
    <a href="https://fase0.drlncode.dev/" style="text-decoration: underline;">
        fase0.drlncode.dev
    </a>
</div>

---

![Fase0 chat interface, in English, with the options menu open on a lower conversation](docs/screenshots/chat-interface.png)


> [!NOTE]
> *Chats, names, messages, and photos are fictional mock data. The signed in account is real.*

## Highlights

- Messages arrive live over WebSockets, and your own messages appear right away instead of waiting for the server's reply. Read receipts show when the other person has seen them.
- The chat list has search, filters for unread and favorites, pinning, and an unread count on each chat.
- Date separators stick to the top while you scroll. Replies are supported, edits and deletes for everyone are only allowed within a time limit, with the remaining time shown in the menu, and destructive actions ask for confirmation first.
- Friend requests can be sent, canceled, accepted, and rejected. You can search people by username and remove friends.
- On touch screens you can swipe chats and messages. The sidebar collapses on desktop, phones use bottom navigation, and the interface is available in English and Spanish.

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

Client-side only: this repository contains the browser interface, and the Fase0 API that serves its data and live events is maintained separately.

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

This repository is the web client. It loads data from a Fase0 API over REST and receives live events over WebSockets. You need that API running to sign in and send messages.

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
