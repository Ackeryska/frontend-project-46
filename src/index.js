import { readFileSync } from 'node:fs';
import path from 'node:path';
import parse from './parsers.js';
import buildDiff from './buildDiff.js';
import formatDiff from './formatters/index.js';

const resolvePath = (filepath) => path.resolve(process.cwd(), filepath);

const getFormat = (filepath) => path.extname(filepath).slice(1).toLowerCase();

const readFileData = (filepath) => {
  const fullPath = resolvePath(filepath);
  const content = readFileSync(fullPath, 'utf-8');
  const format = getFormat(fullPath);
  return parse(content, format);
};

const genDiff = (filepath1, filepath2, formatName = 'stylish') => {
  const data1 = readFileData(filepath1);
  const data2 = readFileData(filepath2);
  const diff = buildDiff(data1, data2);
  return formatDiff(diff, formatName);
};

export default genDiff;
