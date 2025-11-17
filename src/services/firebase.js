
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBiv8tFjLvRV5QgsUiaCk9kuMJHiNUn5e4",
  authDomain: "login-e6c9a.firebaseapp.com",
  projectId: "login-e6c9a",
  storageBucket: "login-e6c9a.appspot.com", // CORRIGIDO !!!
  messagingSenderId: "249386233304",
  appId: "1:249386233304:web:2a0d297f6b53de688556ad",
  measurementId: "G-DNEMPPMXSM"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
