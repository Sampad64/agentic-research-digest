# Agentic Research Digest

An event-driven, AI-powered backend system built using **Motia** that demonstrates
agentic workflows, background jobs, scheduled execution, and stateful orchestration.

This project was built as part of a hackathon to showcase Motia’s core model of
**Steps, Flows, Events, Cron jobs, State, and Observability**.

---

## 🚀 Overview

**Agentic Research Digest** ingests a research topic, fetches relevant content,
uses an AI agent to decide whether a digest should be generated, and orchestrates
a multi-step workflow to summarize and persist the result.

The same workflow can be triggered:
- Manually via an HTTP API
- Automatically via a scheduled cron job

The frontend is intentionally minimal — all intelligence and orchestration live in the backend.

---

## 🧠 Why Motia?

This project is designed to highlight Motia’s strengths:

- Unified workflows across APIs, background jobs, and cron
- Event-driven architecture with loose coupling
- Agentic decision-making using AI
- Built-in observability and state management
- Clean separation between triggers and execution logic

---

## 🏗️ Architecture



---

## 🔁 Workflow Components

### 1. RunDigestAPI (API Step)
- HTTP endpoint: `POST /run-digest`
- Accepts a research topic
- Emits the `run-digest` event
- Returns immediately (`digest started`)

### 2. DailyDigestCron (Cron Step)
- Native Motia cron step
- Runs automatically once per day
- Emits the same `run-digest` event
- Reuses the exact same workflow as the API trigger

### 3. FetchArticles (Event Step)
- Subscribes to `run-digest`
- Fetches or simulates relevant articles
- Emits `articles-fetched`

### 4. AgentDecision (Agentic Step)
- Evaluates the fetched articles
- Decides whether to proceed or skip
- Dynamically controls the workflow path
- Emits either:
  - `generate-digest`
  - `skip-digest`

### 5. SummarizeDigest (AI Step)
- Uses an LLM (or mock AI) to summarize content
- Produces a concise research digest
- Emits `digest-ready`

### 6. StoreDigest (State Step)
- Persists generated digests using Motia state
- Enables auditability and future extensions

### 7. SkipDigest (Optional Branch)
- Handles cases where the agent decides not to proceed
- Keeps all workflow paths explicit and observable

---

## 🤖 Agentic Behavior

The system is **agent-driven**, not rule-driven.

Instead of always producing output:
- The agent evaluates whether enough meaningful content exists
- It decides whether generating a digest is worthwhile
- The workflow branches dynamically based on this decision

This demonstrates true agentic orchestration rather than static pipelines.

---

## 🔍 Observability

Motia provides built-in observability through:
- Structured step-level logs
- Event emission tracking
- Branching visibility
- State write confirmations

All workflow executions can be inspected using the Motia workbench.

---

## 🖥️ Frontend

A minimal static frontend is included to demonstrate end-to-end usage.

The frontend:
- Accepts a research topic
- Calls the backend API
- Displays immediate status feedback

All business logic and orchestration remain in the backend.

---

## ▶️ Running the Project

### Install dependencies
```bash
npm install
npx motia dev
