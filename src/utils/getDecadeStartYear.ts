import { YEARS_PER_DECADE } from '../constants';

import floorToMultiple from './floorToMultiple';

/**
 * Возвращает год начала десятилетия.
 * @param {Number} year Год, для которого надо определить начало десятилетия.
 * @returns {Number} Год, с которого начинается десятилетие.
 *
 * @example
 * getDecadeStartYear(1995); //=> 1990
 * getDecadeStartYear(2000); //=> 2000
 * getDecadeStartYear(2003); //=> 2000
 * getDecadeStartYear(2014); //=> 2010
 */
const getDecadeStartYear = (year: number) => floorToMultiple(year, YEARS_PER_DECADE);

export default getDecadeStartYear;
