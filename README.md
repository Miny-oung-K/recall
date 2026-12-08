# Recall

A login-free study app with flashcards, Learn, challenging tests, confidence tracking, and smart question/answer import.

## Features

- Create and switch between study sets; add cards manually or paste an outline.
- Import PowerPoint (.pptx) or text-based PDF slide decks and review editable definition/cloze cards before saving.
- Search question and answer keywords across active sets; click a highlighted match to open the exact flashcard.
- Automatically remove section headings, bullets, and `Answer:` labels when importing.
- Delete sets with confirmation; restore them from **Recently deleted**.
- Select individual cards and choose **Study selected** to restrict Flashcards, Learn, and Test; **Study all cards** restores the full set. Selections are remembered per set on the current browser.
- Multiple-choice tests reuse existing answers with the closest word counts; no AI is needed.
- Confidence ratings: **Guessing**, **Somewhat sure**, or **Confident**.
- Focused review prioritizes confidently wrong answers, other mistakes, then correct but uncertain answers.
- If a question lacks three distinct, similar-length alternatives in the current study scope, it becomes a written-answer question.

## Run locally

Requires Node.js 22 or newer. There are no npm dependencies and no build step.

```sh
npm start
```

Open <http://localhost:5173>. You can study, import cards, delete/restore sets, and track confidence immediately; no account is required.

## Similar-length test choices

Choose **Test → Similar-length choices**. The app counts whitespace-separated words and chooses the three closest distinct existing answers from the current study scope (all cards or your applied selection). Candidates must be within 25% of the correct answer’s word count, with a minimum allowance of one word. Ties and final answer order are shuffled.

Answers are never generated, padded, shortened, or rewritten. Duplicate answers and superficial case/spacing/terminal-punctuation variants are excluded. When fewer than three suitable alternatives exist, the question becomes written recall. This reduces length clues but cannot guarantee that all options have the same length, topic, or format, or detect semantically equivalent answers. Review card content when creating sets.

Normal Test mode performs no AI requests and requires no API key. The repository retains the optional server-side AI endpoint for future integrations; it is not connected to the current Test UI.

## Deployment

You can deploy `dist/` to a static web host for every current UI feature. To run the included optional API server, use a **Node web service**:

- Runtime: Node.js 22+
- Start command: `npm start`
- Configure `OPENAI_API_KEY` using the host’s secret/environment settings.
- The server honors the host’s `PORT` variable and serves both the website and `/api/distractors` on the same origin.
- No application login or password is required.

GitHub Pages or another static host can serve `dist/`, but cannot run the AI endpoint. Static hosting supports the current test mode, confidence tracking, search, slide import, and card selection without an API. Updating GitHub alone does not deploy a new Node service; the existing ChatGPT Sites deployment is static.

### Request limits and caching

Defaults: 20 upstream generation attempts per UTC day per server, 6 per minute globally, at most 2 concurrent generations, and 5 cards per request. Large tests use batches of up to 5 cards. Failed upstream attempts also count toward the daily quota. Requests time out, input sizes are bounded, and duplicate/mismatched output is rejected.

The quota counter is written to `AI_USAGE_FILE` (default `.recall-data/usage.json`). Mount persistent storage there to preserve it across service restarts/redeployments. Use one server instance with that disk; a multi-instance deployment needs a shared quota store. These are request-count limits, not a guaranteed dollar spending cap; additionally configure API account spending controls as appropriate.

Generated alternatives are cached in server memory and in the current browser. Reusing browser-cached alternatives makes no new generation request. An edited question or answer gets a new cache key. The public endpoint has global caps rather than user accounts; it is suitable for a bounded class demo, not unrestricted large-scale traffic.

## Data and privacy

Sets, deleted sets, generated choices, and confidence history stay in localStorage on the current browser. They do not sync across devices. Deleted sets remain recoverable until restored or browser data is cleared. Confidence history is retained when a set is deleted and restored.

Only cards explicitly selected for AI generation are sent to the server/OpenAI. Server memory temporarily caches generated card text (up to 500 entries); the durable quota file contains only a date and count. No prompts, API keys, or responses are logged by the application.

The repository bundles Biology examples and Lecture 11. Browser-created sets are not committed to GitHub.

## Verify

```sh
npm run check
npm test
```

Tests cover output validation, mismatched and duplicate alternatives, secret-file protection, no-key fallback, persistent quotas, caching, confidence priorities, and empty/deleted library migration. Network API calls are mocked in automated tests; they incur no API charges.


## Slide-deck import

Choose **Import slide deck** in the sidebar. Supported formats: `.pptx` and text-based `.pdf`, up to 20 MB and 150 slides/pages, with a maximum of 200 draft cards per import. Older `.ppt` files and Google Slides should be exported first. Files are processed locally in the browser, not uploaded to the API or server.

Definition-style lines become question/answer cards; other substantial fact lines become fill-in-the-blank cards with answers copied directly from the source. Section/reference slides and very short lines are skipped. Each draft retains its slide number, title, and source text. Review/edit/delete drafts before saving. This deterministic importer does not use AI and does not infer facts from charts, diagrams, screenshots or scanned/image-only pages. Complex PDFs may require manual corrections to text order.

PDF.js 5.4.624 and fflate 0.8.2 are vendored under `dist/vendor/` for same-origin static hosting. Their licenses are included.

## Global search

Use the header search field to find words in questions and answers across active (not deleted) sets. Multiple words must all appear somewhere in the same card. Results highlight matching text and identify the set/card number; clicking one opens that card and switches its set to the full study scope so an earlier subset cannot hide it. Search is local to the current browser and requires no AI or account.
