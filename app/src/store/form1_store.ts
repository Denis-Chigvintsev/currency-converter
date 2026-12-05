import { BehaviorSubject } from 'rxjs';

const form1GlobalStore = new BehaviorSubject('eur');

function setStore(newValue: string) {
  form1GlobalStore.next(newValue);
}

function getStore() {
  return form1GlobalStore;
}

export const form1_store = { setStore, getStore };
