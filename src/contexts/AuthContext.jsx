import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from "firebase/auth";
import { auth, db } from "../lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userData, setUserData] = useState(null); // Extended user data from Firestore
  const [loading, setLoading] = useState(true);

  const signup = useCallback(async (email, password) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    // Initialize user in Firestore
    const newUserData = {
      uid: userCredential.user.uid,
      email,
      points: 0,
      streak: 0,
      focusSessions: 0,
      badges: ["Beginner"],
      createdAt: new Date().toISOString()
    };
    await setDoc(doc(db, "users", userCredential.user.uid), newUserData);
    setUserData(newUserData);
    return userCredential;
  }, []);

  const login = useCallback((email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  }, []);

  const logout = useCallback(() => {
    if (currentUser?.isGuest) {
      setCurrentUser(null);
      setUserData(null);
      return Promise.resolve();
    }
    return signOut(auth);
  }, [currentUser]);

  const loginAsGuest = useCallback(() => {
    const guestUser = {
      uid: "guest",
      email: "guest@example.com",
      isGuest: true
    };
    const guestData = {
      uid: "guest",
      email: "guest@example.com",
      points: 450,
      streak: 5,
      focusSessions: 12,
      badges: ["Beginner", "Focused", "Master"]
    };
    setCurrentUser(guestUser);
    setUserData(guestData);
    setLoading(false);
    return Promise.resolve();
  }, []);

  const updateUserData = useCallback(async (newData) => {
    if (!currentUser) return;
    const userRef = doc(db, "users", currentUser.uid);
    await setDoc(userRef, newData, { merge: true });
    setUserData(prev => ({ ...prev, ...newData }));
  }, [currentUser]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        // Fetch user data from firestore
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserData(docSnap.data());
        } else {
          // If oauth or someone created outside signup flow, handle here
          const fallbackData = {
            uid: user.uid,
            email: user.email,
            points: 0,
            streak: 0,
            focusSessions: 0,
            badges: ["Beginner"]
          };
          await setDoc(docRef, fallbackData);
          setUserData(fallbackData);
        }
      } else {
        setUserData(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = useMemo(() => ({
    currentUser,
    userData,
    signup,
    login,
    loginAsGuest,
    logout,
    updateUserData
  }), [currentUser, userData, signup, login, loginAsGuest, logout, updateUserData]);

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
