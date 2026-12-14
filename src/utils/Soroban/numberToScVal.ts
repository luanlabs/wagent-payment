import { nativeToScVal, xdr } from '@stellar/stellar-sdk';

const numberToScVal = (value: bigint): xdr.ScVal => {
  return nativeToScVal(value, { type: 'i128' });
};

export default numberToScVal;
