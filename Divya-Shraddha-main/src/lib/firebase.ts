// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCGxW--n5ZH6UbjNfH_hO2phdllZsZkokw",
  authDomain: "divya-shraddha.firebaseapp.com",
  projectId: "divya-shraddha",
  storageBucket: "divya-shraddha.firebasestorage.app",
  messagingSenderId: "471869952212",
  appId: "1:471869952212:web:78cb668c72c5a6ea9b6b41",
  measurementId: "G-N6F0CL4L9F"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
