import cn from 'classnames';

export const Rows = ({ className, ...rest }: React.ComponentPropsWithoutRef<'div'>) => (
  <div className={cn('e-year-view__rows', className)} {...rest} />
);

export const Row = ({ className, ...rest }: React.ComponentPropsWithoutRef<'div'>) => (
  <div className={cn('e-year-view__row', className)} {...rest} />
);

export const Cell = ({ className, ...rest }: React.ComponentPropsWithoutRef<'div'>) => (
  <div className={cn('e-year-view__row-item', className)} {...rest} />
);
