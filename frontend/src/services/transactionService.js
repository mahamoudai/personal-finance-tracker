
import api from '../lib/axios';

export const getMonthlySummary = async (month, year) => {
  const response = await api.get('/transactions/monthly-summary', {
    params: { month, year },
  });

  

  return response.data;
};

export const getTransactions = async () => {
  const response = await api.get('/transactions');
  return response.data;
};

export const createTransaction = async (transactionData) => {
  const response = await api.post('/transactions', transactionData);
  return response.data;
};

export const deleteTransaction = async (id) => {
  const response = await api.delete(`/transactions/${id}`);
  return response.data;
};

export const updateTransaction = async (id, transactionData) => {
  const response = await api.put(
    `/transactions/${id}`,
    transactionData
  );

  return response.data;
};