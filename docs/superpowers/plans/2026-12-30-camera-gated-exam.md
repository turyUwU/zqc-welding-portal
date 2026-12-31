# Camera-Gated Exam and Certificate UI Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Hide the certificate UI, require an active webcam before an exam begins, and pause the exam with a clear recovery action when the camera or tab focus is lost.

**Architecture:** Keep certificate APIs/data intact but remove certificate navigation/actions from the candidate UI. Add a browser-only camera gate in `public/app.mjs` with a preview dialog and runner status; camera loss and tab changes pause the client timer rather than auto-rejecting a candidate.

**Tech Stack:** Vanilla HTML/CSS/ES modules, Node test runner, browser MediaDevices API.

**Spec:** User-approved option A in conversation.

## Global Constraints
- Do not perform face-angle recognition or automatically reject a candidate.
- Camera must be active before `/api/exams/start` is called.
- Preserve existing certificate APIs and stored records.
- Keep existing exam rules and question banks unless explicitly changed later.

## Review Focus
- Camera permission denied: show a recoverable error and do not start the exam.
- Camera track ends during the exam: pause timer and lock actions until recovery.
- Tab becomes hidden: pause timer and show an attention warning.
- Certificate links/hash access: redirect away from the hidden certificate panel without breaking APIs.

### Task 1: Candidate UI
- Add camera preflight dialog and runner camera status markup.
- Hide certificate navigation/actions while retaining backend endpoints.

### Task 2: Browser proctor gate
- Implement `ensureExamCamera()` and pause/resume handlers in `public/app.mjs`.
- Start the exam only after camera success; clean stream on finish/abort/logout.

### Task 3: Verification
- Run `npm test`, syntax checks, and browser smoke test against the running server.
