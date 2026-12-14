import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { WishProvider } from './state';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <WishProvider>
        <App />
      </WishProvider>
    </HashRouter>
  </React.StrictMode>
);
