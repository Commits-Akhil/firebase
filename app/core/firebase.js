// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAokkbtG4DJ_Hpm5cNDYJQWw3rp6hKBHis",
  authDomain: "todo-list67.firebaseapp.com",
  projectId: "todo-list67",
  storageBucket: "todo-list67.firebasestorage.app",
  messagingSenderId: "1010902594702",
  appId: "1:1010902594702:web:13f1d446e80f776fef45df"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);