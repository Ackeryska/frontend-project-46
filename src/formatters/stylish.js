const spacesCount = 4;
const leftShift = 2;

const getIndent = (depth, shift = 0) => ' '.repeat(depth * spacesCount - shift);

const isRecord = (value) => (
  typeof value === 'object' && value !== null && !Array.isArray(value)
);

const formatPrimitive = (value) => {
  if (value === null) {
    return 'null';
  }
  if (typeof value === 'string') {
    return value;
  }
  return `${value}`;
};

const stringify = (value, depth) => {
  if (!isRecord(value)) {
    return formatPrimitive(value);
  }

  const lines = Object.entries(value).map(
    ([key, val]) => `${getIndent(depth + 1)}${key}: ${stringify(val, depth + 1)}`,
  );

  return `{\n${lines.join('\n')}\n${getIndent(depth)}}`;
};

const formatStylish = (diff) => {
  const iter = (nodes, depth) => nodes.flatMap((node) => {
    const signIndent = getIndent(depth, leftShift);

    switch (node.type) {
      case 'added':
        return `${signIndent}+ ${node.key}: ${stringify(node.value, depth)}`;
      case 'removed':
        return `${signIndent}- ${node.key}: ${stringify(node.value, depth)}`;
      case 'unchanged':
        return `${signIndent}  ${node.key}: ${stringify(node.value, depth)}`;
      case 'changed':
        return [
          `${signIndent}- ${node.key}: ${stringify(node.oldValue, depth)}`,
          `${signIndent}+ ${node.key}: ${stringify(node.newValue, depth)}`,
        ];
      case 'nested': {
        const inner = iter(node.children, depth + 1).join('\n');
        return `${signIndent}  ${node.key}: {\n${inner}\n${getIndent(depth)}}`;
      }
      default:
        throw new Error(`Unknown node type: ${node.type}`);
    }
  });

  return `{\n${iter(diff, 1).join('\n')}\n}`;
};

export default formatStylish;
