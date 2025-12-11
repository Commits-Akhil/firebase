// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBjS_MQodp8vArj268INUxa0XkkVQJ6Ipw",
  authDomain: "skill-lab-c3fd0.firebaseapp.com",
  projectId: "skill-lab-c3fd0",
  storageBucket: "skill-lab-c3fd0.firebasestorage.app",
  messagingSenderId: "267044364563",
  appId: "1:267044364563:web:f6aa05b6ad941684d2bae6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);