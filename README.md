# startpage

<p align="center">
  <img src="docs/flags/gb.svg" height="13" alt=""> <b>English</b> ·
  <img src="docs/flags/de.svg" height="13" alt=""> <a href="README.de.md">Deutsch</a>
</p>

---

A personal browser start page: link tiles grouped by topic, a clock and a Google search field.
Plain HTML, CSS and JavaScript, no build step and no server. The page itself is in German.

## Editing links

All tiles are in `links.js`, one line per tile. Logos are in `icons/` and are optional. Without
one, the tile shows the first letter of its name. Opening `index.html` locally is enough for a preview.

The page loads nothing from other servers. Only a search sends data to Google.

## License

Code: Apache 2.0, see `LICENSE`. Names and logos in `icons/` belong to their respective owners
and are not covered by the license. This is a private project with no connection to the linked sites.
