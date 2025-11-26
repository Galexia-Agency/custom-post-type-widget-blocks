#!/usr/bin/env node

/**
 * Replace the po2json package.json "main" entry with index.js.
 * This mirrors the previous shell-based cp/sed workaround but works on Windows.
 */
const fs = require('fs');
const path = require('path');

const packageJsonPath = path.join(__dirname, '..', 'node_modules', 'po2json', 'package.json');
const backupPath = `${packageJsonPath}.org`;

try {
	const original = fs.readFileSync(packageJsonPath, 'utf8');
	fs.writeFileSync(backupPath, original);

	const json = JSON.parse(original);
	if (json.main === './lib/po2json') {
		json.main = 'index.js';
	}

	fs.writeFileSync(packageJsonPath, `${JSON.stringify(json, null, 2)}\n`);
	console.log(`Patched po2json package.json main to "${json.main}"`);
} catch (error) {
	console.error('Failed to patch po2json package.json');
	console.error(error.message);
	process.exit(1);
}
