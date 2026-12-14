import React from 'react';
import ReactDOM from 'react-dom/client';
import { BluxProvider, networks } from '@bluxcc/react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import App from './App.tsx';
import './index.css';

const appId: string | undefined = import.meta.env.VITE_BLUX_APP_ID?.trim();

const checkout = (
  <Router>
    <Routes>
      <Route path="/:id" element={<App />} />
    </Routes>
  </Router>
);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {appId ? (
      <BluxProvider
        config={{
          appId,
          appName: 'Wagent',
          networks: [networks.testnet],
          defaultNetwork: networks.testnet,
          isPersistent: true,
          loginMethods: ['wallet', 'email', 'google', 'passkey'],
        }}
      >
        {checkout}
      </BluxProvider>
    ) : (
      checkout
    )}
  </React.StrictMode>,
);
