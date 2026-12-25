# MOSTHS website demo

Unofficial demo by a freelance developer. Not published or endorsed by the school. The school seal and campus photo belong to their owners.

Plain HTML and CSS with one small script. No build step: open `index.html` in a browser, or upload the whole folder to any web host.

- `index.html`, `about.html`, `academics.html`, `campus.html`, `news.html`, `contact.html`: the six pages
- `css/style.css`: all styling. Colours are the variables at the top.
- `images/`: seal and campus photo, from the school's public Facebook page
- `fonts/`: Lexend and Source Sans 3, both under the SIL Open Font License

## Adding an event

Open `js/events.js` and copy one block in the list, then change the dates and text. Home shows the next three events and the News and events page shows all of them. Past events disappear by themselves.

## Adding news

In `news.html`, copy one `<li>...</li>` inside `<ul class="news">`, paste it at the top, and change the date, title and text. The three newest items also appear in `index.html`.

The header and footer repeat on every page, so change them in all six files.

## Animation

The effects are together at the end of `css/style.css`; the scroll effect is the last block of `js/site.js`. They switch off for visitors whose device is set to reduce motion.

## Sources

- Enrollment (SY 2024-2025), staff, facilities and FY 2025 budget: DepEd data in the TeacherPH school profile
- History and law: the school's Facebook page, Mapcarta, and Republic Act No. 8698
- Events: DepEd school calendar for SY 2026-2027 (DepEd Order No. 9, s. 2026), as published by education news sites
- News: the school's Facebook posts and the USTP website, 2026
