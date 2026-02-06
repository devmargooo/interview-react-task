import React from 'react';

/*
Проблема: если мы заполняем ФИО, а потом переключаемся на адрес, 
текстовые инпуты для адреса оказываются уже заполнены.
*/

const Textbox = () => {
  const [text, setText] = React.useState<string>('');
  return (
    <input type='text' value={text} onChange={(e) => setText(e.target.value)} />
  );
};

export default function App() {
  const renderNameForm = () => (
    <ul>
      <li>
        {' '}
        Имя: <Textbox />{' '}
      </li>
      <li>
        {' '}
        Фамилия: <Textbox />{' '}
      </li>
    </ul>
  );

  const renderAddressForm = () => (
    <ul>
      <li>
        {' '}
        Город: <Textbox />{' '}
      </li>
      <li>
        {' '}
        Улица: <Textbox />{' '}
      </li>
    </ul>
  );

  const [dataType, setDataType] = React.useState('Name');
  return (
    <div className='App'>
      <label>Заполнить данные</label>
      <select value={dataType} onChange={(e) => setDataType(e.target.value)}>
        <option value='Name'>ФИО</option>
        <option value='Address'>Адрес</option>
      </select>

      {dataType === 'Name' ? renderNameForm() : renderAddressForm()}
    </div>
  );
}
