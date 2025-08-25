import { createContext, useEffect, useState } from "react";
import { auth } from "../FireBase/firebaseConfig";
import {
  createUserWithEmailAndPassword, // Signup
  signInWithEmailAndPassword,     // Login
  signOut,                        // Logout
  onAuthStateChanged               // Track auth state
} from "firebase/auth";
export const AuthContext=createContext();

export const AuthProvider=({children})=>{
    const[currentUser,setCurrentUser]=useState(null);
    const[loading,setLoading]=useState(true);

    const signup=(email,password)=>{
        return createUserWithEmailAndPassword(auth,email,password);
    }
    const login=(email,password)=>{
        return signInWithEmailAndPassword(auth,email,password);
    }
    const logout=()=>{
        return signOut(auth);
    }
    useEffect(()=>{
        const unsub=onAuthStateChanged(auth,(user)=>{
            setCurrentUser(user);
            setLoading(false);
        });
        return unsub;
    },[]);
    const value={
        currentUser,
        signup,
        login,
        logout
    };
    return(<>
    <AuthContext.Provider value={value}>
        {!loading&&children}
    </AuthContext.Provider>
    </>)
}