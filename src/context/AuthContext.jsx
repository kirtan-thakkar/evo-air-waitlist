import React, { createContext, useContext } from 'react';

const AuthContext = createContext({
  register: async (data) => {
    console.log('Mock register:', data);
    return { user: data };
  },
  user: null,
});

export function AuthProvider({ children }) {
  const register = async (data) => {
    console.log('Waitlist register:', data);
    return { user: data };
  };

  return (
    <AuthContext.Provider value={{ register, user: null }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
