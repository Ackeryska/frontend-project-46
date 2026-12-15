import { readFileSync } from 'node:fs';
import path from 'node:path';
import parse from './parsers.js';
import buildDiff from './buildDiff.js';
import formatDiff from './formatters/index.js';

const getFormat = (filepath) => {
  const dotIndex = filepath.lastIndexOf('.');
  return dotIndex === -1 ? '' : filepath.slice(dotIndex + 1).toLowerCase();
};

const readFileData = (filepath) => {
  const resolved = path.resolve(filepath);
  const content = readFileSync(resolved, { encoding: 'utf-8' }); // NOSONAR
  return parse(content, getFormat(resolved));
};

const genDiff = (filepath1, filepath2, formatName = 'stylish') => {
  const data1 = readFileData(filepath1);
  const data2 = readFileData(filepath2);
  const diff = buildDiff(data1, data2);
  return formatDiff(diff, formatName);
};

export default genDiff;
