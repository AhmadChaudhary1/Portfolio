# Ahmad Sajjad: Data Analyst Portfolio
HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step.

## Run it
Open `index.html` in a browser. Or run `python -m http.server` in this folder and visit http://localhost:8000.

## Folders
- `index.html` and the other `.html` files: one page per section
- `style.css`, `script.js`: shared by all pages
- `404.html`: not-found page
- `images/`, `assets/`: graphics
- `projects/`: case studies and project code
- `resume/`: PDF resume
- `docs/`: university documents

## Run the Python project
    cd projects/student-marks
    pip install pandas matplotlib
    python analyzer.py
    python -m unittest test_analyzer

## Run the C++ project
    cd projects/land-management
    g++ -std=c++17 main.cpp -o land
    ./land

## Add content
- Skill: add a list item on `skills.html`, then update the chart on `index.html`.
- Project: copy an `<article class="card">` on `projects.html`, set `data-tags`, and copy a case study page.
- Journal entry: copy a `<details>` block on `journal.html`.

## Important JavaScript (script.js)
1. **Menu:** toggles the `open` class and `aria-expanded`; Escape closes it.
2. **Theme:** sets `data-theme` on `<html>`, which swaps the CSS variables; saved with `localStorage` inside `try`.
3. **Back to top:** shows the button after scrolling down. The current page is marked with `aria-current`.
4. **Skill chart:** reads JSON from the page and lists the skills at the chosen level.
5. **Filters:** shows a card only if its `data-tags` contains the chosen filter; shows a message when none match.
6. **Form:** `preventDefault()` keeps the typed text; `errorFor()` checks each field; a `mailto:` link is built with `encodeURIComponent`.

## Disclosure
The website and all three project versions were made with AI assistance. Sample data and names are made up.

## Before submitting
- [ ] Read and run the rebuilt C++ program (or replace it with your original)
- [ ] Rewrite the three journal drafts with real experiences and dates
- [ ] Keep your certificate ready to show
- [ ] Confirm skill levels
- [ ] Add LinkedIn if your brief requires it
- [ ] Deploy and record the link
