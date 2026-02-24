import cn from 'classnames';

const EmptyYear = ({ className, ...rest }: React.ComponentPropsWithoutRef<'div'>) => (
  <div className={cn('e-year-view__empty-year', className)} {...rest} />
);

export default EmptyYear;
