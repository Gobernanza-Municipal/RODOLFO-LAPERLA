import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/base.css';
import { App } from './App.jsx';

console.log('🏛️ Portal Rodolfo Adrianzén — La Perla | Autor: Ricardo Alonso Rodriguez Malaver (DNI: 74909613)');

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
