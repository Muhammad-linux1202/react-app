import React, { createContext, useContext, ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface AppContextType {
  currency: 'UZS' | 'USD';
  toggleCurrency: () => void;
  formatPrice: (priceUzs: number) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currency, setCurrency] = useLocalStorage<'UZS' | 'USD'>('currency', 'UZS');

  const toggleCurrency = () => {
    setCurrency(prev => (prev === 'UZS' ? 'USD' : 'UZS'));
  };

  const formatPrice = (priceUzs: number) => {
    if (currency === 'USD') {
      return `$${Math.round(priceUzs / 12800)}`;
    }
    return `${priceUzs.toLocaleString()} so'm`;
  };

  return (
    <AppContext.Provider value={{ currency, toggleCurrency, formatPrice }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext xato');
  return ctx;
};
