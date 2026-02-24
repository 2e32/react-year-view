import { YEARS_PER_DECADE } from '../constants';

import getDecadeStartYear from './getDecadeStartYear';
import getRange from './getRange';

// Возвращает десятилетие, в которое входит год (список из 10 годов)
const getDecadeYears = (year: number) => {
  const startYear = getDecadeStartYear(year);
  const endYear = startYear + YEARS_PER_DECADE - 1;

  return getRange(startYear, endYear);
};

export default getDecadeYears;
