const isValidValue = (value: unknown): value is number => Number.isInteger(value);

export default isValidValue;
