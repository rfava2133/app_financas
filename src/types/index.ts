import { Category, TransactionType } from '@/lib/finance-utils';

export interface Transaction {
  id: string;
  created_at: string;
  user_id: string;
  description: string;
  amount: number;
  date: string;
  type: TransactionType;
  category: Category;
}

export type TransactionInsert = Omit<Transaction, 'id' | 'created_at'>;
export type TransactionUpdate = Partial<TransactionInsert>;
