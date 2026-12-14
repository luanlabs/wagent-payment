import { Buffer } from 'buffer';
import { useBlux } from '@bluxcc/react';
import { useRef, useState } from 'react';

import CButton from '../../components/CButton';
import Testnet from '../../constants/networks';
import { CURRENCY_RATE_SOURCE } from '../../constants/pricing';
import sendPayerEmail from '../../api/sendPayerEmail';
import { getOrderData } from '../../utils/getOrderData';
import ErrorModal from '../../components/Modals/ErrorModal';
import SuccessModal from '../../components/Modals/SuccessModal';
import { ConfirmPaymentProps } from '../../types/ConfirmPaymentProps';
import buildPaymentTransaction from '../../utils/buildPaymentTransaction';

const ConfirmPayment = ({ id, selectedToken, payerEmail, canPay }: ConfirmPaymentProps): JSX.Element => {
  const { isAuthenticated, user, sendTransaction } = useBlux();
  const busy = useRef(false);
  const submitted = useRef(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [redirectUrl, setRedirectUrl] = useState('');

  const handlePay = async (): Promise<void> => {
    if (!canPay || busy.current || submitted.current || !isAuthenticated || !user?.address || !selectedToken) {
      return;
    }

    busy.current = true;

    setIsProcessing(true);

    let paymentHash = '';

    try {
      const order = await getOrderData(id);
      const quote = order.tokens.find(({ token }) => token?.address === selectedToken.value);

      if (
        order.status !== 'pending' ||
        !quote ||
        quote.rateSource !== CURRENCY_RATE_SOURCE ||
        quote.amount !== selectedToken.amount
      ) {
        throw new Error('The order or selected quote has changed. Refresh the page before paying.');
      }

      const transaction = await buildPaymentTransaction(user.address, quote, order.memo, order.expiredTimestamp);

      if (payerEmail) {
        await sendPayerEmail(id, payerEmail);
      }

      paymentHash = Buffer.from(transaction.hash()).toString('hex');

      const result = await sendTransaction(transaction.toXDR(), { network: Testnet.networkPassphrase });

      if (!result || typeof result !== 'object' || !('hash' in result) || result.hash !== paymentHash) {
        throw new Error('Blux did not confirm the expected transaction.');
      }

      submitted.current = true;

      setRedirectUrl(order.redirectUrl);
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : 'The payment could not be completed.';

      setError(paymentHash ? `${message} Check transaction ${paymentHash} before trying again.` : message);
    } finally {
      busy.current = false;

      setIsProcessing(false);
    }
  };

  return (
    <div className="min-w-0">
      <CButton
        variant="confirm"
        text={isProcessing ? 'Waiting for Blux...' : 'Confirm Payment'}
        className="h-12"
        disabled={!canPay || isProcessing || Boolean(redirectUrl)}
        onClick={handlePay}
      />
      <ErrorModal
        title="Payment not confirmed"
        message={error}
        isOpen={Boolean(error)}
        onClose={() => setError('')}
      />
      <SuccessModal
        title="Transaction successful"
        message="Your payment was confirmed on Stellar."
        isOpen={Boolean(redirectUrl)}
        onClose={() => window.location.assign(redirectUrl)}
      />
    </div>
  );
};

export default ConfirmPayment;
