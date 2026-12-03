import React from 'react';
import ReactDOM from 'react-dom';
import './styles/design-system.css';
import App from './App';
import AuthContextProvider from './Context/AuthContext';
import { registerWebMcpTools } from './utils/webMcp';

registerWebMcpTools();

ReactDOM.render(
  <React.StrictMode>
    <AuthContextProvider>
      <App />
    </AuthContextProvider>
  </React.StrictMode>,
  document.getElementById('root')
);
