import { TransactionCategory, TransactionPaymentMethod } from "@/src/generated/browser";

export const TRANSACTION_CATEGORY_LABELS: Record<TransactionCategory, string> = {
  HOUSING: "Moradia",
  TRANSPORTATION: "Transporte",
  FOOD: "Alimentação",
  ENTERTAINMENT: "Entretenimento",
  HEALTH: "Saúde",
  UTILITIES: "Utilidades",
  SALARY: "Salário",
  EDUCATION: "Educação",
  OTHER: "Outro",
};

export const TRANSACTION_PAYMENT_METHOD_LABELS: Record<TransactionPaymentMethod, string> = {
  CREDIT_CARD: "Cartão de Crédito",
  DEBIT_CARD: "Cartão de Débito",
  BANK_TRANSFER: "Transferência Bancária",
  BANK_SLIP: "Boleto",
  CASH: "Dinheiro",
  PIX: "PIX",
  OTHER: "Outro",
};
