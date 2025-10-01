// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyADCdhRLgW50hjI322v8pjmFr_GXxHfW78",
  authDomain: "taskfire-8c5c3.firebaseapp.com",
  projectId: "taskfire-8c5c3",
  storageBucket: "taskfire-8c5c3.firebasestorage.app",
  messagingSenderId: "713368103327",
  appId: "1:713368103327:web:e291b4a29eceede91835aa"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);