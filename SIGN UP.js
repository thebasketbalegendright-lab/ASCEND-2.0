import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebaseConfig";

export async function handleSignUp(email, password, profileData) {
  try {
    // 1. Create the Auth user
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // 2. Save user profile into Firestore with explicit UID binding
    const userDocRef = doc(db, "users", user.uid);
    await setDoc(userDocRef, {
      uid: user.uid,
      email: user.email,
      username: profileData.username || "",
      ascenderId: profileData.ascenderId || `#${profileData.username}`,
      height: profileData.height || "", // e.g., "5'7\""
      weight: profileData.weight || "", // e.g., "175"
      position: profileData.position || "PG",
      operatorType: profileData.operatorType || "2-WAY DEFENDER",
      createdAt: new Date().toISOString()
    }, { merge: true });

    return { success: true, uid: user.uid };
  } catch (error) {
    console.error("Error signing up:", error);
    return { success: false, error: error.message };
  }