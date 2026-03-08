import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyA6Qvov-GAjLF6XS5BhlX31PDfk5WC-ECs",
  authDomain: "shop1-9ad98.firebaseapp.com",
  projectId: "shop1-9ad98",
  storageBucket: "shop1-9ad98.firebasestorage.app",
  messagingSenderId: "1020178412710",
  appId: "1:1020178412710:web:14406968f47f47dcae3067",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
