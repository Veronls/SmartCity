import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyClz6uZSFCGeRYFNeovU5o_tkpqR8lnok0",
  authDomain: "smartcity-b0f2c.firebaseapp.com",
  projectId: "smartcity-b0f2c",
  storageBucket: "smartcity-b0f2c.firebasestorage.app",
  messagingSenderId: "1047634177975",
  appId: "1:1047634177975:web:1f285308bc8b162a950232",
  measurementId: "G-NHBR51VZFM",
};

const app = initializeApp(firebaseConfig);

// Initialize authentication with persistent storage
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Initialize Firestore database
export const db = getFirestore(app);
