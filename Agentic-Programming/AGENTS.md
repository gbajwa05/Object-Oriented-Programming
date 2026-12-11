# Coin Clicker agent workflow

This project is governed by [Development_Doc_Coin_Clicker.md](Development_Doc_Coin_Clicker.md). Work from this directory as the project root so Codex can find the project-scoped definitions in `.codex/agents/`.

## Roles and handoffs

1. A human assigns a bounded milestone or correction task. Invoke `developer` to implement only that approved work and record its actual run.
2. Invoke `evaluator` after Developer finishes. Evaluator independently reviews requirements, correctness, SRP, ISP, and validation. Evaluator writes a report and does not edit game code.
3. If Evaluator finds a failure, return its findings to Developer for a separate correction run, then request a fresh evaluation.
4. Invoke `tester` after a passing evaluation. Tester independently runs available checks, records observed results, and does not fix game code. Browser checks are `NOT RUN` when browser access is unavailable.
5. If Tester finds a failure, return it to Developer for a separate correction run, followed by evaluation and testing again.
6. The human reviews the code, reports, and evidence and explicitly accepts or rejects the milestone. Agent reports never substitute for human acceptance.

Keep setup or initialization work distinct from implementation, review, and testing. Do not treat the presence of an agent definition as an invocation. Do not commit or push unless the human separately requests it.

## Run records

Follow [logs/README.md](logs/README.md). For each actual custom-agent invocation, create one unique `run_id`, record the real start timestamp and task in `logs/agent-runs.csv`, and write a report under that agent's directory. Update that same row with its completion status; never create a second row for the same invocation. Preserve existing entries and reports. Count completed invocations separately from report PASS/FAIL outcomes. Do not invent prior runs, timestamps, test results, or agent IDs.
