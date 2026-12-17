import { db } from '../src/lib/firebase';
import { 
  collection, 
  addDoc, 
  doc, 
  updateDoc, 
  query, 
  where, 
  onSnapshot, 
  serverTimestamp 
} from 'firebase/firestore';

// Send a new 1v1 or queue request
export async function sendHooperRequest(nodeId, senderId, senderName, receiverId, requestType = "1v1_challenge") {
  const requestsRef = collection(db, "requests"); // or `nodes/${nodeId}/requests` if using subcollections
  return await addDoc(requestsRef, {
    nodeId,
    senderId,
    senderName,
    receiverId,
    requestType,
    status: "pending",
    timestamp: serverTimestamp()
  });
}

// Listen to incoming requests in real time
export function listenToIncomingRequests(currentHooperId, callback) {
  const requestsRef = collection(db, "requests");
  const q = query(
    requestsRef, 
    where("receiverId", "==", currentHooperId),
    where("status", "==", "pending")
  );

  return onSnapshot(q, (snapshot) => {
    const requests = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(requests);
  });
}

// Accept or decline a request
export async function updateRequestStatus(requestId, newStatus) {
  const requestRef = doc(db, "requests", requestId);
  return await updateDoc(requestRef, {
    status: newStatus
  });
}