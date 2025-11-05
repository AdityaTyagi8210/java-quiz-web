# Java Quiz (static)

This is a small, responsive, vanilla-JS quiz app focusing on Java topics. Files are under the `project/` folder.

How to run

- Open `project/index.html` directly in a browser (works for most browsers).
- Or serve the folder locally (recommended):

```bash
# from the repo root
python3 -m http.server 8000 --directory project
# then open http://localhost:8000
```

Or with Node (if you have http-server):

```bash
npx http-server project -p 8000
# then open http://localhost:8000
```

Notes
- Questions are in `project/questions.json` (id, question, options array, answer index, explanation).
- The UI is mobile-first and accessible via keyboard.
