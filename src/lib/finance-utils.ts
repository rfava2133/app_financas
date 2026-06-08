export type TransactionType = 'income' | 'expense';

export const CATEGORIES = [
  'Alimentação',
  'Transporte',
  'Moradia',
  'Lazer',
  'Saúde',
  'Educação',
  'Salário',
  'Freelance',
  'Outros',
] as const;

export type Category = typeof CATEGORIES[number];

export function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function calculateTotal(transactions: any[], type: TransactionType) {
  return transactions
    .filter(t => t.type === type)
    .reduce((sum, t) => sum + Number(t.amount), 0);
}

export function calculateBalance(transactions: any[]) {
  const income = calculateTotal(transactions, 'income');
  const expense = calculateTotal(transactions, 'expense');
  return income - expense;
}
