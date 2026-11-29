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

