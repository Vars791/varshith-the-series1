# Plainly AI

[Open the writing editor](https://plainly-ai.pages.dev/) · [Try the code editor](https://plainly-ai.pages.dev/code-humanizer) · [Explore detection](https://plainly-ai.pages.dev/#ai-detection)

I built Plainly to answer a question I kept running into with AI editors. When a tool rewrites a paragraph or reformats a query, how do I know what it changed?

## Try two examples

**Writing** — Paste “We are in the process of reviewing your application. Priya may respond by Friday.” Compare the draft and revision. Check that Priya’s name, the deadline and the uncertainty in “may” survive the edit.

**Code** — Select SQL and analyze the following query. Then review the formatting changes before accepting them.

```sql
select name from users where active=true;
```

The code workspace supports 21 languages and formats. Checks vary by language. The SQL analyzer parses the query locally without connecting to a database.

## Engineering decisions

- **Editing modes** — Instant applies local rules. The optional Cloudflare Workers AI mode sends selected content and editing instructions to the cloud after confirmation.
- **Review** — Side-by-side comparisons let users inspect a rewrite. The code editor uses CodeMirror 6 and supports accepting or rejecting edits individually.
- **Accounts** — Firebase Authentication handles Google sign-in. Cloudflare Pages hosts the app, with Workers and D1 supporting server-side features.
- **Detection** — The detector reports model scores, which can change with formatting and context. A score cannot establish authorship or measure what fraction of a document someone wrote with AI.

This is a public project walkthrough. The production application source and customer data are excluded.
