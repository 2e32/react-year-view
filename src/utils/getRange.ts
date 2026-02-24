const generateRange = (from: number, to: number, step: number) => {
  const range = [];

  while (from <= to) {
    range.push(from);
    from += step;
  }

  return range;
};

const getRange = (from: number, to: number, defaultStep = 1) => {
  const [start, end] = from <= to ? [from, to] : [to, from];
  const step = Number.isFinite(defaultStep) && defaultStep > 0 ? defaultStep : 1;

  return generateRange(start, end, step);
};

export default getRange;
