
import { useQuery } from '@tanstack/react-query';
import { getMonthlySummary } from '../services/transactionService';

export function useMonthlySummary(month, year) {
  return useQuery({
    queryKey: ['monthly-summary', month, year],
    queryFn: () => getMonthlySummary(month, year),
  });
}
