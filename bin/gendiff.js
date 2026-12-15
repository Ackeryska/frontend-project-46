#!/usr/bin/env node

import { parseArgs } from 'node:util';
import pkg from '../package.json' with { type: 'json' };
import genDiff from '../src/index.js';

const helpText = `Usage: gendiff [options] <filepath1> <filepath2>

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -f, --format <type>  output format
  -h, --help           display help for command`;

const { values, positionals } = parseArgs({
  options: {
    format: {
      type: 'string',
      short: 'f',
    },
    version: {
      type: 'boolean',
      short: 'V',
    },
    help: {
      type: 'boolean',
      short: 'h',
    },
  },
  allowPositionals: true,
});

if (values.help) {
  console.log(helpText);
} else if (values.version) {
  console.log(pkg.version);
} else if (positionals.length === 2) {
  const [filepath1, filepath2] = positionals;
  console.log(genDiff(filepath1, filepath2, values.format));
}
