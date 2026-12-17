import React, { useState } from "react";
import { doc, updateDoc, arrayUnion, setDoc } from "firebase/firestore";
import { db, auth } from "./firebase";

// Hook/Function to register for an active run in Firestore
export async function registerForRun(runId, runDetails) {
  const user = auth.currentUser;
  if (!user) {
    alert("Please log in to register for runs.");
    return { success: false, error: "User not authenticated" };
  }

  try {
    const userDocRef = doc(db, "users", user.uid);
    
    // Add run to user's active registrations
    await updateDoc(userDocRef, {
      activeRuns: arrayUnion({
        runId,
        ...runDetails,
        registeredAt: new Date().toISOString()
      })
    });

    return { success: true };
  } catch (error) {
    console.error("Error registering for run:", error);
    return { success: false, error: error.message };
  }
}

// Function to create a brand new run in Firestore
export async function createNewRun(runData) {
  const user = auth.currentUser;
  if (!user) return { success: false, error: "Not logged in" };

  try {
    const runId = `run_${Date.now()}`;
    const runDocRef = doc(db, "runs", runId);

    await setDoc(runDocRef, {
      runId,
      createdBy: user.uid,
      title: runData.title,
      location: runData.location,
      time: runData.time,
      mode: runData.mode || "5v5",
      createdAt: new Date().toISOString()
    });

    return { success: true, runId };
  } catch (error) {
    console.error("Error creating run:", error);
    return { success: false, error: error.message };
  }
}

// React State Manager for Run Dashboard Views
export function useRunRegistrations() {
  const [activeRuns, setActiveRuns] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleRegister = async (runId, runDetails) => {
    const res = await registerForRun(runId, runDetails);
    if (res.success) {
      setActiveRuns((prev) => [...prev, { runId, ...runDetails }]);
    }
  };

  return {
    activeRuns,
    isModalOpen,
    setIsModalOpen,
    handleRegister,
    hasActiveRuns: activeRuns.length > 0
  };
}