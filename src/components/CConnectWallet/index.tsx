import { useEffect, useState } from 'react';
import { useBlux } from '@bluxcc/react';
import { Menu, MenuButton, MenuItem, MenuItems, Transition } from '@headlessui/react';

import CButton from '../CButton';
import ErrorModal from '../Modals/ErrorModal';

import shortenAddress from '../../utils/shortenAddress';
import copyToClipboard from '../../utils/copyToClipboard';

import ArrowRightStartOnRectangleIcon from '../../assets/ArrowRightStartOnRectangleIcon';
import SquareStackIcon from '../../assets/SquareStackIcon';

interface ConnectButtonProps {
  onAddressChange?: (address: string) => void;
}

const ConnectButton = ({ onAddressChange }: ConnectButtonProps) => {
  const { login, logout, user, isReady, isAuthenticated } = useBlux();
  const address = isAuthenticated ? user?.address ?? '' : '';
  const [isConnecting, setIsConnecting] = useState(false);
  const [errorModal, setErrorModal] = useState({
    isOpen: false,
    title: '',
    message: '',
  });

  useEffect(() => {
    if (onAddressChange) {
      onAddressChange(address);
    }
  }, [address, onAddressChange]);

  const handleConnect = async (): Promise<void> => {
    if (address || isConnecting) {
      return;
    }

    if (!isReady || !import.meta.env.VITE_BLUX_APP_ID?.trim()) {
      setErrorModal({
        isOpen: true,
        title: 'Wallet unavailable',
        message: 'Blux is not ready. Check the checkout configuration and try again.',
      });

      return;
    }

    setIsConnecting(true);

    try {
      await login();
    } catch (error) {
      setErrorModal({
        isOpen: true,
        title: 'Could not connect wallet',
        message: error instanceof Error ? error.message : 'Blux did not connect a wallet.',
      });
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    logout();
  };

  const handleCopy = () => {
    copyToClipboard(address);
  };

  const btnStyle = `flex justify-between items-center hover:bg-white text-left`;
  const shortAddress = shortenAddress(address, 5);

  return (
    <div>
      {!address ? (
        <CButton
          text={isConnecting ? 'Connecting...' : 'Connect wallet'}
          variant="bordered"
          onClick={handleConnect}
        />
      ) : (
        <Menu>
          <MenuButton className="w-full">
            <CButton text={shortAddress} variant="bordered" />
          </MenuButton>
          <Transition
            enter="transition-opacity duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <MenuItems
              anchor="left"
              className="flex flex-col p-2 space-y-2 mt-6 -ml-1 w-[180px] text-left text-[13px] bg-[#f4f5f7b8] rounded-[10px]"
            >
              <MenuItem>
                <CButton variant="simple" className={btnStyle} onClick={handleCopy}>
                  <p>{shortAddress}</p>
                  <SquareStackIcon fill="#000" />
                </CButton>
              </MenuItem>
              <MenuItem>
                <CButton variant="simple" className={btnStyle} onClick={handleDisconnect}>
                  Disconnect
                  <ArrowRightStartOnRectangleIcon fill="#000" />
                </CButton>
              </MenuItem>
            </MenuItems>
          </Transition>
        </Menu>
      )}

      <ErrorModal
        title={errorModal.title}
        message={errorModal.message}
        isOpen={errorModal.isOpen}
        onClose={() => setErrorModal({ isOpen: false, title: '', message: '' })}
      />
    </div>
  );
};

export default ConnectButton;
