import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const storedUser = localStorage.getItem('horizon_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {

    await new Promise(resolve => setTimeout(resolve, 800));

    const storedUsers = JSON.parse(localStorage.getItem('horizon_users_db') || '[]');
    const matchedUser = storedUsers.find(u => u.email === email && u.password === password);

    if (matchedUser) {
      const { password: _, ...userData } = matchedUser;
      setUser(userData);
      localStorage.setItem('horizon_user', JSON.stringify(userData));
      return { success: true, user: userData };
    } else {

      if (email === 'demo@hospital.org') {
          const demoUser = { uid: 'demo123', email, name: 'Dr. Himanshu Upadhyay', role: 'hospital_admin', hospitalId: 'h1' };
          setUser(demoUser);
          localStorage.setItem('horizon_user', JSON.stringify(demoUser));
          return { success: true, user: demoUser };
      }
      if (email === 'admin@horizon.org') {
          const adminUser = { uid: 'admin999', email, name: 'Hardik Arora', role: 'admin' };
          setUser(adminUser);
          localStorage.setItem('horizon_user', JSON.stringify(adminUser));
          return { success: true, user: adminUser };
      }
      if (email === 'superadmin@horizon.org' && password === 'superadmin123') {
          const superAdminUser = { uid: 'super999', email, name: 'Dr. Hardik Arora (Super Admin)', role: 'superadmin' };
          setUser(superAdminUser);
          localStorage.setItem('horizon_user', JSON.stringify(superAdminUser));
          return { success: true, user: superAdminUser };
      }
      return { success: false, message: 'Invalid criteria. Try demo@hospital.org or admin@horizon.org' };
    }
  };

  const register = async (email, password, userData) => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newUser = {
      uid: Math.random().toString(36).substr(2, 9),
      email,
      password,
      name: userData.fullName || userData.name,
      role: userData.role || 'user',
      organization: userData.organization || 'Clinical Horizon',
      hospitalId: 'h1',
      createdAt: new Date().toISOString()
    };

    const storedUsers = JSON.parse(localStorage.getItem('horizon_users_db') || '[]');
    storedUsers.push(newUser);
    localStorage.setItem('horizon_users_db', JSON.stringify(storedUsers));

    const { password: _, ...finalUser } = newUser;
    setUser(finalUser);
    localStorage.setItem('horizon_user', JSON.stringify(finalUser));

    return { success: true };
  };

  const logout = async () => {
    localStorage.removeItem('horizon_user');
    setUser(null);
    return { success: true };
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
