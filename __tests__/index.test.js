import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from 'vitest';
import genDiff from '../src/index.js';

const getFixturePath = (filename) => path.join(import.meta.dirname, '..', '__fixtures__', filename);

const readFixture = (filename) => readFileSync(getFixturePath(filename), 'utf-8')
  .replace(/^\uFEFF/, '')
  .replaceAll('\r\n', '\n')
  .replace(/\n$/, '');

test.each([
  ['file1.json', 'file2.json', undefined, 'expected_stylish.txt'],
  ['file1.yml', 'file2.yml', undefined, 'expected_stylish.txt'],
  ['file1.json', 'file2.json', 'stylish', 'expected_stylish.txt'],
  ['file1.yml', 'file2.yml', 'stylish', 'expected_stylish.txt'],
  ['file1.json', 'file2.json', 'plain', 'expected_plain.txt'],
  ['file1.yml', 'file2.yml', 'plain', 'expected_plain.txt'],
  ['file1.json', 'file2.json', 'json', 'expected_json.json'],
  ['file1.yml', 'file2.yml', 'json', 'expected_json.json'],
])('diff (%s, %s) in %s format', (file1, file2, formatName, expectedFile) => {
  const filepath1 = getFixturePath(file1);
  const filepath2 = getFixturePath(file2);
  const expected = readFixture(expectedFile);

  expect(genDiff(filepath1, filepath2, formatName)).toEqual(expected);
});
