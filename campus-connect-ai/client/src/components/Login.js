import React, { useState } from "react";

import "./Login.css";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  arrayUnion,
} from "firebase/firestore";

import { auth, db } from "../firebase";

import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [isLogin, setIsLogin] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const handleAuth = async () => {
    try {
      if (isLogin) {
        const userCredential = await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

        const uid = userCredential.user.uid;

        const studentRef = doc(db, "students", uid);

        const studentSnap = await getDoc(studentRef);

        if (studentSnap.exists()) {
          const data = studentSnap.data();

          if (!data.attendance.includes(today)) {
            await updateDoc(studentRef, {
              attendance: arrayUnion(today),
            });
          }
        }

        localStorage.setItem("studentName", studentSnap.data().name);

        navigate("/dashboard");
      } else {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        const uid = userCredential.user.uid;

        await setDoc(doc(db, "students", uid), {
          name,
          email,
          attendance: [today],
        });

        localStorage.setItem("studentName", name);

        navigate("/dashboard");
      }
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">

        <h1>Campus Connect AI</h1>

        <p>Your Smart Campus Companion</p>

        {!isLogin && (
          <input
            type="text"
            placeholder="Enter Your Name"
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleAuth}>
          {isLogin ? "Login" : "Signup"}
        </button>

        <span onClick={() => setIsLogin(!isLogin)}>
          {isLogin
            ? "Create New Account"
            : "Already have an account?"}
        </span>

      </div>
    </div>
  );
};

export default Login;