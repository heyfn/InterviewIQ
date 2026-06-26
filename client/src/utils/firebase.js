
import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-2836d.firebaseapp.com",
  projectId: "interviewiq-2836d",
  storageBucket: "interviewiq-2836d.firebasestorage.app",
  messagingSenderId: "431988449351",
  appId: "1:431988449351:web:f2d412485393d539329162"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export { auth, provider }