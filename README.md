# Todo App - Backend

A simple REST API for a todo app, built with express and typescript. Todos are currently stored in memory, so data resets when the server restarts. MongoDB (Mongoose) integration is the next step.

## Tech Stack

- Node.js
- Express
- Typescript (run with `tsx`)
- CORS and dotenv

## Project Structure

```
server/
├── src/
│   ├── index.ts          # App setup, middleware, server start
│   └── routes/
│       └── todos.ts      # Todo CRUD routes (in-memory)
├── .env
├── package.json
└── tsconfig.json
```
## Getting Started

### Prerequisites

- Node.js 18 or later

### Installation
```bash
cd server
npm install
```

### Environment Variables

Create a `.env` file in `server/`:
```bash
PORT=5000
```

### Run in Development

```bash
npm run dev
```
The server runs at `http:localhost:5000`.

## API Endpoints

Base URL: `/api/todos`

|Method|Endpoint|Description|Body|
|------|--------|-----------|----|
|GET|`/api/todos`|Get all todos|-|
|POST|`/api/todos`|Create a todo|`{"title": "string"}`|
|PATCH|`/api/todos/:id`|Update title or done status|`{"title"?: "string", "done"?: "boolean"}`|
|DELETE|`/api/todos/:id`|Delete a todo|-|

### Todo Object

```json
{
"id": "1",
"title": "Learn express",
"done": false
}
```

### Status Codes

|Code|Meaning|
|----|-------|
|200|Success|
|201|Todo created|
|204|Todo deleted (no content)|
|400|Invalid input (missing title)|
|404|Todo not found|

## Testing

Tested with Postman Extension in VS code.

## Current status

- [x] Express server setup
- [x] cors and json middleware
- [x] CRUD routes with in-memory storage
- [x] IInput validation and error responses
- [x] Tested with Postman
- [ ] MongoDB Atlas connection
- [ ] Mongoose model and persistent storage

## MongoDB Atlas Connection

Todos are stored in MongoDB Atlas using Mongoose.

### Setup

1. Use an existing Atlas clusrer, or create a free M0 cluster.
2. In **Database Access**, create a database user. A dedicated user with `readwrite` access only to the `Todo` database keeps this app seperate from other projects on the same cluster.
3. In **Network Access**, add your current IP  address.
4. In **Connect → Drivers**, copy the connection string and add it to `.env` as `MONGO_URI`, with `/todo` after `.net`.

### Database Structure

```
Cluster
└── todo (database)
    └── todos (collection)
```
The database name comes from `MONGO_URI`. The collection name is set in `models/Todo.ts`. Both are created automatically when the first todo is saved.

### Todo Schema

|Field|Type|Notes|
|-----|----|-----|
|`title`|String|Required, trimmed|
|`done`|Boolean|Defaults to `false`|

MongoDB's `_id` is returend to the client as `id`.

### How to Connection Works

`index.ts` loads `.env`, connects with `mongoose.connect(process.env.MONGO_URI)`, and logs `MongoDB connected`.

### Verify the Connection

1. Run `npm run dev` and look for `MongoDB connected`.
2. Create a todo with `POST /api/todos`.
3. In Atlas, open **Browse Collections → todo → todos** to see the document.
4. Restart the server and call `GET /api/todos`. The todo is still there.

### Troubleshooting

| Error | Fix |
|-------|-----|
| `bad auth` | Check the username and password in `.env` |
| `querySrv ECONNREFUSED` | DNS issue. Add `dns.setServers(["8.8.8.8", "1.1.1.1"])` (with `import dns from "node:dns"`) at the top of `index.ts` |
| Server selection timeout | Add your IP in Atlas **Network Access** |
| Data appears in `test` database | Add `/todo` after `.net` in `MONGO_URI` |

## Current Status

- [x] Express server setup
- [x] CORS and JSON middleware
- [x] CRUD routes with input validation
- [x] MongoDB Atlas connection
- [x] Mongoose model and persistent storage
- [x] Tested with Postman


# Todo App - Frontend

A simple todo UI built with React, Typescript, Vite, Tailwind CSS. It talks to the Express + MongoDB backend through a smallAPI layer.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS

## Project Structure

```
client/
├── src/
|   ├── api.ts      # Backend API calls (fetch)
|   ├── App.tsx     # Main component: state, handlers, UI
|   ├── types.ts    # Todo type
|   ├── main.tsx    # App entry point
|   ├── index.css   # Tailwind import
├── index.html
├── vite.config.ts
├── package.json
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- The backend running at `http://localhost:5000`

### Installation

```bash
cd client
npm install
```

### Run in Development

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

## Features

- View all todos
- Add a new todo
- Mark a todo as done or not done
- Delete a todo
- Error message shown when a request fails

## How It Works

| File | Role |
|------|------|
| `types.ts` | Defines the `Todo` shape: `id`, `title`, `done` |
| `api.ts` | One function per backend call: `getTodos`, `createTodo`, `toggleTodo`, `deleteTodo` |
| `App.tsx` | Holds state (`todos`, `title`, `error`), loads todos on page load, and updates the list after each successful API call |

