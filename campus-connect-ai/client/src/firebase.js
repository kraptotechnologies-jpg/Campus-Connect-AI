import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDjwjaG08-FSuRkiwuUdAD1u6JPJ5b_7mo",
  authDomain: "campus-connect-ai-a7024.firebaseapp.com",
  projectId: "campus-connect-ai-a7024",
  storageBucket: "campus-connect-ai-a7024.firebasestorage.app",
  messagingSenderId: "324681669927",
  appId: "1:324681669927:web:0f1588e5b42eb2ffa1dd02",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);