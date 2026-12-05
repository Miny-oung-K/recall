# Recall

A browser-based study app with flashcards, Learn, and Test modes.

## Features

- Create and switch between multiple study sets.
- Add cards manually or paste questions and answers.
- Import bulleted outlines, automatically removing section headings and Answer: labels.
- Preview detected pairs before importing.
- Practice with flashcards and Learn, or take written and multiple-choice tests.
- Use reviewed same-topic distractors for the included Biology and Lecture 11 cards.
- Record Guessing, Somewhat sure, or Confident for each test answer.
- Review confident mistakes first and practice uncertain answers again.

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

## Challenging tests and confidence

Test mode includes three reviewed incorrect alternatives for each bundled Biology and Lecture 11 card. It does not generate new answers using a live AI API. Custom or edited cards without reviewed alternatives use written answers instead of unrelated filler options.

Confidence history is stored locally per set and question/answer pair. Focused review prioritizes confidently wrong answers, other wrong answers, then correct but uncertain answers. Confidence does not change the accuracy score.
