# Evaluation Release Pipeline

An offline replay tool for evaluating a change to a document-triage assistant. It pairs versioned results and labels, reports slices against a release policy, and audits grader evidence for a separate written exercise. The data is synthetic.

Node.js 22+ and Git are required.

```sh
npm ci
npm start
npm run audit
npm test
```

The CLI reads the frozen files in `fixtures/`. It writes JSON reports with stable case IDs and reasons for release decisions. `src/data/` loads the fixtures. `src/metrics/` matches labelled cases. `src/policy/gate.mjs` decides which result can ship. `src/audit/` checks evidence recorded by a grader. Use the smallest useful trace to explain a decision.

The pinned challenge and its success criteria are available from [AceStack AI](https://acestack.ai/repository-interview). Only the selected regression fails on the starter. Run `node --test test/smoke.test.mjs` to verify unrelated flows.

## Challenge · Tie grader citations to the requirements they support

A grader attaches exact quotations to high marks. The audit accepts swapped passages even when they support a different requirement. Use the stipulated evidence spans to check whether an awarded criterion has support. Keep valid shared evidence and honest partial credit. Missing, incorrect or unrelated citations must trigger review with an observable reason. Add a counterexample and show how your audit deals with a conflicting number.
