import  { doc, updateDoc}  from "firebase/firestore";
import {db} from "./firebase";
export async function calculateMeritScore(userId, stats = {}) {
  const { 
    gamesPlayed = 0, 
    winRate = 0, 
    apPoints = 0, 
    drillsCompleted = 0 
  } = stats;

  // Merit Score Formula
  const performanceFactor = gamesPlayed * 10 + winRate * 2;
  const engagementFactor = apPoints * 0.1 + drillsCompleted * 15;
  const totalMeritScore = Math.round(performanceFactor + engagementFactor);

  try {
    const userDocRef = doc(db, "users", userId);
    await updateDoc(userDocRef, {
      meritScore: totalMeritScore,
      lastScoreUpdate: new Date().toISOString()
    });

    return { success: true, meritScore: totalMeritScore };
  } catch (error) {
    console.error("Error updating Merit Score:", error);
    return { success: false, error: error.message };
  }
}