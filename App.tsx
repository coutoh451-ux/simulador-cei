import React, { useState } from 'react';
import Login from './src/pages/login/index';
import AdminHome from './src/pages/admin/index';
import ClienteHome from './src/pages/cliente/index'; // Importa a nova página

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'login' | 'admin' | 'cliente'>('login');

  const handleLoginSuccess = (email: string) => {
    if (email.toLowerCase() === 'admin@cei.com') {
      setCurrentScreen('admin');
    } else {
      setCurrentScreen('cliente');
    }
  };

  const handleLogout = () => {
    setCurrentScreen('login');
  };

  // Lógica de Navegação
  if (currentScreen === 'admin') {
    return <AdminHome />;
  }

  if (currentScreen === 'cliente') {
    return <ClienteHome onLogout={handleLogout} />;
  }

  return <Login onLoginSuccess={handleLoginSuccess} />;
}