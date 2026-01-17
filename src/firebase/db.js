import { db } from "./config";
import { doc, setDoc, getDoc, updateDoc, increment, serverTimestamp } from "firebase/firestore";

export const createUserIfNotExists = async (user) => {
  const userRef = doc(db, "users", user.uid);
  const snap = await getDoc(userRef);

  if (!snap.exists()) {
    await setDoc(userRef, {
      name: user.displayName,
      email: user.email,
      totalPlays: 0,
      lastGuessedNumber: null,
      createdAt: serverTimestamp()
    });
  }
};


export const updateGameStats = async (user, guessedNumber, difficulty) => {
  const userRef = doc(db, "users", user.uid);

  await updateDoc(userRef, {
    totalPlays: increment(1),
    lastGuessedNumber: guessedNumber,
    lastDifficulty: difficulty,
    lastPlayedAt: serverTimestamp()
  });
};
