# Creative Hub

The poems, stories and songs of Junaid Ahmed Rupok (জুনাইদ আহমেদ রূপক), sorted by type and genre.

**Live site:** https://junaid-ahmed-rupok.github.io/creative-hub/

- 258 Bengali poems in 11 genres, with search by title or line
- 12 short stories, including pieces written for the radio show "Suspense with RJ Rupok"
- Original songs and covers
- Bengali and English interface
- No build step: plain HTML, CSS and JavaScript, served by GitHub Pages

## Add a new work

Edit one file on GitHub and commit. The site updates by itself.

**Poem:** add an entry to `data/poems.json`.

```json
{"id":"k259","title":"শিরোনাম","genre":"prem","in":["সংকলন"],"text":"প্রথম লাইন\nদ্বিতীয় লাইন"}
```

Use the next free `id`, and `\n` for each line break. Genres: `bidroho`, `prem`, `prokriti`, `bhoutik`, `hashi`, `rosona`, `jibon`, `adhyatmik`, `itihas`, `byango`, `kahini`.

**Story:** the same in `data/stories.json`, with ids like `g013`. Genres: `bhoy`, `rohosso`, `monosto`, `somaj`, `prem-golpo`, `romyo`.

**Song:** add an entry to `data/songs.json`. Genres: `original`, `hindi`, `english`. Give either `"drive":"<Google Drive file id>"` (the file must be shared with "Anyone with the link") or `"audio":"assets/audio/<file>"`. For a cover, name the original artist in `"by"`. For an original, `"lyrics"` can hold the id of the matching poem.

## Run it locally

```bash
python3 -m http.server
```

## Earlier version

`server.js`, `database.js` and `public/` are the first version of this project, a local Node.js and SQLite editor. The live site does not use them.

## Rights

All original poems, stories and songs © Sarder Junaid Ahmed. Covers belong to their original artists and writers. Fonts: Anek Bangla and Tiro Bangla, SIL Open Font License.
