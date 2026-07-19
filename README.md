# GitHub User Activity

A simple Node.js CLI that fetches a GitHub user's recent activity and displays it in the terminal.

Based on the [roadmap.sh GitHub User Activity](https://roadmap.sh/projects/github-user-activity) project.

## Features

- Accepts a GitHub username as a command-line argument
- Fetches recent events from the GitHub API using Node's built-in `https` module (no external fetch libraries)
- Displays friendly activity lines (`PushEvent`, `WatchEvent`, `IssuesEvent`, and others)
- Handles missing username, non-200 API responses, empty activity, and network errors

## Requirements

- Node.js (v18+ recommended; tested with v22)
- No external libraries for fetching
- No Express — this is a CLI, not a web server

## Setup

```bash
npm init -y   # already done if you have package.json
```

No `npm install` needed — built-in modules only.

## How to run

```bash
node github-user-activity.js <username>
```

Or:

```bash
npm start
```

(`npm start` runs the script; pass the username with `node` directly.)

### Example

```bash
node github-user-activity.js dtzul04
```

Example output:

```text
- Pushed to Dtzul04/Magnifit (main)
- Starred Dtzul04/Tic-Tac-Toe
- opened an issue on owner/repo
- CreateEvent in Dtzul04/Some-Repo
```

## API

```text
GET https://api.github.com/users/<username>/events
```

Docs: [GitHub REST API – Events](https://docs.github.com/en/rest/activity/events)

**Note:** The Events API no longer includes commit lists/counts on `PushEvent` payloads. This CLI shows the branch name from `payload.ref` instead of a commit count.

## Project structure

```text
.
├── github-user-activity.js   # CLI entry point
├── package.json
└── README.md
```

## Error handling

| Case | Behavior |
|------|----------|
| Missing username | Prints error and exits with code `1` |
| Non-200 response (e.g. invalid user) | Prints status error and stops |
| No recent activity | Prints a clear message |
| Network failure | Prints request error and exits with code `1` |

## Notes for learning

1. `process.argv` is an array of CLI arguments (not a function). The username is at index `2`.
2. GitHub requires a `User-Agent` header on API requests.
3. Use `GET` only — we are reading data from GitHub.
