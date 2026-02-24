# @2e32/react-year-view

[Русский (ru)](README.ru.md)

YearView is a React component for selecting a year.

## Installation

npm

```bash
npm i @2e32/react-year-view
```

yarn

```bash
yarn add @2e32/react-year-view
```

## Usage

App.tsx

```tsx
// Once (css import)
import '@2e32/react-year-view/css';

import Page from './Page';

const App = () => <Page />;

export default App;
```

Page.tsx

```tsx
import { useState } from 'react';
// Import the component
import YearView from '@2e32/react-year-view';

const Page = () => {
  const [value, setValue] = useState<number>();

  return <YearView value={value} onChange={setValue} />;
};

export default Page;
```

## Props

<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Type</th>
      <th>Default</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>value</td>
      <td>
        <code>number</code>
      </td>
      <td></td>
      <td>Selected year.</td>
    </tr>
    <tr>
      <td>options</td>
      <td>
        <code>number[]</code>
      </td>
      <td></td>
      <td>
        Custom list of years. If not set, a decade is generated around <code>value</code> or current year.
      </td>
    </tr>
    <tr>
      <td>optionsPerRow</td>
      <td>
        <code>number</code>
      </td>
      <td>
        <code>3</code>
      </td>
      <td>Years per row.</td>
    </tr>
    <tr>
      <td>className</td>
      <td>
        <code>string</code>
      </td>
      <td></td>
      <td>CSS class for the root container.</td>
    </tr>
    <tr>
      <td>style</td>
      <td>
        <code>React.CSSProperties</code>
      </td>
      <td></td>
      <td>Inline styles for the root container.</td>
    </tr>
    <tr>
      <td>rowClassName</td>
      <td>
        <code>string</code>
      </td>
      <td></td>
      <td>CSS class for each row container.</td>
    </tr>
    <tr>
      <td>disabled</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Disables all options.</td>
    </tr>
    <tr>
      <td>block</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Expands component to 100% of available width.</td>
    </tr>
    <tr>
      <td>showCurrent</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Highlights the current year.</td>
    </tr>
    <tr>
      <td>reverse</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Reverses the order of years.</td>
    </tr>
    <tr>
      <td>allowDeselect</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Allows deselecting the currently selected year.</td>
    </tr>
    <tr>
      <td>optionDisabled</td>
      <td>
        <code>(year: number) => boolean</code>
      </td>
      <td></td>
      <td>Disables a specific year.</td>
    </tr>
    <tr>
      <td>renderOption</td>
      <td>
        <code>function</code>
      </td>
      <td></td>
      <td>
        Custom render for year option.
        <br />
        <br />
        <code>
          (props: YearViewRenderOptionProps) => React.ReactNode
        </code>
      </td>
    </tr>
    <tr>
      <td>onSelect</td>
      <td>
        <code>function</code>
      </td>
      <td></td>
      <td>
        Called when a new year is selected.
        <br />
        <br />
        <code>(year: number) => void</code>
      </td>
    </tr>
    <tr>
      <td>onDeselect</td>
      <td>
        <code>function</code>
      </td>
      <td></td>
      <td>
        Called when the current year is deselected (if <code>allowDeselect</code> is enabled).
        <br />
        <br />
        <code>(year: number) => void</code>
      </td>
    </tr>
    <tr>
      <td>onChange</td>
      <td>
        <code>function</code>
      </td>
      <td></td>
      <td>
        Called when selection changes.
        <br />
        <br />
        <code>
          (year: number) => void
        </code>
        <br />
        <code>
          (year: number | undefined) => void
        </code>
        when <code>allowDeselect</code> is <code>true</code>.
      </td>
    </tr>
  </tbody>
</table>

## Examples

See [storybook](https://github.com/2e32/react-year-view-storybook).

## License

[MIT](https://choosealicense.com/licenses/mit)
