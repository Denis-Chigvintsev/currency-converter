import { BehaviorSubject } from 'rxjs';

const form2GlobalStore = new BehaviorSubject('usd');

function setStore(newValue: string) {
  form2GlobalStore.next(newValue);
}

function getStore() {
  return form2GlobalStore;
}

export const form2_store = { setStore, getStore };