## API Connection

`api.ts` uses this base URL:

```ts
const API_URL = "http://localhost:5000/api/todos";
```

The backend allows requests from `http://localhost:5173` through CORS.

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Empty list with an error message | Check that the backend is running and shows `MongoDB connected` |
| CORS error in the browser console | The backend `cors` origin must be exactly `http://localhost:5173` |
| No styling | Confirm `@import "tailwindcss";` is in `index.css` and the Tailwind plugin is in `vite.config.ts` |

## Current Status

- [x] Vite + React + TypeScript setup
- [x] Tailwind CSS styling
- [x] API layer connected to the backend
- [x] Add, toggle, and delete todos
- [ ] Authentication (JWT)

# Authentication

User registers and login with email and password, after login server issues a jwt and stores it in an httpOnly cookie and the browser sends the cookie with each request.

## Flow

```
1. Register: POST /api/auth/register → password is hashed with bcrypt and saved.
2. Login: POST /api/auth/login → password checked, jwt set in a cookie.
3. Requests: the browser sends the cookie → auth middleware verifies the jwt.
4. Logout: POST /api/auth/logout → cookie is cleared.
```
### Endpoints

Base URL: `/aoi/auth`

|Method|Endpoint|Description|Body|Auth|
|------|--------|-----------|----|----|
|POST|`/api/auth/register`|Create an account|`{ "email": "string", "password": "string" }`|No|
|POST|`/api/auth/login`|Login and set the cookie|`{ "email": "string", "password": "string" }`|No|
|POST|`/api/auth/logout`|Clear the cookie|-|No|
|GET|`/api/auth/me`|Check the current session|-|Yes|

## User Schema

|Field|Type|Notes|
|-----|----|-----|
|`email`|String|Required, unique, lowercase, trimmed|
|`password`|String|Required, stored as a bcrypt hash|

## JWT Details

- Payload: `{ userId }`
- Signed with `JWT_SECRET`
- Expries in 1 day

The payload is encoded, not encrypted so it holds no sensitive data.

## Cookie Settings

|Option|Value|Purpose|
|------|-----|-------|
|`httpOnly`|`true`|javaScript in the browser can't read the token|
|`sameSite`|`lax`|Blocks the cookie on most cross-site requests|
|`secure`|`true` in production|Sends the cookie over HTTPS only|
|`maxAge`|1 day|Matches the token expiry|

### Auth Middleware

`middleware/auth.ts` reads the `token` cookie, verifies it with `JWT_SECRET`, and stores the `userId` for the route. Missing, invalid, or expired tokens return `401`.

## Protected Todo Routes

All `/api/todos` routes require a valid cookie. Each todo is linked to its owner through a `user` field and every query filters by thee logged in the user so users can only read, update, or delete their own todos.

### CORS

The server allows only `http://localhost:5173` and sets `credentials: true`, which is required for cookies. The frontend must send requests with `credentials: "include"`.

### Status Codes

| Code | Meaning |
|------|---------|
| 201 | Account created |
| 400 | Invalid input |
| 401 | Wrong credentials, or missing/invalid/expired token |
| 409 | Email already registered |

### Testing with Postman

1. Register with `POST /api/auth/register`. In Atlas, the `users` collection shows a hashed password starting with `$2`.
2. Log in with `POST /api/auth/login`. The response has a `token` cookie marked `HttpOnly`.
3. Call `GET /api/todos`. It succeeds because Postman sends the cookie.
4. Call `POST /api/auth/logout`, then `GET /api/todos`. It returns `401`.

### Troubleshooting

| Problem | Fix |
|---------|-----|
| Login works, but the next request returns 401 | Add `credentials: "include"` to the frontend fetch calls and `credentials: true` to the server `cors` config |
| CORS error about credentials | The `origin` must be the exact frontend address, not `*` |
| Cookie not saved | Use `localhost` for both frontend and backend, not `127.0.0.1` for one |
| `JWT_SECRET` undefined error | Add it to `.env` and restart the server (`tsx watch` does not reload on `.env` changes) |
5. Current status: replace with
md
## Current Status

- [x] Express server setup
- [x] CORS and JSON middleware
- [x] MongoDB Atlas connection
- [x] Mongoose models (Todo, User)
- [x] User registration with bcrypt password hashing
- [x] Login with JWT in an httpOnly cookie
- [x] Auth middleware and protected todo routes
- [x] Todos linked to their owner
- [x] Tested with Postman

## What I Learned

- Building a REST API with Express and TypeScript.
- Storing data with Mongoose and MongoDB Atlas.
- Hashing passwords with bcrypt.
- Authenticating users with JWT stored in httpOnly cookies.
- Connecting a React frontend to a protected API with cookies.

## Future Improvements

- Edit a todo's title from the UI.
- Automatic logout when the token expires.
- Input validation with a library such as Zod.
- Deployment, with the cookie settings changed for HTTPS (`sameSite: "none"`, `secure: true`).
