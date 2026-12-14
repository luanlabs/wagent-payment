import { MethodsNumerical } from './utils/Methods';

export interface OptionType {
  value: string;
  label: string;
  logo: string;
  amount: string;
}

export interface iconProps {
  fill: string;
}

export interface ITokenResponse {
  symbol: string;
  address: string;
  logo: string;
}

export interface IOrderTokenResponse {
  token: ITokenResponse | null;
  amount: string;
  initialAmount: string;
  rateSource?: string;
}

interface IProducts {
  count: number;
  amount: string;
  logo?: string;
  name: string;
}

interface IUser {
  name: string;
  methods: MethodsNumerical;
  logo?: string;
}

export type StatusType = 'pending' | 'completed' | 'expired' | 'cancelled';

export interface IPaymentDetailsResponse {
  amount: string;
  initialAmount: string;
  currency: string;
  tokens: IOrderTokenResponse[];
  user: IUser;
  status: StatusType;
  expiredTimestamp: number;
  products?: IProducts[];
  redirectUrl: string;
  memo: string;
}

export type SvgProps = {
  fill?: string;
};

export interface IPaymentDetails {
  sender: string;
  receiver: string;
  tokenAddress: string;
  amount: string;
  orderId: string;
  redirectUrl: string;
}
