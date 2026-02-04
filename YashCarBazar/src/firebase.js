// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAJZWNzJll_h58nJHR4VNf8v6kuTbtKraE",
    authDomain: "name-4a1f6.firebaseapp.com",
    projectId: "name-4a1f6",
    storageBucket: "name-4a1f6.firebasestorage.app",
    messagingSenderId: "296092628846",
    appId: "1:296092628846:web:1999e49c236a2f1ef8337f",
    measurementId: "G-8BV0YLPR02"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
const analytics = getAnalytics(app); // Optional usage

export default app;
