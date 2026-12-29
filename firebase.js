// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAcZ7BA65zvq0WXQbUTaVq2OcyKTsMfWvY",
  authDomain: "tortorr-93439.firebaseapp.com",
  projectId: "tortorr-93439",
  storageBucket: "tortorr-93439.firebasestorage.app",
  messagingSenderId: "325508770213",
  appId: "1:325508770213:web:9949b4ce70bc730ba2e04c",
  measurementId: "G-10B57VXED8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);