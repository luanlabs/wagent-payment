import { Asset, Horizon, Memo, Operation, StrKey, TransactionBuilder } from '@stellar/stellar-sdk';

import Testnet from '../constants/networks';
import { IOrderTokenResponse } from '../models';

const buildPaymentTransaction = async (
  sender: string,
  quote: IOrderTokenResponse,
  memo: string,
  expiresAt: number,
): Promise<ReturnType<TransactionBuilder['build']>> => {
  const receiver: string = import.meta.env.VITE_GATEWAY_ADDRESS ?? '';
  const { token, amount } = quote;

  if (!StrKey.isValidEd25519PublicKey(receiver) || sender === receiver) {
    throw new Error('The checkout gateway address is invalid for this wallet.');
  }

  if (!token || !memo || !/^\d+(?:\.\d{1,7})?$/.test(amount) || !/[1-9]/.test(amount)) {
    throw new Error('The order does not have valid payment details.');
  }

  const deadline = Math.floor(Math.min(expiresAt, Date.now() + 120000) / 1000);

  if (!Number.isFinite(deadline) || deadline <= Date.now() / 1000) {
    throw new Error('The order has expired.');
  }

  const isNative = token.symbol === 'xlm' || (token.symbol.toLowerCase() === 'xlm' && token.address.toLowerCase() === 'native');
  const asset = isNative ? Asset.native() : new Asset(token.symbol.toUpperCase(), token.address.toUpperCase());
  const server = new Horizon.Server(Testnet.networkUrl);
  const [account, fee] = await Promise.all([server.loadAccount(sender), server.fetchBaseFee()]);

  return new TransactionBuilder(account, { fee: fee.toString(), networkPassphrase: Testnet.networkPassphrase })
    .addOperation(Operation.payment({ destination: receiver, asset, amount }))
    .addMemo(Memo.text(memo))
    .setTimebounds(0, deadline)
    .build();
};

export default buildPaymentTransaction;
