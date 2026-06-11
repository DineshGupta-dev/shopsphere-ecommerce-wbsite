import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCP_FtMRfOORP-dSphZD_aWS0-NP2CLozU",
  authDomain: "e-commerce-website-29d8e.firebaseapp.com",
  projectId: "e-commerce-website-29d8e",
  storageBucket: "e-commerce-website-29d8e.firebasestorage.app",
  messagingSenderId: "1019928986233",
  appId: "1:1019928986233:web:ce54d7bde98f197b9e4aa8",
  measurementId: "G-BM8KT99FMJ"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
