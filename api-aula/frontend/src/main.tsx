import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from './Router';
import { AuthProvider } from './context/AuthContext';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode><RouterProvider><AuthProvider><App /></AuthProvider></RouterProvider></StrictMode>,
);
