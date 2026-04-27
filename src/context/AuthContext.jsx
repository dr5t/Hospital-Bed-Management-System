import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged, 
  sendEmailVerification,
  signInWithPopup,
  GoogleAuthProvider
} from 'firebase/auth';
import { doc, getDoc, setDoc, collection, query, where, getDocs } from 'firebase/firestore';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      const masterSession = localStorage.getItem('master_admin_session');
      if (masterSession) {
        setUser(JSON.parse(masterSession));
        setLoading(false);
        return;
      }

      if (firebaseUser) {
        // If user is logged in, fetch their profile from Firestore
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        if (userDoc.exists()) {
          setUser({ ...firebaseUser, ...userDoc.data() });
        } else {
          // If Firestore doc doesn't exist (e.g. first Google login), create a basic one
          const basicProfile = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            name: firebaseUser.displayName || 'User',
            role: 'user',
            createdAt: new Date().toISOString()
          };
          await setDoc(doc(db, 'users', firebaseUser.uid), basicProfile);
          setUser({ ...firebaseUser, ...basicProfile });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    try {
      // MASTER KEY BYPASS
      if (email === 'admin@bedmgmt.com' && password === 'MasterAdmin2026!') {
        const masterUser = {
          uid: 'master_admin_bypass',
          email: 'admin@bedmgmt.com',
          name: 'Master Admin',
          role: 'superadmin',
          organization: 'Clinical Horizon Master',
          emailVerified: true
        };
        setUser(masterUser);
        localStorage.setItem('master_admin_session', JSON.stringify(masterUser));
        return { success: true, user: masterUser };
      }

      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      if (!firebaseUser.emailVerified) {
        return { success: false, message: 'VERIFICATION_REQUIRED', user: firebaseUser };
      }

      return { success: true, user: firebaseUser };
    } catch (error) {
      let message = 'Login failed';
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        message = 'Invalid email or password';
      }
      return { success: false, message };
    }
  };

  const loginWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      return { success: true, user: result.user };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  const register = async (email, password, userData) => {
    try {
      // 1. Check if hospital ID is unique (if applicable)
      if (userData.role === 'hospital_admin' && userData.hospitalId) {
        const q = query(collection(db, 'users'), where('hospitalId', '==', userData.hospitalId));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          return { success: false, message: 'Hospital with this Hospital ID already exists' };
        }
      }

      // 2. Create the Auth user
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      // 3. Send verification email immediately after creation
      await sendEmailVerification(firebaseUser);

      // 4. Create user profile in Firestore
      const userProfile = {
        uid: firebaseUser.uid,
        email: email,
        name: userData.name || 'User',
        role: userData.role || 'user',
        organization: userData.hospitalName || 'Clinical Horizon',
        hospitalId: userData.role === 'hospital_admin' ? userData.hospitalId : 'h1',
        emailVerified: false,
        createdAt: new Date().toISOString()
      };

      await setDoc(doc(db, 'users', firebaseUser.uid), userProfile);
      
      return { success: true, verificationSent: true };
    } catch (error) {
      let message = 'Registration failed';
      if (error.code === 'auth/email-already-in-use') message = 'Email already registered';
      if (error.code === 'auth/weak-password') message = 'Password is too weak';
      if (error.code === 'auth/invalid-email') message = 'Invalid email address';
      return { success: false, message: error.message || message };
    }
  };

  const logout = async () => {
    try {
      localStorage.removeItem('master_admin_session');
      await signOut(auth);
      return { success: true };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  const resendVerification = async () => {
    if (auth.currentUser) {
      await sendEmailVerification(auth.currentUser);
      return { success: true };
    }
    return { success: false, message: 'No user signed in' };
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loginWithGoogle, resendVerification, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
