import React from 'react';
import { AuthProvider } from './context/AuthContext';
import EvoluirLanding from './components/EvoluirLanding';

export default function App() {
  return (
    <AuthProvider>
      <EvoluirLanding />
    </AuthProvider>
  );
}
