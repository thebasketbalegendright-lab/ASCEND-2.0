import { db } from '../src/lib/firebase';
import { 
  doc, 
  getDoc, 
  updateDoc, 
  addDoc, 
  collection, 
  query, 
  where, 
  getDocs, 
  increment, 
  serverTimestamp 
} from 'firebase/firestore';

/**
 * 1. PLAYER CHECK-IN (Player scans a Court/Event QR Code)
 * Updates active node, status, merit score, and logs to checkIns subcollection.
 */
export async function handlePlayerCheckIn(playerDocId, scannedQrCodeId) {
  try {
    // Step A: Find the event matching the scanned QR code
    const eventsRef = collection(db, "events");
    const q = query(eventsRef, where("qrcodeId", "==", scannedQrCodeId), where("isActive", "==", true));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      throw new Error("Invalid or inactive QR code scanned.");
    }

    const eventDoc = querySnapshot.docs[0];
    const eventData = eventDoc.data();
    const pointsToAward = eventData.pointsValue || 10;
    const targetNodeId = eventData.nodeId || "node_001";

    // Step B: Update the main player document
    const playerRef = doc(db, "players", playerDocId);
    await updateDoc(playerRef, {
      activeNodeId: targetNodeId,
      status: "In Queue",
      meritScore: increment(pointsToAward),
      lastCheckIn: serverTimestamp()
    });

    // Step C: Log permanent history entry in /players/{playerDocId}/checkIns
    const checkInsSubcollection = collection(db, "players", playerDocId, "checkIns");
    await addDoc(checkInsSubcollection, {
      nodeId: targetNodeId,
      eventId: eventDoc.id,
      pointsEarned: pointsToAward,
      type: "QR_SCAN",
      timestamp: serverTimestamp()
    });

    console.log(`Success: Player ${playerDocId} checked into ${targetNodeId}! +${pointsToAward} Merit Points`);
    return { success: true, pointsAwarded: pointsToAward, nodeId: targetNodeId };

  } catch (error) {
    console.error("Player check-in error:", error.message);
    return { success: false, error: error.message };
  }
}

/**
 * 2. FAN BADGE SCAN (Fan scans a Player's Personal QR Code)
 * Searches for player by their personal `qrCode` field and returns their profile.
 */
export async function handleFanScanPlayerBadge(scannedPlayerQrCode) {
  try {
    // Find player document matching the personal qrCode field (e.g. "PLAYER_NICK_001")
    const playersRef = collection(db, "players");
    const q = query(playersRef, where("qrCode", "==", scannedPlayerQrCode));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      throw new Error("No player found with this QR code.");
    }

    const playerDoc = querySnapshot.docs[0];
    const playerData = playerDoc.data();

    console.log(`Success: Loaded profile for ${playerData.displayName}`);
    return {
      success: true,
      playerId: playerDoc.id,
      profile: {
        displayName: playerData.displayName,
        archetype: playerData.archetype,
        role: playerData.role,
        meritScore: playerData.meritScore,
        status: playerData.status,
        activeNodeId: playerData.activeNodeId
      }
    };

  } catch (error) {
    console.error("Fan scan error:", error.message);
    return { success: false, error: error.message };
  }
}