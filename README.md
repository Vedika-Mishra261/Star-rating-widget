# Interactive Star Rating Widget

A clean, responsive 1–5 star rating widget built with HTML5, CSS3, and vanilla JavaScript. No frameworks, libraries, or build tools are required.

## Features

- Five clickable stars with golden highlighting up to the chosen rating
- Hover preview that temporarily highlights stars without changing the saved rating
- Dynamic rating text and a friendly message for every rating
- Reset button that returns the widget to its initial state
- Keyboard-accessible buttons, focus styles, and live region updates
- Responsive layout for mobile, tablet, and desktop screens

## Project structure

```text
star-rating-widget/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to run

Open `index.html` in a modern web browser.

Optionally, serve the folder locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customization

- Change the star colors with the `--star-idle` and `--star-active` variables in `style.css`.
- Edit the messages shown for each rating in the `ratingMessages` object in `script.js`.
- Adjust the card width by changing the `max-width` value of `.rating-card`.
