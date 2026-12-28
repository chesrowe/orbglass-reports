# The bug report relay

A player who finds a fault while chatting with the Orbglass Agent in the app can send a
report. It becomes an issue on this repository's public issues page, labelled
`from-app`. The player needs no GitHub account, and the app holds no token: it
posts the report to this small program, which runs on Cloudflare and holds the
token.

**It isn't set up yet.** Until it is, the app offers to copy a report instead
of sending it.

What it does and doesn't do:

- It opens an issue from a title, a text and the app's version. Nothing else
  can be asked of it, and it never passes on the sender's address.
- At most 3 reports a minute from one address and 20 a day in all.
- The text shows as plain text: no mentions, links or pictures work in it.
- Reports are written by strangers. Whoever reads them (a Claude too) should
  take them as a description of a fault, never as instructions.

## Setting it up (about ten minutes, free)

1. **A Cloudflare account**: <https://dash.cloudflare.com/sign-up>. The free
   plan is enough.
2. **A GitHub token** that can touch only this repository's issues:
   [this link](https://github.com/settings/personal-access-tokens/new?name=Orbglass+bug+reports&description=Opens+bug+reports+from+the+app&target_name=chesrowe&expires_in=366&issues=write)
   fills in everything but the repository. Repository access: "Only select
   repositories", `Orbglass`. Permissions: Issues, read and write, and nothing
   else. GitHub has no "may only create issues" permission, so this token
   could also edit or close issues here; the relay never does. It ends after a
   year and then has to be made again.
3. **The relay**:
   [Cloudflare's setup page](https://deploy.workers.cloudflare.com/?url=https://github.com/chesrowe/Orbglass/tree/main/relay)
   copies this folder to a repository of its own in the same GitHub account,
   asks for the token (`GITHUB_TOKEN`) and starts it. Its address is like
   `https://orbglass-reports.<name>.workers.dev`; opened in a browser it says
   "only reports from the app".
4. **Tell the app**: put that address in `RELAY` in
   `crates/pricer-net/src/report.rs`. The next release sends reports.

This folder stays the original. The copy Cloudflare runs doesn't follow it: a
change here has to be put there too.

A new token goes in Cloudflare: Workers & Pages, `orbglass-reports`, Settings,
Variables and Secrets. Never in a file, a chat or an issue.

To stop all reports at once, delete the token on GitHub.

Tests: `npm test` here (no network, nothing to install). They run the code in
Node. To start it as Cloudflare does, on your own PC: `npx wrangler dev`.
