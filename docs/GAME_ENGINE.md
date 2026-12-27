# Feesthal game-engine contract

This document is the checklist for every playable game added to Feesthal.

## Non-negotiable architecture

1. **Server-authoritative state.** The Durable Object owns phase, participants, deadlines, answers, scores and transitions. A browser only renders state and sends player intent.
2. **One serialized command queue per room.** WebSocket commands are processed in arrival order. Never let two commands mutate the same room state concurrently.
3. **Explicit phases.** Games use a documented state machine, for example: `lobby → briefing → playing → revealed → next round / completed`. A timer expiry is a server-side transition, not a browser-side decision.
4. **Fixed round participants.** Snapshot the eligible player IDs when a round starts. Do not recalculate the expected answer count from live connection status after the round has begun.
5. **Idempotent commands.** A player can answer once per round. Duplicate taps, reconnects and repeated messages must not award points twice or advance a round twice.
6. **Acknowledgements.** Every accepted/rejected player action receives a clear response. The UI must distinguish “sending”, “received”, “waiting”, “revealed” and “error”.
7. **One transition function.** All completion paths (everyone answered, timer expired, host reveal) call the same reveal/finish logic. Scoring must happen exactly once.
8. **Reconnect-safe state.** Persist the current game phase and state. Reconnecting clients receive the full authoritative snapshot and can continue without losing score.
9. **No silent failures.** Server errors are returned to the initiating client; rendering errors show a recovery state rather than leaving a blank game screen.

## Adding a game

A new game must define:

- A stable game ID and Dutch title/description.
- Its initial state and allowed phases.
- Its participant-selection rule.
- Valid player commands and validation rules.
- Server-side deadline behavior, if timed.
- A single scoring function that awards individual points (team membership never creates a team score).
- A client renderer for each phase.
- A reset/cleanup path and reconnect behavior.

## Required automated tests

For each game, add tests for:

- Two or more players joining and receiving the same initial state.
- One player acting while another has not acted yet.
- All participants acting, in either arrival order.
- Timer expiry while one or more participants have not acted.
- Duplicate actions and invalid actions.
- Disconnect/reconnect during a round.
- Scoring exactly once, including team mode where applicable.
- Host-only controls and the transition to the next round.

Run locally with `npm test` (Node.js 22 or newer).


## Implemented game notes

### Geo-raadsel
- The room snapshots connected participants at round start.
- The target coordinates and location name are server-only until reveal. Each player receives only their own submitted pin while the round is active.
- Guesses are latitude/longitude values validated by the server.
- Distance uses the haversine formula; a correct-location guess earns up to 5,000 points with exponential distance decay.
- In team mode, each team member receives the rounded average of the individual distance scores for that team. The score is still added to each player's personal total.

### Teken & Raad
- The drawer alone receives the secret word in personalized room state messages.
- Drawing strokes are validated, stored in the room and broadcast to all connected players. Reconnecting clients receive the stored drawing.
- In individual mode, the drawer rotates between players. In team mode, drawing alternates between teams; the opposing team guesses.
- Correct guesses are checked server-side. Guessers receive individual points; the drawer receives an individual bonus after the first correct guess.
- The round ends when all eligible guessers have solved the word or the server timer expires.
