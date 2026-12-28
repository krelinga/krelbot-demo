# krelbot-demo

This repository shows a finished setup of [krelbot](https://github.com/krelinga/krelbot), a bot that reviews pull requests with Claude Code. The code is only there to have something to review.

**What to look at:**

- **[The open pull requests](https://github.com/krelinga/krelbot-demo/pulls)** are examples of reviews. Each description says what it shows. They stay open on purpose.
- **[The rulesets](https://github.com/krelinga/krelbot-demo/rules)** stop anything from merging without krelbot's approval.
- **`.github/workflows/krelbot.yml`** starts a review when `krelbot` is requested.
- **`.github/CODEOWNERS`** names the files that also need the owner's review. GitHub does not ask for that on the owner's own pull requests.
- **`CLAUDE.md`** tells agents how to get a pull request reviewed.

All of this was set up with [krelbot's setup script](https://github.com/krelinga/krelbot/tree/main/setup). To set up another repository, use the script instead of copying files from here, because the rulesets are not in any file.

Run the tests with `npm test`.
