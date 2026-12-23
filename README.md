# Creative Hub

The poems, stories and songs of Junaid Ahmed Rupok (জুনাইদ আহমেদ রূপক), sorted by type and genre.

**Live site:** https://junaid-ahmed-rupok.github.io/creative-hub/

- 182 Bengali poems in 11 genres, with search by title or line
- 12 short stories, including pieces written for the radio show "Suspense with RJ Rupok"
- Original songs and covers
- A radio dial that tunes through the poems, with an animated scene for each genre
- A full-screen stage for the poems: each genre has its own animated set piece, and its poems sit in objects that open to show the first line (burning posters, sealed letters, fogged windows, doors, covered plates, lamps, film, scrolls and more)
- "Watch this poem": a full-screen, line-by-line performance of any poem
- Animated story covers, and any poem can be shared or saved as an image
- Bengali and English interface
- A pause button for all motion, and respect for the system's reduced-motion setting
- No build step: plain HTML, CSS and JavaScript, served by GitHub Pages

## Add a new work

Edit one file on GitHub and commit. The site updates by itself.

**Poem:** add an entry to `data/poems.json`.

```json
{"id":"k259","title":"শিরোনাম","genre":"prem","in":["সংকলন"],"text":"প্রথম লাইন\nদ্বিতীয় লাইন"}
```

Use the next free `id`, and `\n` for each line break. Genres: `bidroho`, `prem`, `prokriti`, `bhoutik`, `hashi`, `rosona`, `jibon`, `adhyatmik`, `itihas`, `byango`, `kahini`.

**Story:** the same in `data/stories.json`, with ids like `g013`. Genres: `bhoy`, `rohosso`, `monosto`, `somaj`, `prem-golpo`, `romyo`.

**Song:** add an entry to `data/songs.json`. Genres: `original`, `hindi`, `english`. Give either `"drive":"<Google Drive file id>"` (the file must be shared with "Anyone with the link") or `"video":"assets/video/<file>.mp4"` (with a cover picture of the same name ending in `.webp`; keep videos well under 100 MB) or `"audio":"assets/audio/<file>"`. For a cover, name the original artist in `"by"`. For an original, `"lyrics"` can hold the id of the matching poem.

## How it is built

- `assets/scenes.js`: the animated scenes and the colours of each genre
- `assets/stages.js`: the full-screen set piece of each genre, used on the poems pages and in "Watch this poem"
- `assets/film.js`: the realistic version of those set pieces. It lights and animates images rendered in 3D (`assets/film`) with live fire, smoke, rain, water and fog. Browsers without WebGL get finished frames of the same scenes with simpler movement
- `assets/covers.js`: story covers (keyed by story title) and the cassette
- `assets/site.js`: pages, dial, performance mode, sharing
- `assets/site.css`: styles and cover motion

A new story needs a cover in `assets/covers.js`; without one it gets a plain cover.

After changing a script or the stylesheet, raise the `?v=` number in `index.html` so that browsers fetch the new files.

## Run it locally

```bash
python3 -m http.server
```

## Earlier version

`server.js`, `database.js` and `public/` are the first version of this project, a local Node.js and SQLite editor. The live site does not use them.

## Rights

All original poems, stories and songs © Sarder Junaid Ahmed. Covers belong to their original artists and writers. Fonts: Anek Bangla and Tiro Bangla, SIL Open Font License. The images in `assets/film` were rendered in Blender for this site; the human figures use the MakeHuman base mesh (CC0).
