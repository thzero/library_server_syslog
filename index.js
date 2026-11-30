import syslogServer from 'syslog-server';

const address = process.env.SYSLOG_ADDRESS || '127.0.0.1';
const port = Number(process.env.SYSLOG_PORT || 514);

// eslint-disable-next-line no-control-regex
const controls = /[\x00-\x1f\x7f-\x9f]/g;
const clean = (value) => String((value === undefined || value === null) ? '' : value).replace(controls, (character) => '\\x' + character.charCodeAt(0).toString(16).padStart(2, '0'));

const server = new syslogServer();

// One line per message. This was five console.log calls per message, the last
// of them inspecting the whole object, and each a synchronous write.
server.on('message', (value) => {
	const date = value.date instanceof Date ? value.date.toISOString() : value.date;
	console.log(`${clean(date)} ${clean(value.host)} ${clean(value.protocol)} ${clean(value.message)}`);
});

server.on('error', (err) => {
	console.error(`syslog server error: ${err && err.message ? err.message : err}`);
});

server.start({ address, port }).catch((err) => {
	console.error(`syslog server failed to start on ${address}:${port}: ${err && err.message ? err.message : err}`);
	process.exitCode = 1;
});
