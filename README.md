# Recall

A browser-based study app with flashcards, Learn, and Test modes.

## Features

- Create and switch between multiple study sets.
- Add cards manually or paste questions and answers.
- Import bulleted outlines, automatically removing section headings and Answer: labels.
- Preview detected pairs before importing.
- Practice with flashcards and Learn, or take written and multiple-choice tests.

## Run locally

No dependencies or build step are required. From the repository directory:

```sh
python3 -m http.server 5173 --directory dist
```

Open http://localhost:5173 in your browser.

## Deploy

Serve the contents of `dist/` on a static web host.

## Storage

Study sets are saved in browser localStorage. They do not sync across browsers or devices. Browser-created sets are not included in this repository. The app includes the Biology sample and Lecture 11 as bundled starter content.
