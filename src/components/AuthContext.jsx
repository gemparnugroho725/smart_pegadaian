// Simple mock authentication context for demo default accounts
import React, { createContext, useContext, useState } from 'react';

const defaultAccounts = {
  customer1: { username: 'nasabah1', password: '123456', role: 'customer', name: 'Ahmad Santoso' },
  customer2: { username: 'nasabah2', password: '123456', role: 'customer', name: 'Siti Nurhaliza' },
  customer3: { username: 'nasabah3', password: '123456', role: 'customer', name: 'Budi Hartono' },
  customer4: { username: 'nasabah4', password: '123456', role: 'customer', name: 'Rina Wati' },
  customer5: { username: 'nasabah5', password: '123456', role: 'customer', name: 'Dedi Setiawan' },
  officer: { username: 'petugas', password: '123456', role: 'officer', name: 'Siti Petugas' },
  regulator: { username: 'regulator', password: '123456', role: 'regulator', name: 'Pak Regulator' },
};

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (username, password) => {
    const found = Object.values(defaultAccounts).find(
      (acc) => acc.username === username && acc.password === password
    );
    if (found) {
      setUser(found);
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export { defaultAccounts };