# login — Connect this folder to a Respec web account

The web app shows the learner's progress on any device after they upload it with `/respec sync`. `login` only connects this folder to their account; it uploads nothing.

1. Tell the learner what happens: a page opens in their browser; they sign in with GitHub if needed and press Connect if the page shows the same code you show them. The connection only lets `/respec sync` upload `learner/state.json`. The token is saved in `learner/.env`, which git ignores.
2. Run `node scripts/login.mjs`. It prints the link and the code first, then waits until the learner answers (the code is valid for 30 minutes). Run it as a background process if your tools allow, and show the learner the link and the code from its first two lines as soon as they appear. Otherwise ask the learner to run it in a separate terminal.
   - No browser on this machine (SSH, a container): add `--no-open` and give the learner the link.
3. Relay the result in one or two lines: connected (and as whom), cancelled, or expired (offer to run it again).
4. If it can't reach the app, check the address: the default is the hosted app. A learner using a local or self-hosted app sets `RESPEC_APP_URL` in `learner/.env`.

Never print, log or paste the token (`RESPEC_TOKEN`).
