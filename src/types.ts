interface ContainerProps extends React.ComponentPropsWithRef<'div'> {
  block?: boolean;
}

interface YearProps extends Omit<React.ComponentPropsWithoutRef<'button'>, 'onChange'> {
  value: number;
  selected?: boolean;
  current?: boolean;
  onChange?: (value: number) => void;
}

interface YearViewRenderOptionProps {
  year: number;
  selected: boolean;
  current: boolean;
  disabled: boolean;
  defaultOption: React.ReactElement<YearProps>;
  change?: (year: number) => void;
}

interface YearViewBaseProps extends Omit<
  React.ComponentPropsWithRef<'div'>,
  'onChange' | 'onSelect'
> {
  value?: number;
  options?: number[];
  optionsPerRow?: number;
  rowClassName?: string;
  disabled?: boolean;
  block?: boolean;
  showCurrent?: boolean;
  reverse?: boolean;
  optionDisabled?: (year: number) => boolean;
  renderOption?: (props: YearViewRenderOptionProps) => React.ReactNode;
  onSelect?: (year: number) => void;
  onDeselect?: (year: number) => void;
}

interface YearViewPropsWithDeselect extends YearViewBaseProps {
  allowDeselect: true;
  onChange?: (year: number | undefined) => void;
}

interface YearViewPropsWithoutDeselect extends YearViewBaseProps {
  allowDeselect?: false;
  onChange?: (year: number) => void;
}

type YearViewProps = YearViewPropsWithDeselect | YearViewPropsWithoutDeselect;

export type {
  ContainerProps,
  YearProps,
  YearViewBaseProps,
  YearViewPropsWithDeselect,
  YearViewPropsWithoutDeselect,
  YearViewProps,
  YearViewRenderOptionProps,
};
