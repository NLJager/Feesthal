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

### Wereldraadsel
- Each round selects one hidden landmark or place from the location bank and offers four shuffled answer choices.
- Three clues are released in sequence by Durable Object alarms: continent, country, then a descriptive clue.
- Each player gets one attempt per clue stage. A wrong answer unlocks a fresh attempt at the next clue; a correct answer locks that player for the round.
- Correct answers earn 1,000 / 700 / 400 points depending on the clue stage. The hidden answer and location details are not sent to clients until reveal.
- In team mode, the average of each team member’s earned points is credited individually to every team member.

### Teken & Raad
- The drawer alone receives the secret word in personalized room state messages.
- Drawing strokes are validated, stored in the room and broadcast to all connected players. Reconnecting clients receive the stored drawing.
- In individual mode, the drawer rotates between players. In team mode, drawing alternates between teams; the opposing team guesses.
- Correct guesses are checked server-side. Guessers receive individual points; the drawer receives an individual bonus after the first correct guess.
- The round ends when all eligible guessers have solved the word or the server timer expires.


### Schat het!
- Eight rounds are selected without repeating questions within a match.
- The answer and explanation remain server-side until the round is revealed.
- Each connected participant can submit one finite non-negative estimate per round; the server rejects invalid and duplicate submissions.
- Accuracy score is based on relative error: exact is 1,000 points, and the score decreases linearly to zero at an error of 100% or more.
- Team mode credits each member individually with the rounded average of their team's estimate scores.
