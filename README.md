# Creative Hub

A personal web app for writing and managing poetry, songs and stories, built with Node.js, Express and SQLite.

## Features

- Create, read, update and delete poems, songs and stories
- Audio upload for songs (Multer)
- Search within each collection
- Separate pages for poetry, songs and stories

## API

| Collection | Endpoints |
|------------|-----------|
| Poetry | `GET/POST /poetry`, `GET/PUT/DELETE /poetry/:id`, `GET /search/poetry/:query` |
| Songs | `GET/POST /songs`, `GET/PUT/DELETE /songs/:id`, `GET /search/songs/:query` |
| Stories | `GET/POST /stories`, `GET/PUT/DELETE /stories/:id`, `GET /search/stories/:query` |

## Run it

```bash
npm install
npm start        # or: npm run dev
```

Then open http://localhost:3000 (set `PORT` to change it).

## Tech stack

Node.js, Express, SQLite, Multer, HTML, CSS, JavaScript.

## Author

Sarder Junaid Ahmed ([@Junaid-Ahmed-Rupok](https://github.com/Junaid-Ahmed-Rupok))
