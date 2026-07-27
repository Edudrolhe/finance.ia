import {
  TransactionCategory,
  TransactionPaymentMethod,
  TransactionType,
} from "@/prisma/generated/enums";

export const TRANSACTION_CATEGORY_LABELS = {
  EDUCATION: "Educação",
  ENTERTAINMENT: "Entretenimento",
  FOOD: "Alimentação",
  HEALTH: "Saúde",
  HOUSING: "Moradia",
  OTHER: "Outros",
  SALARY: "Salário",
  TRANSPORTATION: "Transporte",
  UTILITIES: "Utilidades",
  FRELLA: "Frella",
};

export const TRANSACTION_PAYMENT_METHOD_LABELS = {
  BANK_TRANSFER: "Transferência Bancária",
  BANK_SLIP: "Boleto Bancário",
  CASH: "Dinheiro",
  CREDIT_CARD: "Cartão de Crédito",
  DEBIT_CARD: "Cartão de Débito",
  OTHER: "Outros",
  PIX: "Pix",
  BANK_DEPOSIT: "Depósito Bancário",
};

export const TRANSACTION_TYPE_OPTIONS = [
  {
    value: TransactionType.EXPENSE,
    label: "Despesa",
  },
  {
    value: TransactionType.DEPOSIT,
    label: "Depósito",
  },
  {
    value: TransactionType.INVESTMENT,
    label: "Investimento",
  },
];

export const TRANSACTION_PAYMENT_METHOD_OPTIONS = [
  {
    value: TransactionPaymentMethod.BANK_TRANSFER,
    label: TRANSACTION_PAYMENT_METHOD_LABELS[TransactionPaymentMethod.BANK_TRANSFER],
  },
  {
    value: TransactionPaymentMethod.BANK_SLIP,
    label: TRANSACTION_PAYMENT_METHOD_LABELS[TransactionPaymentMethod.BANK_SLIP],
  },
  {
    value: TransactionPaymentMethod.CASH,
    label: TRANSACTION_PAYMENT_METHOD_LABELS[TransactionPaymentMethod.CASH],
  },
  {
    value: TransactionPaymentMethod.CREDIT_CARD,
    label: TRANSACTION_PAYMENT_METHOD_LABELS[TransactionPaymentMethod.CREDIT_CARD],
  },
  {
    value: TransactionPaymentMethod.DEBIT_CARD,
    label: TRANSACTION_PAYMENT_METHOD_LABELS[TransactionPaymentMethod.DEBIT_CARD],
  },
  {
    value: TransactionPaymentMethod.OTHER,
    label: TRANSACTION_PAYMENT_METHOD_LABELS[TransactionPaymentMethod.OTHER],
  },
  {
    value: TransactionPaymentMethod.PIX,
    label: TRANSACTION_PAYMENT_METHOD_LABELS[TransactionPaymentMethod.PIX],
  },
  {
    value: TransactionPaymentMethod.BANK_DEPOSIT,
    label: TRANSACTION_PAYMENT_METHOD_LABELS[TransactionPaymentMethod.BANK_DEPOSIT],
  },
];

export const NAME_AUTO_SUGGEST = [
  {
    keywords: ["uber", "taxi", "99"],
    paymentMethod: TransactionPaymentMethod.PIX,
    type: TransactionType.EXPENSE,
    category: TransactionCategory.TRANSPORTATION,
  },
  {
    keywords: ["ifood", "rappi"],
    paymentMethod: TransactionPaymentMethod.PIX,
    type: TransactionType.EXPENSE,
    category: TransactionCategory.FOOD,
  },
  {
    keywords: ["netflix", "spotify", "amazon prime", "disney", "hbo", "apple tv"],
    paymentMethod: TransactionPaymentMethod.CREDIT_CARD,
    type: TransactionType.EXPENSE,
    category: TransactionCategory.ENTERTAINMENT,
  },
  {
    keywords: ["aluguel"],
    paymentMethod: TransactionPaymentMethod.BANK_TRANSFER,
    type: TransactionType.EXPENSE,
    category: TransactionCategory.HOUSING,
  },
  {
    keywords: ["salário", "salario", "freela"],
    paymentMethod: TransactionPaymentMethod.PIX,
    type: TransactionType.DEPOSIT,
    category: TransactionCategory.SALARY,
  },
  {
    keywords: ["frella"],
    paymentMethod: TransactionPaymentMethod.PIX,
    type: TransactionType.DEPOSIT,
    category: TransactionCategory.FRELLA,
  },
  {
    keywords: ["luz", "enel", "água", "agua", "gás", "gas", "internet", "claro", "vivo"],
    paymentMethod: TransactionPaymentMethod.BANK_SLIP,
    type: TransactionType.EXPENSE,
    category: TransactionCategory.UTILITIES,
  },
  {
    keywords: ["gasolina", "posto", "shell", "ipiranga", "combustível", "combustivel"],
    paymentMethod: TransactionPaymentMethod.DEBIT_CARD,
    type: TransactionType.EXPENSE,
    category: TransactionCategory.TRANSPORTATION,
  },
  {
    keywords: [
      "supermercado",
      "mercado",
      "carrefour",
      "pão de açúcar",
      "pao de acucar",
      "extra",
      "feira",
    ],
    paymentMethod: TransactionPaymentMethod.DEBIT_CARD,
    type: TransactionType.EXPENSE,
    category: TransactionCategory.FOOD,
  },
  {
    keywords: ["farmácia", "farmacia", "drogasil", "droga raio", "droga raia"],
    paymentMethod: TransactionPaymentMethod.DEBIT_CARD,
    type: TransactionType.EXPENSE,
    category: TransactionCategory.HEALTH,
  },
];

export const TRANSACTION_CATEGORY_OPTIONS = [
  {
    value: TransactionCategory.EDUCATION,
    label: TRANSACTION_CATEGORY_LABELS[TransactionCategory.EDUCATION],
  },
  {
    value: TransactionCategory.ENTERTAINMENT,
    label: TRANSACTION_CATEGORY_LABELS[TransactionCategory.ENTERTAINMENT],
  },
  {
    value: TransactionCategory.FOOD,
    label: TRANSACTION_CATEGORY_LABELS[TransactionCategory.FOOD],
  },
  {
    value: TransactionCategory.HEALTH,
    label: TRANSACTION_CATEGORY_LABELS[TransactionCategory.HEALTH],
  },
  {
    value: TransactionCategory.HOUSING,
    label: TRANSACTION_CATEGORY_LABELS[TransactionCategory.HOUSING],
  },
  {
    value: TransactionCategory.OTHER,
    label: TRANSACTION_CATEGORY_LABELS[TransactionCategory.OTHER],
  },
  {
    value: TransactionCategory.SALARY,
    label: TRANSACTION_CATEGORY_LABELS[TransactionCategory.SALARY],
  },
  {
    value: TransactionCategory.TRANSPORTATION,
    label: TRANSACTION_CATEGORY_LABELS[TransactionCategory.TRANSPORTATION],
  },
  {
    value: TransactionCategory.UTILITIES,
    label: TRANSACTION_CATEGORY_LABELS[TransactionCategory.UTILITIES],
  },
  {
    value: TransactionCategory.FRELLA,
    label: TRANSACTION_CATEGORY_LABELS[TransactionCategory.FRELLA],
  },
];
