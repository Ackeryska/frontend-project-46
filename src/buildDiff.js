const isPlainObject = (value) => (
  typeof value === 'object' && value !== null && !Array.isArray(value)
);

const buildDiff = (data1, data2) => {
  const keys = Array.from(new Set([...Object.keys(data1), ...Object.keys(data2)]))
    .toSorted((a, b) => a.localeCompare(b));

  return keys.map((key) => {
    const hasInFirst = Object.hasOwn(data1, key);
    const hasInSecond = Object.hasOwn(data2, key);

    if (!hasInSecond) {
      return { key, type: 'removed', value: data1[key] };
    }

    if (!hasInFirst) {
      return { key, type: 'added', value: data2[key] };
    }

    const value1 = data1[key];
    const value2 = data2[key];

    if (isPlainObject(value1) && isPlainObject(value2)) {
      return { key, type: 'nested', children: buildDiff(value1, value2) };
    }

    if (!Object.is(value1, value2)) {
      return {
        key,
        type: 'changed',
        oldValue: value1,
        newValue: value2,
      };
    }

    return { key, type: 'unchanged', value: value1 };
  });
};

export default buildDiff;
