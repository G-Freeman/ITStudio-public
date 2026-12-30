export const modulo = (a, b) => b === 0 ? 0 : a % b;

export const addVectors = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export const scaleVector = (value, scale) => [value[0] * scale, value[1] * scale, value[2] * scale];
