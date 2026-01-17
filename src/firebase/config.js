import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBfbAQfbTju4hShcik2_ko9RqWfPRWBikA",
  authDomain: "mind-reader-game-7fe45.firebaseapp.com",
  projectId: "mind-reader-game-7fe45",
  storageBucket: "mind-reader-game-7fe45.appspot.com",
  messagingSenderId: "420392998694",
  appId: "1:420392998694:web:eab8303cfb4524808793e7"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
