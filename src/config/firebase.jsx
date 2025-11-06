// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCIpKDHvbOgDhjqEAAYheI_qnOPvlwykf8",
  authDomain: "project-01-304130.firebaseapp.com",
  projectId: "project-01-304130",
  storageBucket: "project-01-304130.firebasestorage.app",
  messagingSenderId: "534277827184",
  appId: "1:534277827184:web:2fd12012cb58f7cff462b5",
  measurementId: "G-H4L19BEZT5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { analytics, db };
