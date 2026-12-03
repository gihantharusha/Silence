// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyByHrmOgihXl5yZ6zTtamZADd3IGgvwgd0",
  authDomain: "silence-b1032.firebaseapp.com",
  projectId: "silence-b1032",
  storageBucket: "silence-b1032.firebasestorage.app",
  messagingSenderId: "919641883932",
  appId: "1:919641883932:web:400f44f38dcd2d4f15a6d9",
  measurementId: "G-J1SW1DZN83"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app)
const db = getFirestore(app)

export {db, auth}