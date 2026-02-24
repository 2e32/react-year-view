# @2e32/react-year-view

[English (en)](README.md)

React-компонент для выбора года. Отображает годы в виде сетки.

## Установка

npm

```bash
npm i @2e32/react-year-view
```

yarn

```bash
yarn add @2e32/react-year-view
```

## Использование

App.tsx

```tsx
// Единожды подключить стиль на уровне приложения (точки входа)
import '@2e32/react-year-view/css';

import Page from './Page';

const App = () => <Page />;

export default App;
```

Page.tsx

```tsx
import { useState } from 'react';
// Импортировать компонент
import YearView from '@2e32/react-year-view';

const Page = () => {
  const [value, setValue] = useState<number>();

  return <YearView value={value} onChange={setValue} />;
};

export default Page;
```

## Свойства

<table>
  <thead>
    <tr>
      <th>Название</th>
      <th>Тип</th>
      <th>Значение по умолчанию</th>
      <th>Описание</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>value</td>
      <td>
        <code>number</code>
      </td>
      <td></td>
      <td>Выбранный год.</td>
    </tr>
    <tr>
      <td>options</td>
      <td>
        <code>number[]</code>
      </td>
      <td></td>
      <td>
        Пользовательский список годов. Если не задан, строится десятилетие относительно
        <code>value</code> или текущего года.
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
      <td>Количество годов в строке.</td>
    </tr>
    <tr>
      <td>className</td>
      <td>
        <code>string</code>
      </td>
      <td></td>
      <td>CSS-класс корневого контейнера.</td>
    </tr>
    <tr>
      <td>style</td>
      <td>
        <code>React.CSSProperties</code>
      </td>
      <td></td>
      <td>Inline-стили корневого контейнера.</td>
    </tr>
    <tr>
      <td>rowClassName</td>
      <td>
        <code>string</code>
      </td>
      <td></td>
      <td>CSS-класс для контейнера строки.</td>
    </tr>
    <tr>
      <td>disabled</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Отключает все опции.</td>
    </tr>
    <tr>
      <td>block</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Растягивает компонент на 100% доступной ширины.</td>
    </tr>
    <tr>
      <td>showCurrent</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Подсвечивает текущий год.</td>
    </tr>
    <tr>
      <td>reverse</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Переворачивает порядок годов.</td>
    </tr>
    <tr>
      <td>allowDeselect</td>
      <td>
        <code>boolean</code>
      </td>
      <td>
        <code>false</code>
      </td>
      <td>Разрешает сброс текущего выбора.</td>
    </tr>
    <tr>
      <td>optionDisabled</td>
      <td>
        <code>(year: number) => boolean</code>
      </td>
      <td></td>
      <td>Отключает конкретный год.</td>
    </tr>
    <tr>
      <td>renderOption</td>
      <td>
        <code>function</code>
      </td>
      <td></td>
      <td>
        Кастомный рендер опции года.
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
        Вызывается при выборе нового года.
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
        Вызывается при снятии выбора (если включен <code>allowDeselect</code>).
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
        Вызывается при изменении выбора.
        <br />
        <br />
        <code>
          (year: number) => void
        </code>
        <br />
        <code>
          (year: number | undefined) => void
        </code>
        когда <code>allowDeselect</code> равно <code>true</code>.
      </td>
    </tr>
  </tbody>
</table>

## Примеры

Смотри [storybook](https://github.com/2e32/react-year-view-storybook).

## Лицензия

[MIT](https://choosealicense.com/licenses/mit)
