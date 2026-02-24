const isValidOptionsPerRow = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 1;

export default isValidOptionsPerRow;
