import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCbUMEJOYB-PKtBtz8kPZB6zb7jc5aIBt8",

  authDomain: "campus-connect-ai-93520.firebaseapp.com",

  projectId: "campus-connect-ai-93520",

  storageBucket: "campus-connect-ai-93520.appspot.com",

  messagingSenderId: "393831816418",

  appId: "1:393831816418:web:6468f2ab7c5684bebf52bb",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);