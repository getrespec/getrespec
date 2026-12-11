# sync — Upload progress to the Respec web app

Run this only when the learner typed `/respec sync`. Never offer it, suggest it or run it on your own.

1. Run `node scripts/sync.mjs`.
   - Not connected: it says so. Suggest `/respec login`, then stop.
   - The learner hasn't agreed yet: it lists what would go up and what stays here, and uploads nothing. Show that list to the learner in their language, without leaving anything out, and ask whether to upload. Only on a clear yes, run the command it printed (`node scripts/sync.mjs --yes=<code>`). If that shows the list again, the login changed in between: show the new list and ask again. On anything else, say nothing was uploaded and stop.
   - Already agreed earlier: it uploads right away.
2. Relay the result in one or two lines, with the link it prints.
3. If the app refuses the upload because `state.json` doesn't match the schema, run `node scripts/check-state.mjs`, fix what it reports, and ask the learner to type `/respec sync` again.

The app keeps only the latest upload. The learner deletes it on the web: My account → Delete my data from Respec.
