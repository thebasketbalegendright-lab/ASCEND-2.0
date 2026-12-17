import { recomputeMeritScore } from "./protectedFunctions";

// Recalculates a player's Merit Score from their latest activity/performance stats
// and persists it straight onto their users/{uid} profile document in Firestore.
//
// stats supports any of:
//   drillsCompleted, ascendPoints, runsRegistered, pointsPerGame, assists, rebounds
// Any fields omitted are treated as 0 and simply don't contribute to the score.
export async function calculateMeritScore(uid, _stats = {}) {
  if (!uid) {
    return { success: false, error: "Missing user id" };
  }

  try {
    const result = await recomputeMeritScore();
    return { success: true, meritScore: result.meritScore, verifiedAp: result.verifiedAp };
  } catch (error) {
    console.error("Error calculating merit score:", error);
    return { success: false, error: error.message };
  }
}
