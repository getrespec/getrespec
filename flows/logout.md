# logout — Disconnect this folder from the Respec web account

1. Run `node scripts/login.mjs --logout`. It signs the token out on the app and removes `RESPEC_TOKEN` from `learner/.env`.
2. Relay its message. Progress already uploaded stays in the web app until the learner deletes it there: My account → Delete my data from Respec.
