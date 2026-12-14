import { IOrderTokenResponse, OptionType } from '../models';
import { CURRENCY_RATE_SOURCE } from '../constants/pricing';

import defaultTokenLogo from '../../public/images/defaultToken.svg';

export const tokensToOptions = (tokens: IOrderTokenResponse[]): OptionType[] => {
  const mappedTokens: OptionType[] = [];

  for (const { token, amount, rateSource } of tokens) {
    if (!token || rateSource !== CURRENCY_RATE_SOURCE) {
      continue;
    }

    mappedTokens.push({
      label: token.symbol.toUpperCase(),
      value: token.address,
      logo: token.logo || defaultTokenLogo,
      amount,
    });
  }

  return mappedTokens;
};
