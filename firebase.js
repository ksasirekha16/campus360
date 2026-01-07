import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDIMqSTUnzyD2vVeYFj05zWjKultYAAwuQ",
  authDomain: "campus360-ca146.firebaseapp.com",
  projectId: "campus360-ca146",
  storageBucket: "campus360-ca146.firebasestorage.app",
  messagingSenderId: "174068832400",
  appId: "1:174068832400:web:e238a2cb48e709c14e6015",
  measurementId: "G-100PZT498M"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);