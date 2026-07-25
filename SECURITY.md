# Security notes

## What was changed

The Firebase config was hardcoded in `index.html`. It is now loaded at runtime
from `config.js`, which is gitignored. `index.html` shows a clear error if the
config is absent.

## The config that was in the repo was NOT a live credential

Checked before removing it:

| Check | Result |
|---|---|
| Google API key validity | `API key not valid. Please pass a valid API key.` |
| `golf-betting-public` Realtime Database | HTTP 404 — the database does not exist |
| `messagingSenderId` | `987654321` — placeholder |
| `appId` | `1:987654321:web:xyz789` — placeholder |
| Code comment | "Public Firebase config for testing" |

So there was nothing to revoke or rotate. **Do not go hunting for this key in
Google Cloud Console — it was never issued.** The change above is prevention:
this repo is public, and it previously had a config-shaped slot that a real key
would have been pasted straight into.

## A Firebase web API key is not a secret

This is the part people usually get wrong. Google
[documents it explicitly](https://firebase.google.com/docs/projects/api-keys):
a Firebase web API key identifies your project to Google. It is not an
authorisation token, it grants no data access on its own, and it is meant to be
visible in client code. You cannot hide it in a browser app — a proxy would not
help, because the browser still has to talk to Firebase.

Moving it out of git is good hygiene. It is not the security control.

## What actually protects the app

**1. Firebase Security Rules — this is the real control.**
An open Realtime Database is world-readable and world-writable regardless of
where the key lives. Check Firebase Console → Realtime Database → Rules. If it
says `".read": true, ".write": true`, anyone on the internet can read and wipe
your data. Lock it to authenticated users, or scope it per-session.

**2. API key restrictions.**
Google Cloud Console → APIs & Services → Credentials → your key:
- *Application restrictions* → **HTTP referrers**, listing only your own domains.
- *API restrictions* → **Restrict key** to only the APIs this app uses.
This is what stops an unrestricted key being lifted and used against billable
Google APIs (Maps, Places, etc.) at your expense.

**3. If you ever add a genuine secret** (a service-account key, an admin token,
a third-party API key), it must never reach the browser at all. Put it behind a
server-side proxy — same pattern as `revive-ai-worker.js` in the
syndicate-board-games repo, where a Cloudflare Worker holds the token and the
client only ever calls the Worker.
