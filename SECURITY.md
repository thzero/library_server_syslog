# Security policy

## Supported versions

| Version | Supported |
|---|---|
| 0.12.x | Yes |
| Older | No |

Only the latest minor release receives security fixes. Upgrade before reporting.

## Reporting a vulnerability

Do not open a public issue for a security problem.

Report it privately through [GitHub security advisories](https://github.com/thzero/library_server_syslog/security/advisories/new). Include:

- the version of `@thzero/library_server_syslog` affected
- a description of the problem and its impact
- steps or code to reproduce it

You should get an acknowledgment within 7 days. Once a fix is released the advisory is published with credit to the reporter, unless you ask otherwise.

## Deployment notes

- The server listens for unauthenticated syslog messages. Bind it to a trusted interface and firewall the port.
- It binds `127.0.0.1` by default. Only set `SYSLOG_ADDRESS` to a wider interface on a trusted network.
- Control characters in messages are escaped before printing.
