import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {string} [avatar]
 */

/**
 * @typedef {Object} AuthContextType
 * @property {User|null} user
 * @property {boolean} isAuthenticated
 * @property {Function} login
 * @property {Function} register
 * @property {Function} logout
 */

const AuthContext = createContext(undefined);

/**
 * AuthProvider component
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @returns {React.ReactElement}
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('mmya_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('mmya_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('mmya_user');
    }
  }, [user]);

  /**
   * Mock login function
   * @param {string} email - User email
   * @param {string} [name] - User name
   */
  const login = (email, name = 'Utilisateur') => {
    const mockUser = {
      id: 'usr_' + Math.random().toString(36).substr(2, 9),
      name: name.split('@')[0],
      email: email,
      avatar: `https://ui-avatars.com/api/?name=${name}&background=22c55e&color=fff`
    };
    setUser(mockUser);
  };

  /**
   * Mock register function
   * @param {string} email - User email
   * @param {string} name - User name
   */
  const register = (email, name) => {
    const newUser = {
      id: 'usr_' + Math.random().toString(36).substr(2, 9),
      name: name,
      email: email,
      avatar: `https://ui-avatars.com/api/?name=${name}&background=22c55e&color=fff`
    };
    setUser(newUser);
  };

  /**
   * Logout function
   */
  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      login, 
      register, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Hook to use the Auth context
 * @returns {AuthContextType}
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
