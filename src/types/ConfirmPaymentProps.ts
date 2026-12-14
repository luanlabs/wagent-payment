import { OptionType } from '../models';

export interface ConfirmPaymentProps {
  id: string;
  selectedToken: OptionType | null;
  payerEmail: string;
  canPay: boolean;
}
