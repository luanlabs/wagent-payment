import { Horizon, rpc } from '@stellar/stellar-sdk';
import Testnet from '../../constants/networks';

const getServer = () => {
  return {
    soroban: new rpc.Server(Testnet.sorobanRpcUrl),
    horizon: new Horizon.Server(Testnet.networkUrl),
  };
};
export default getServer;
