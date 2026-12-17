import { db } from "../src/lib/firebase";
import { doc, updateDoc, increment } from "firebase/firestore";

export async function boostPlayer(playerId, boostAmount = 5) {
  try {
    const playerRef = doc(db, "players", playerId);
    await updateDoc(playerRef, {
      meritScore: increment(boostAmount)
    });
    console.log(`Boosted player ${playerId} by ${boostAmount} points!`);
  } catch (error) {
    console.error("Error boosting player:", error);
  }
}