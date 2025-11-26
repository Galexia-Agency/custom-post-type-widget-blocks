#!/usr/bin/env node

/**
 * Minimal, cross-platform replacement for GNU msgfmt.
 * Converts a .po file to .mo using gettext-parser.
 *
 * Usage: node bin/msgfmt.js input.po [-o output.mo]
 */
const fs = require('fs');
const path = require('path');
const gettextParser = require('gettext-parser');

const args = process.argv.slice(2);

let input = null;
let output = null;

const pkgName = process.env.npm_package_name;

const substitutePackageName = (value) => {
	if (!pkgName || typeof value !== 'string') {
		return value;
	}

	return value.replace(/\$\{npm_package_name\}/g, pkgName);
};

for (let i = 0; i < args.length; i += 1) {
	const arg = args[i];
	if (arg === '-o' || arg === '--output') {
		output = substitutePackageName(args[i + 1]);
		i += 1;
		continue;
	}

	if (!arg.startsWith('-') && !input) {
		input = substitutePackageName(arg);
	}
}

if (!input) {
	console.error('Usage: node bin/msgfmt.js input.po [-o output.mo]');
	process.exit(1);
}

if (!output) {
	const parsed = path.parse(input);
	output = path.join(parsed.dir, `${parsed.name}.mo`);
}

try {
	const po = fs.readFileSync(input);
	const parsed = gettextParser.po.parse(po);
	const mo = gettextParser.mo.compile(parsed);
	fs.mkdirSync(path.dirname(output), { recursive: true });
	fs.writeFileSync(output, mo);
	console.log(`Compiled ${input} -> ${output}`);
} catch (error) {
	console.error(`Failed to compile ${input} -> ${output}`);
	console.error(error.message);
	process.exit(1);
}
