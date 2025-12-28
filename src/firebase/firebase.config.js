// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBtAd51SncqtCCVk7K_JZdC4yOVfqvDMnw",
  authDomain: "vehicles-project-d774b.firebaseapp.com",
  projectId: "vehicles-project-d774b",
  storageBucket: "vehicles-project-d774b.firebasestorage.app",
  messagingSenderId: "1072911985978",
  appId: "1:1072911985978:web:273f5f3b9ffda4be817403"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export default app;