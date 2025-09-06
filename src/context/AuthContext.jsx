import { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import apiService from '../api/apiService';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Initialize authTokens state directly from localStorage
  const [authTokens, setAuthTokens] = useState(() =>
    localStorage.getItem('accessToken')
      ? {
          access: localStorage.getItem('accessToken'),
          refresh: localStorage.getItem('refreshToken'),
        }
      : null
  );

  // Initialize user state by decoding the token from localStorage if it exists
  const [user, setUser] = useState(() =>
    localStorage.getItem('accessToken')
      ? jwtDecode(localStorage.getItem('accessToken'))
      : null
  );

  const navigate = useNavigate();

  const loginUser = async (email, password) => {
    try {
      const response = await apiService.post('/token/', {
        email: email,
        password: password,
      });
      const data = response.data;

      // Update state
      setAuthTokens(data);
      setUser(jwtDecode(data.access));

      // Update localStorage
      localStorage.setItem('accessToken', data.access);
      localStorage.setItem('refreshToken', data.refresh);

    } catch (error) {
      console.error("Login failed:", error);
      // Re-throw the error so the LoginPage can catch it and show a toast
      throw error;
    }
  };

  const logoutUser = () => {
    // Clear state
    setAuthTokens(null);
    setUser(null);
    
    // Clear localStorage
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    
    // Redirect to login
    navigate('/login');
  };

  // This is the value that will be available to all consuming components
  const contextData = {
    user,
    authTokens,
    loginUser,
    logoutUser,
  };

  return (
    <AuthContext.Provider value={contextData}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to easily use the context
export const useAuth = () => useContext(AuthContext);

export default AuthContext;