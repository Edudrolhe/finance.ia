import { TransactionPaymentMethod } from "@/prisma/generated/enums";

const icons = {
  [TransactionPaymentMethod.CREDIT_CARD]: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      <rect x={1} y={4} width={22} height={16} rx={2} />
      <line x1={1} y1={10} x2={23} y2={10} />
    </svg>
  ),
  [TransactionPaymentMethod.DEBIT_CARD]: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      <rect x={1} y={4} width={22} height={16} rx={2} />
      <line x1={1} y1={10} x2={23} y2={10} />
      <circle cx={6} cy={14} r={1} />
      <circle cx={10} cy={14} r={1} />
    </svg>
  ),
  [TransactionPaymentMethod.BANK_TRANSFER]: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      <polygon points="12 2 2 7 2 9 22 9 22 7" />
      <line x1={12} y1={12} x2={12} y2={16} />
      <line x1={8} y1={12} x2={8} y2={16} />
      <line x1={16} y1={12} x2={16} y2={16} />
      <rect x={2} y={16} width={20} height={4} />
    </svg>
  ),
  [TransactionPaymentMethod.BANK_SLIP]: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      <rect x={4} y={2} width={16} height={20} rx={2} />
      <line x1={8} y1={6} x2={16} y2={6} />
      <line x1={8} y1={10} x2={12} y2={10} />
      <line x1={8} y1={14} x2={16} y2={14} />
      <line x1={8} y1={18} x2={14} y2={18} />
    </svg>
  ),
  [TransactionPaymentMethod.CASH]: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      <circle cx={12} cy={12} r={10} />
      <path d="M8 12c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2s-.9 2-2 2h-4c-1.1 0-2-.9-2-2z" />
      <line x1={12} y1={7} x2={12} y2={17} />
    </svg>
  ),
  [TransactionPaymentMethod.PIX]: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      <circle cx={12} cy={12} r={2} />
      <path d="M12 2a10 10 0 0 1 10 10" />
      <path d="M12 22a10 10 0 0 1 0-20" />
      <path d="M2 12h20" />
    </svg>
  ),
  [TransactionPaymentMethod.OTHER]: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      <circle cx={12} cy={12} r={3} />
    </svg>
  ),
  [TransactionPaymentMethod.BANK_DEPOSIT]: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      <polygon points="12 2 2 7 2 9 22 9 22 7" />
      <line x1={12} y1={12} x2={12} y2={16} />
      <polyline points="9 13 12 16 15 13" />
      <rect x={2} y={16} width={20} height={4} />
    </svg>
  ),
};

interface PaymentMethodIconProps {
  paymentMethod: TransactionPaymentMethod;
  className?: string;
}

const PaymentMethodIcon = ({ paymentMethod }: PaymentMethodIconProps) => {
  return icons[paymentMethod] ?? null;
};

export default PaymentMethodIcon;
