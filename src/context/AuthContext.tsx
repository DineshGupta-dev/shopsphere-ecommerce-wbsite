import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  User as FirebaseUser
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { UserData } from '../types';
import toast from 'react-hot-toast';

interface AuthContextType {
  user: UserData | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setFirebaseUser(currentUser);
      if (currentUser) {
        try {
          const docRef = doc(db, 'users', currentUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setUser(docSnap.data() as UserData);
          } else {
            console.warn('User document not found in Firestore. Creating it...');
            const newUserData: UserData = {
              uid: currentUser.uid,
              name: currentUser.displayName || currentUser.email?.split('@')[0] || 'User',
              email: currentUser.email || '',
              role: 'user',
              createdAt: serverTimestamp()
            };
            
            try {
              await setDoc(docRef, newUserData);
              setUser(newUserData);
            } catch (createErr: any) {
              console.error("Failed to create missing user document:", createErr);
              setUser({
                ...newUserData,
                createdAt: new Date()
              });
            }
          }
        } catch (error: any) {
          if (error.code === 'permission-denied') {
            console.warn("User data fetch prevented by security rules. Waiting for rules update.");
          } else {
            console.warn("Error fetching user data:", error.message);
          }
          setUser({
            uid: currentUser.uid,
            name: currentUser.displayName || currentUser.email?.split('@')[0] || 'User',
            email: currentUser.email || '',
            role: 'user',
            createdAt: new Date()
          });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success('Successfully logged in');
    } catch (error) {
      toast.error('Failed to log in');
      throw error;
    }
  };

  const register = async (name: string, email: string, password: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const currentUser = userCredential.user;
      
      const userData: UserData = {
        uid: currentUser.uid,
        name,
        email,
        role: 'user',
        createdAt: serverTimestamp()
      };

      try {
        await setDoc(doc(db, 'users', currentUser.uid), userData);
      } catch (error) {
        console.error("Error setting user doc in Firestore (likely missing security rules). Using local config.", error);
        userData.createdAt = new Date();
      }
      
      setUser(userData);
      toast.success('Account created successfully');
    } catch (error) {
      toast.error('Failed to create account');
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      toast.success('Successfully logged out');
    } catch (error) {
      toast.error('Failed to log out');
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, firebaseUser, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
