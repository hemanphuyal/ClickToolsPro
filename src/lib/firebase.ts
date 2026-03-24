import { initializeApp, getApps } from "firebase/app";
import "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBfy18pzstr5UGMh4ddRZhfB1mUu4VvzH4",
  authDomain: "clicktools-pro.firebaseapp.com",
  projectId: "clicktools-pro",
  storageBucket: "clicktools-pro.firebasestorage.app",
  messagingSenderId: "375898680830",
  appId: "1:375898680830:android:2413ec37c36d141eb864af",
};

if (getApps().length === 0) {
  initializeApp(firebaseConfig);
}
