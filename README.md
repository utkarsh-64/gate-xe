# GATE XE Practice

A static practice site for GATE Engineering Sciences (XE), built in the same style as the GATE Aptitude site. It covers Engineering Mathematics (XE-A, compulsory) and three optional sections: Materials Science (XE-C), Solid Mechanics (XE-D) and Thermodynamics (XE-E).

- **Your sections:** tick the two optional sections you will answer. The plan, topics, mixed practice and full mock then use only those, and you can switch at any time
- **Today:** a day-by-day plan that counts down to your exam date and rebalances if you miss a day
- **Notes:** full notes for Engineering Mathematics and all three sections, read directly on the site: concepts, formula tables, worked examples and practice questions with answers
- **Topics:** 34 topics with short notes and a common trap for each, a link to their part of the full notes, and 10-question practice sets
- **Questions:** 194 templates in GATE's three formats: MCQ, MSQ (one or more correct) and NAT (type a number). Most generate fresh numbers every time
- **Mock:** a full XE subject mock (XE-A 11 questions + 22 from each of your two sections = 55 questions, 85 marks, 150 minutes), plus section tests with the real section sizes. MCQs carry GATE negative marking; MSQ and NAT do not
- **Mistakes:** wrong answers come back after 1, 3 and 7 days, with new numbers where possible
- **Progress:** accuracy by topic and section, plus copy/paste backup to move between devices

Progress is stored in your browser. There is no server, account or tracking. General Aptitude (15 marks) is covered by the separate GATE Aptitude site.

The topics follow the XE syllabus used for GATE 2024 to 2026. Check the official GATE 2027 syllabus when it is released.

## Publish with GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save.

## Develop

Open `index.html` in a browser. The notes are written in Markdown in `notes/`; after editing them, run `node tools/build-notes.js` (needs pandoc) to refresh `js/articles.js`, which the site reads. After changing questions, run `node test/test.js` (needs Node and Python 3). It builds every template on hundreds of seeds, checks each question's shape and text, and re-solves the numeric answers independently from the question text. The re-solvers use numerical integration, contour sums, RK4, numerical beam deflection and root finding.
