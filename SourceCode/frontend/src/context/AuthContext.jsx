import { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth } from '../firebase';
import api from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  //user info from our backend (id, email, fullName, role)
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  //full name is kept here until the new user is saved to our database
  const pendingName = useRef(null);

  useEffect(() => {
    //runs on login, register, logout and page refresh
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setLoading(true);
        try {
          const res = await api.post('/users/sync', { fullName: pendingName.current });
          setUser(res.data);
        } catch {
          // backend could not save the user, so sign out from firebase too
          await signOut(auth);
          setUser(null);
        } finally {
          pendingName.current = null;
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  async function login(email, password) {
    await signInWithEmailAndPassword(auth, email, password);
  }

  async function register(fullName, email, password) {
    pendingName.current = fullName;
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (err) {
      pendingName.current = null;
      throw err;
    }
  }

  async function logout() {
    await signOut(auth);
  }

  const value = {
    user,
    loading,
    isAdmin: user?.role === 'ADMIN',
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}