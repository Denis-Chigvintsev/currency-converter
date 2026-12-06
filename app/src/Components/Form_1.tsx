/* eslint-disable @typescript-eslint/no-explicit-any */
import Select from 'react-select';
import { sortingOptions } from '../lib/constants.ts';
import { form1_store } from '../store/form1_store.ts';
export default function Form_1() {
  return (
    <section className='selector'>
      <h3>Валюта 1</h3>
      <div className='selector__in'>
        <Select
          onChange={(option: any) => form1_store.setStore(option.value)}
          options={sortingOptions}
          defaultValue={sortingOptions[0]}
          isSearchable={false}
        />
      </div>
    </section>
  );
}
