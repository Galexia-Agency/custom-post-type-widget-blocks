#!/usr/bin/env node

/**
 * Run po2json for the Japanese locale in a cross-platform way.
 */
const path = require('path');
const { spawnSync } = require('child_process');

const pkgName = process.env.npm_package_name || require('../package.json').name;
const po2jsonBin = require.resolve('po2json/bin/po2json');

const poFile = path.join('languages', `${pkgName}-ja.po`);
const jsonFile = path.join('languages', `${pkgName}-ja-${pkgName}-editor-script.json`);

const result = spawnSync(process.execPath, [po2jsonBin, poFile, jsonFile, '-f', 'jed'], {
	stdio: 'inherit',
});

process.exit(result.status ?? 1);
