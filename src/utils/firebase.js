// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { setPersistence, browserLocalPersistence } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB_AxtJWqxzxsiKaE1zS5qyy7kWPNYz0zc",
  authDomain: "netflixnew-b9a4d.firebaseapp.com",
  projectId: "netflixnew-b9a4d",
  storageBucket: "netflixnew-b9a4d.firebasestorage.app",
  messagingSenderId: "464611170153",
  appId: "1:464611170153:web:d27219f4bf4c044cf48ff8",
  measurementId: "G-HPZW46JSYE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
 export const auth = getAuth();

 // ✅ Set persistence *after* auth is created
setPersistence(auth, browserLocalPersistence)
  .then(() => {
    console.log("✅ Firebase persistence: local");
  })
  .catch((error) => {
    console.error("Persistence error:", error);
  });