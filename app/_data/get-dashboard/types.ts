export interface TotalExpensePerCategory {
  category: string;
  totalAmount: number;
  percentageOfTotal: number;
}

export interface TransactionPercentagePerType {
  [key: string]: number;
}
