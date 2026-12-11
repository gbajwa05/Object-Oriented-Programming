# Agent run log

`agent-runs.csv` is the invocation ledger. It starts with only the required header because creating agent definitions does not invoke an agent.

Columns: `run_id,timestamp,agent,task,status,report_path`. Use one row for each actual invocation of `developer`, `evaluator`, or `tester`. Generate a unique run ID when the invocation begins, such as a UUID. Use the real invocation start time in ISO 8601 format with a time zone. Use the configured agent name; do not invent an external platform agent ID. Describe the assigned task briefly and label setup/initialization, implementation, review, and testing separately. The report path is relative to this project root, for example `logs/tester/<run_id>.md`.

At invocation start, append one row with `STARTED` and reserve the report path. On completion, update only that row's status to `COMPLETED`; if the run stops early, use `INTERRUPTED` or `INCOMPLETE` as actually applicable. Preserve every previous row and report. A retry is a new invocation and gets a new ID. Quote CSV fields correctly when they contain commas, quotes, or newlines.

Store reports in `logs/developer/`, `logs/evaluator/`, or `logs/tester/`. Each report names its run ID and task, records work actually performed and evidence, and states limitations. Evaluator reports give a review outcome of `PASS` or `FAIL`. Tester reports mark each check `PASS`, `FAIL`, or `NOT RUN` and give exact commands or browser steps plus actual results. Browser checks are `NOT RUN` when browser access is unavailable. A Developer report records implementation and validation, not a fabricated review outcome.

`COMPLETED` counts finished invocations regardless of whether a review or test passed. Compute completed-run counts from CSV status and PASS/FAIL counts from the relevant report outcomes; do not equate them. The human decides milestone acceptance after the pipeline.
