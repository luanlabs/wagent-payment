import { TransactionBuilder, Account, xdr } from '@stellar/stellar-sdk';
import getFee from '../getFee';

const baseTransaction = (
  account: Account,
  passPhrase: string,
  call: xdr.Operation,
) => {
  const fee = getFee();

  let transaction = new TransactionBuilder(account, {
    fee,
    networkPassphrase: passPhrase,
  });

  transaction = transaction.addOperation(call);
  transaction = transaction.setTimeout(30);

  return transaction.build();
};

export default baseTransaction;
