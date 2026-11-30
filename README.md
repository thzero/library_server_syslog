![GitHub package.json version](https://img.shields.io/github/package-json/v/thzero/library_server_syslog)
![David](https://img.shields.io/david/thzero/library_server_syslog)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

# library_server_syslog

A small syslog listener that prints each message it receives as one line.

## Configuration

| Variable | Default | Meaning |
|---|---|---|
| `SYSLOG_ADDRESS` | `127.0.0.1` | Interface to bind. Set `0.0.0.0` to accept messages from other hosts. |
| `SYSLOG_PORT` | `514` | UDP port to listen on. |

Control characters in received messages are printed as `\xNN` escapes, so a sender cannot forge extra log lines or send terminal escape sequences.
