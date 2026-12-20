# Justin Simmons — Portfolio

Source for my portfolio site: **<https://fredthelifeguard.github.io/portfolio/>**

The site collects selected work from my Master's in Artificial Intelligence and Data Analytics at
Indiana Wesleyan University and from my practice in IT. Each entry says what the piece is, what it
contributes, who it is for, and why it is useful.

## What is here

| Work | Format |
|---|---|
| Machine Learning Algorithm Types | One-page reference sheet (PDF) |
| A Neural Network Is a Help Desk | Fourteen-slide presentation (PDF) |
| Before the First Answer | One-page infographic on training a large language model (PDF) |
| Lifting the Veil, Partway | One-page infographic on explainable AI (PDF) |
| From Glass Box to Black Box | One-page decision matrix on model selection and explainability (PDF) |
| Machine Learning vs. Deep Learning | Short paper and infographic (PDF) |
| AI Leadership & Governance Framework | Written framework, version 2 (PDF) |
| AI/ML History Timeline | Interactive timeline |

## How it is built

A static site with no build step and no dependencies: plain HTML, CSS and JavaScript, served by
GitHub Pages from the `main` branch.

- `index.html` and `styles.css` hold the page and its design.
- `artifacts.js` holds the list of work. Adding, removing or reordering an entry there is all it
  takes to change the page.
- `app.js` builds the page from that list.

## Contact

Contact details are on the [site](https://fredthelifeguard.github.io/portfolio/#contact).
