import { useCallback, useMemo, forwardRef } from 'react';

import type { YearViewProps } from './types';
import { OPTIONS_PER_ROW_DEFAULT } from './constants';
import { Container, Rows, Row, Cell, Year, EmptyYear } from './components';
import {
  getCurrentYear,
  isValidValue,
  isValidOptionsPerRow,
  splitArrayToRows,
  useOptions,
} from './utils';

const YearView = forwardRef<HTMLDivElement, YearViewProps>((props, ref) => {
  const {
    value,
    options,
    optionsPerRow,
    rowClassName,
    disabled = false,
    block = false,
    showCurrent = false,
    reverse = false,
    allowDeselect = false,
    optionDisabled,
    renderOption,
    onSelect,
    onDeselect,
    onChange,
    ...rest
  }: YearViewProps = props;

  const currentValue = isValidValue(value) ? value : undefined;
  const currentYear = getCurrentYear();
  const yearsPerRow = isValidOptionsPerRow(optionsPerRow) ? optionsPerRow : OPTIONS_PER_ROW_DEFAULT;

  const years = useOptions({ options, year: currentValue ?? currentYear, reverse });

  const yearRows = useMemo(() => splitArrayToRows(years, yearsPerRow), [years, yearsPerRow]);

  const handleChange = useCallback(
    (year: number) => {
      if (currentValue !== year) {
        onSelect?.(year);
        onChange?.(year);
      } else {
        if (allowDeselect) {
          onDeselect?.(currentValue);

          // После деструктуризации allowDeselect и onChange перестают быть связанными
          // TypeScript не может вывести, что onChange принимает undefined
          const change = onChange as ((year: number | undefined) => void) | undefined;
          change?.(undefined);
        }
      }
    },
    [currentValue, allowDeselect, onSelect, onDeselect, onChange]
  );

  const rows = yearRows.map((row, rowIndex) => {
    const cells = row.map((year) => {
      const isSelected = currentValue === year;
      const isCurrent = currentYear === year;
      const isDisabled = disabled || !!optionDisabled?.(year);

      const defaultOption = (
        <Year
          value={year}
          selected={isSelected}
          current={showCurrent ? isCurrent : false}
          disabled={isDisabled}
          onChange={isDisabled ? undefined : handleChange}
        >
          {year}
        </Year>
      );

      return (
        <Cell key={year}>
          {renderOption
            ? renderOption({
                year,
                selected: isSelected,
                current: isCurrent,
                disabled: isDisabled,
                defaultOption,
                change: isDisabled ? undefined : handleChange,
              })
            : defaultOption}
        </Cell>
      );
    });

    const emptyCellsCount = yearsPerRow - cells.length;

    return (
      <Row key={rowIndex} className={rowClassName}>
        {cells}
        {emptyCellsCount > 0 &&
          Array.from({ length: emptyCellsCount }, (_, yearIndex) => (
            <Cell key={`empty-${rowIndex}-${yearIndex}`}>
              <EmptyYear />
            </Cell>
          ))}
      </Row>
    );
  });

  return (
    <Container ref={ref} block={block} {...rest}>
      <Rows>{rows}</Rows>
    </Container>
  );
});

YearView.displayName = 'YearView';

export default YearView;
