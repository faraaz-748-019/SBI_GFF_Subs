# SBI Sarathi - Agentic Life-Event Co-Pilot

## Overview
SBI Sarathi is a multi-agent orchestration pipeline designed to proactively detect customer life events (e.g., salary hikes, new jobs) and trigger compliance-gated, highly contextual banking nudges. 

This prototype is built specifically for the **Global Fintech Fest 2026 Hackathon**.

## Tech Stack
- **Frontend/Backend**: Next.js (App Router), React, Vanilla CSS.
- **Database**: SQLite (via `better-sqlite3`) for persistent demo data.
- **Generative AI**: `@google/generative-ai` (with reliable mock fallbacks to guarantee offline/key-less demo execution).

## Setup & Run Instructions

This prototype is built to run flawlessly in under a minute without relying on external cloud dependencies.

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Start the development server**:
   ```bash
   npm run dev
   ```
3. **Open the App**:
   Navigate to [http://localhost:3000](http://localhost:3000)

*(Optional)* If you have a Google Gemini API Key, create a `.env.local` file in the root directory and add: `GEMINI_API_KEY="your_key_here"`. If not, the app gracefully falls back to mock templates.

## Suggested 3-Minute Demo Script (Mapped to Jury Criteria)

1. **User Experience & Innovation**: Start on the **Customer View** (Home). Show the sleek, mobile-first banking interface. Click "Run: Approved Scenario". A proactive nudge for a premium FD will slide in. Mention how it feels native and non-intrusive.
2. **Technical Feasibility**: Navigate to the **Agent Trace** tab. Show the jury how this isn't just a chatbot, but a 5-agent pipeline. Explain the handoff from Signal Agent -> Orchestrator -> Conversational -> Guardrail -> Delivery.
3. **Regulatory Readiness (Crucial)**: Go back to the **Customer View** and click "Run: Blocked Scenario". Then navigate to the **Compliance** tab. Show that the action was explicitly blocked because the customer had not provided DPDP consent. Highlight how the Guardrail Agent protects the bank from regulatory breaches.
4. **Scalability**: Navigate to the **Playbooks** tab. Open the "Add New Playbook" wizard. Show how a non-technical product manager can instantly configure a new trigger (e.g., childbirth -> Sukanya Samriddhi) without writing code.
5. **Business Potential**: End on the **Analytics** tab. Show the Conversion Funnel and Engagement Score trend, proving that proactive nudges lead to measurable business outcomes.
