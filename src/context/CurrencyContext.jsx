import React, { createContext, useContext, useState, useEffect } from 'react';

const CurrencyContext = createContext(null);

const CURRENCY_SYMBOLS = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  INR: '₹',
  CAD: 'CA$',
  AUD: 'A$'
};

const DEFAULT_RATES = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.78,
  JPY: 158.0,
  INR: 83.5,
  CAD: 1.37,
  AUD: 1.51
};

export const CurrencyProvider = ({ children }) => {
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  const [rates, setRates] = useState(DEFAULT_RATES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://open.er-api.com/v6/latest/USD');
        if (!response.ok) {
          throw new Error('Exchange rate API returned error status.');
        }
        const data = await response.json();
        
        // Build rates mapping for our supported currencies
        const newRates = { ...DEFAULT_RATES };
        Object.keys(DEFAULT_RATES).forEach((currency) => {
          if (data.rates && data.rates[currency]) {
            newRates[currency] = data.rates[currency];
          }
        });
        setRates(newRates);
      } catch (err) {
        console.warn('Could not fetch exchange rates, using local fallback.', err);
        setRates(DEFAULT_RATES);
      } finally {
        setLoading(false);
      }
    };

    fetchRates();
  }, []);

  const convertPrice = (priceInUSD) => {
    const rate = rates[selectedCurrency] || 1.0;
    return priceInUSD * rate;
  };

  const formatPrice = (priceInUSD) => {
    const converted = convertPrice(priceInUSD);
    const symbol = CURRENCY_SYMBOLS[selectedCurrency] || '$';
    
    // Custom formatting options for specific currencies (like JPY having no decimals)
    const decimals = selectedCurrency === 'JPY' ? 0 : 2;
    
    return `${symbol}${converted.toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    })}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        selectedCurrency,
        setSelectedCurrency,
        currencies: Object.keys(CURRENCY_SYMBOLS),
        symbols: CURRENCY_SYMBOLS,
        convertPrice,
        formatPrice,
        loadingRates: loading
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
