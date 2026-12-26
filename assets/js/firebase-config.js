/* =========================================================
   AZER GUIDES — Firebase connection (project: azerguides-46197)
   The web API key below is a public identifier, not a password.
   Access to data is controlled by the Firestore security rules.
   ========================================================= */
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  sendPasswordResetEmail, sendEmailVerification, signOut, updateProfile,
  setPersistence, browserLocalPersistence, browserSessionPersistence,
  verifyPasswordResetCode, confirmPasswordReset, applyActionCode, checkActionCode
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
  getFirestore, doc, getDoc, setDoc, updateDoc, deleteDoc, addDoc, collection, getDocs,
  query, where, orderBy, limit, serverTimestamp, Timestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyClB-P165lrO5B-1-lCdCZBc5sg-oaNRn8",
  authDomain: "azerguides-46197.firebaseapp.com",
  projectId: "azerguides-46197",
  storageBucket: "azerguides-46197.firebasestorage.app",
  messagingSenderId: "607582096486",
  appId: "1:607582096486:web:016e79c3e88a78683031a7"
};

/* Azer Guides mailer (Google Apps Script web app): branded verify / reset / sign-in alert emails.
   Leave "" to fall back to Firebase's plain emails. */
export const MAILER_URL = "https://script.google.com/macros/s/AKfycby9AE1auuFpW3KPUX1Hn2KaOlp3XeASWvn_TmqOVI_0FH2tXT2lsrgVqzi5t5bznpdr/exec";
export const LOGIN_ALERT_URL = MAILER_URL;

/* The site's own pages */
export const SITE_URL = "https://azerguides.click/";
export const ACTION_URL = "https://azerguides.click/auth-action.html";

/* Admin accounts — at most 2 Firebase user IDs (UIDs). Must match the list in the Firestore security rules. */
export const ADMIN_UIDS = ["o8gZiJBIVIgzXIaKFcCYsNeOBL43"];

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export {
  onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  sendPasswordResetEmail, sendEmailVerification, signOut, updateProfile,
  setPersistence, browserLocalPersistence, browserSessionPersistence,
  verifyPasswordResetCode, confirmPasswordReset, applyActionCode, checkActionCode,
  doc, getDoc, setDoc, updateDoc, deleteDoc, addDoc, collection, getDocs,
  query, where, orderBy, limit, serverTimestamp, Timestamp
};

export function isAdminUser(user) {
  return !!(user && user.emailVerified && ADMIN_UIDS.indexOf(user.uid) > -1);
}
