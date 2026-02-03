import { defineStore } from 'pinia';
import { ref, watch } from 'vue';

export type AccountType = 'LDAP' | 'Local';

export interface Label {
  text: string;
}

export interface Account {
  id: string;
  labels: Label[]; // Сохраняем как массив объектов
  type: AccountType;
  login: string;
  password: string | null;
  rawLabels: string; // Для удобства редактирования в input
}

export const useAuthStore = defineStore('auth', () => {
  const accounts = ref<Account[]>(JSON.parse(localStorage.getItem('accounts') || '[]'));

  const saveToStorage = () => {
    localStorage.setItem('accounts', JSON.stringify(accounts.value));
  };

  const addAccount = () => {
    accounts.value.push({
      id: crypto.randomUUID(),
      labels: [],
      rawLabels: '',
      type: 'Local',
      login: '',
      password: '',
    });
    saveToStorage();
  };

  const removeAccount = (id: string) => {
    accounts.value = accounts.value.filter(acc => acc.id !== id);
    saveToStorage();
  };

  const updateAccount = (id: string, data: Partial<Account>) => {
    const index = accounts.value.findIndex(acc => acc.id === id);
    if (index !== -1) {
      // Если меняем метки, трансформируем строку в массив объектов
      if (data.rawLabels !== undefined) {
        data.labels = data.rawLabels
          .split(';')
          .map(s => s.trim())
          .filter(s => s !== '')
          .map(text => ({ text }));
      }

      // Если LDAP, пароль всегда null
      if (data.type === 'LDAP') {
        data.password = null;
      }

      accounts.value[index] = { ...accounts.value[index], ...data };
      saveToStorage();
    }
  };

  return { accounts, addAccount, removeAccount, updateAccount };
});