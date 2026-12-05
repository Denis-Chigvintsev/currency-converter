/* eslint-disable @typescript-eslint/no-explicit-any */
import { form1_store } from '../store/form1_store';
import { form2_store } from '../store/form2_store';
import { useState, useEffect } from 'react';

export default function Board() {
  const [f1, setF1] = useState('eur');
  const [f2, setF2] = useState('usd');
  const [rate, setRate] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    form1_store.getStore().subscribe((f) => {
      setF1(f);
    });
  }, []);
  useEffect(() => {
    form2_store.getStore().subscribe((f) => {
      setF2(f);
    });
  }, []);

  useEffect(() => {
    fetch(`/api/${f1}/${f2}`)
      .then((res) => res.json())
      .then((json) => setRate(json.data))
      .catch((err) => console.log(err))
      .finally(() => setIsLoading(false));
    return () => setIsLoading(true);
  }, [f1, f2]);

  return (
    <section className='board'>
      <div>
        <h3>Курс</h3>
      </div>
      {isLoading == true ? (
        <div className='rate_output'>...Загружаю</div>
      ) : (
        <div className='rate_output'>{rate}</div>
      )}
    </section>
  );
}
