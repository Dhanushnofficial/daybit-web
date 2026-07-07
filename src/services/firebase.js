// firebase.js

import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

/* ================= FIREBASE CONFIG ================= */

const firebaseConfig = {
  apiKey: "AIzaSyB2HV1n4Uip3JwTCXtpX5Pf2PqTWWldFrQ",
  authDomain: "daybit26.firebaseapp.com",
  projectId: "daybit26",
  storageBucket: "daybit26.firebasestorage.app",
  messagingSenderId: "765369111860",
  appId: "1:765369111860:web:b96f508399f912ffddc161",
};

/* ================= INITIALIZE APP ================= */

const app = initializeApp(firebaseConfig);

/* ================= AUTH ================= */

export const auth = getAuth(app);

/* ================= FIRESTORE ================= */

export const db = getFirestore(app);

export default app;