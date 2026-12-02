# Plabosce

> Realtime AI-patient simulator for PLAB 2 / OSCE prep — international medical graduates practise clinical exam stations by talking to an AI patient out loud, then get structured feedback on each station.

**Status:** Not currently deployed — this repo is the Next.js application; its realtime voice agent lives in [orch-voice-agent](https://github.com/drayilara/orch-voice-agent).

PLAB 2 is the UK clinical exam international doctors must pass to practise. It's assessed as OSCE "stations" — timed role-plays with a simulated patient. Plabosce recreates that experience: a candidate picks a station, holds a live spoken conversation with an AI patient, and receives an assessment against the station's marking criteria. The engineering challenge is orchestrating a low-latency, server-side voice agent per session and grading the conversation afterwards.

## Architecture

The system is two deployables:

- **plabosce-app** (this repo) — a Next.js control plane: auth, station content, payments, and the LiveKit room + agent orchestration and assessment.
- **[orch-voice-agent](https://github.com/drayilara/orch-voice-agent)** — a Python [LiveKit Agents](https://docs.livekit.io/agents/) worker (the AI patient) that joins each room and runs the voice pipeline.

```mermaid
sequenceDiagram
  participant B as Browser (candidate)
  participant API as Next.js /api/agent-token
  participant LK as LiveKit Cloud
  participant AG as ORCH_VOICE_AGENT (Python)
  participant AS as /api/station-assessment

  B->>API: Start station (script, concerns, voice)
  API->>LK: Mint room token + dispatch agent (persona as metadata)
  AG->>LK: Join room
  Note over B,AG: Realtime WebRTC audio<br/>VAD → STT → LLM → TTS
  B-->>AG: speaks
  AG-->>B: AI patient replies
  B->>AS: End station (transcript)
  AS->>AS: runFullAssessment (LLM grading, background)
  AS-->>B: Score + structured feedback
```

## Why these choices

| Choice | Why for this use case | Alternative considered |
|--------|----------------------|------------------------|
| **LiveKit** (Rooms + Agents + explicit dispatch) | Needs low-latency, bidirectional browser↔server audio and turn-taking. LiveKit handles WebRTC transport and lets the server dispatch a dedicated agent into each room. | Raw WebRTC or Twilio voice — you build transport, turn detection, and scaling yourself. |
| **One agent dispatched per session, persona passed as room metadata** | Every station is a different patient. Spinning up one stateless agent per room, seeded with that station's script, keeps personas dynamic and the worker horizontally scalable. | A long-lived agent with hardcoded personas — can't vary per station, harder to scale. |
| **Silero VAD → AssemblyAI STT → OpenAI LLM → OpenAI TTS** | Clinical dialogue is turn-based, so reliable endpointing (VAD) and accurate transcription matter as much as the model's replies. Composing discrete stages keeps each swappable and the transcript available for grading. | A single speech-to-speech realtime model — less control over transcription and no clean transcript to assess. |
| **Transcript → LLM assessment, run as a background job** | An OSCE score is structured evaluation of what was said. Grading the transcript (offloaded to a background function with a timeout guard) makes feedback consistent and auditable. | Grading inline or human-only — slow and doesn't scale. |
| **Supabase + Stripe + Resend/Twilio** | Auth/data, subscription payments, and transactional email/SMS are undifferentiated — use managed services so effort stays on the exam engine. | Self-hosted auth/billing/messaging. |

## How a station runs

1. Candidate starts a station → `POST /api/agent-token`.
2. The server builds the patient persona from the station script (`simulationPrompt`), creates a LiveKit room, mints a 15-minute participant token, and dispatches `ORCH_VOICE_AGENT` into the room with the persona + chosen voice as metadata.
3. The Python agent joins and runs the voice loop: **Silero VAD** (turn-taking) → **AssemblyAI** (STT) → **OpenAI** (the patient's responses) → **OpenAI TTS** (voice).
4. Candidate and AI patient converse in real time over WebRTC.
5. On finish, `POST /api/station-assessment` runs `runFullAssessment` over the transcript as a background job and returns a score with structured feedback.

## Tech stack

- **App:** Next.js (App Router), React, TypeScript, Tailwind CSS
- **Realtime voice:** LiveKit (client + server SDK + Agents); the agent lives in [orch-voice-agent](https://github.com/drayilara/orch-voice-agent)
- **Voice pipeline:** Silero VAD, AssemblyAI STT, OpenAI LLM + TTS
- **Data & auth:** Supabase
- **Payments:** Stripe (checkout + webhooks)
- **Email / SMS:** Resend, Twilio
- **Observability:** structured Slack logging with per-request IDs

## Running locally

The app and the voice agent run together against a LiveKit Cloud project.

```bash
# 1. The app (this repo)
npm install
npm run dev            # http://localhost:3000

# 2. The agent (separate repo: orch-voice-agent)
pip install -r requirements.txt
python agent.py dev    # registers as ORCH_VOICE_AGENT and waits for dispatch
```

Environment (app): `LIVEKIT_URL`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET`, Supabase keys, `STRIPE_*`, `OPENAI_API_KEY`, `ASSEMBLYAI_API_KEY`, `RESEND_API_KEY`.
Environment (agent): `LIVEKIT_URL`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET`, `OPENAI_API_KEY`, `ASSEMBLYAI_API_KEY`.

## Contact

Sodiq Ayilara — [ayilarasodiq1@gmail.com](mailto:ayilarasodiq1@gmail.com) · [LinkedIn](https://linkedin.com/in/sodiq-ayilara-76b25b156)
