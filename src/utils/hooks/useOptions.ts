import { useMemo } from 'react';

import type { YearViewProps } from '../../types';

import getDecadeYears from '../getDecadeYears';

type UseOptionsParams = Pick<YearViewProps, 'options' | 'reverse'> & {
  year: number;
};

const useOptions = ({ options, year, reverse }: UseOptionsParams) => {
  const years = useMemo(
    () => (Array.isArray(options) && options.length ? [...new Set(options)] : getDecadeYears(year)),
    [options, year]
  );

  const orderedYears = useMemo(() => (reverse ? [...years].reverse() : years), [years, reverse]);

  return orderedYears;
};

export default useOptions;
