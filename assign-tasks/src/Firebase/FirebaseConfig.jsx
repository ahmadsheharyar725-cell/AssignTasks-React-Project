import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyDJVUzEotFdfiDzV1i-IkCuXjkPGmxjCX4",
  authDomain: "assigntasks-28a44.firebaseapp.com",
  projectId: "assigntasks-28a44",
  storageBucket: "assigntasks-28a44.firebasestorage.app",
  messagingSenderId: "367521883989",
  appId: "1:367521883989:web:fdf7ee7fe12270c86631dc",
  measurementId: "G-FSB39BD8TL"
};
const app=initializeApp(firebaseConfig);
export const auth=getAuth(app);
export default app;
