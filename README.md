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

## Challenge · Stop a release on a deteriorating cohort

The aggregate report improves, but the priority cohort regresses. Apply the comparison and evidence policy to each required slice as well as the aggregate. Preserve absent or ambiguous labels as exclusions from paired accuracy. Keep them visible as missing evidence. A slice with no meaningful paired comparison must remain blocked. Show one boundary case and one small-cohort regression.
