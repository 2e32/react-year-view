import cn from 'classnames';

import type { YearProps } from '../types';

const Year = (props: YearProps) => {
  const {
    value,
    className,
    selected = false,
    current = false,
    onClick,
    onChange,
    ...rest
  }: YearProps = props;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onChange?.(value);
    onClick?.(e);
  };

  return (
    <button
      {...rest}
      type="button"
      className={cn(
        'e-year-view__year',
        {
          'e-year-view__year--selected': selected,
          'e-year-view__year--current': current && !selected,
        },
        className
      )}
      onClick={handleClick}
    />
  );
};

export default Year;
