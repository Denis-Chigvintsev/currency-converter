/* eslint-disable @typescript-eslint/no-explicit-any */
import Select from 'react-select';
import { form2_store } from '../store/form2_store';
import { sortingOptions } from '../lib/constants';
export default function Form_2() {
  return (
    <section className='selector'>
      <h3>Валюта 2</h3>
      <div className='selector__in'>
        <Select
          onChange={(option: any) => form2_store.setStore(option.value)}
          options={sortingOptions}
          defaultValue={sortingOptions[1]}
          isSearchable={false}
        />
      </div>
    </section>
  );
}
