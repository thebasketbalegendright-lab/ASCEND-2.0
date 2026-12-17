import React, { useState } from 'react';
import { Camera } from 'lucide-react';
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, updateDoc, arrayUnion, increment } from "firebase/firestore";
import { storage, db } from "../firebase/config";

// 1. Capture & Storage Utility
export const captureHighlightClip = async (mediaStream, userId, nodeName = "Centura Dome") => {
  if (!mediaStream) {
    console.error("No active stream found to capture clip.");
    return;
  }

  return new Promise((resolve, reject) => {
    const recordedChunks = [];
    const mediaRecorder = new MediaRecorder(mediaStream, { mimeType: "video/webm" });

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        recordedChunks.push(event.data);
      }
    };

    mediaRecorder.onstop = async () => {
      try {
        const clipBlob = new Blob(recordedChunks, { type: "video/webm" });
        const clipFileName = `clips/${userId}_${Date.now()}.webm`;
        const storageRef = ref(storage, clipFileName);

        await uploadBytes(storageRef, clipBlob);
        const downloadURL = await getDownloadURL(storageRef);

        const userRef = doc(db, "users", userId);
        await updateDoc(userRef, {
          apBalance: increment(25),
          meritPoints: increment(20),
          clipUploads: arrayUnion({
            clipUrl: downloadURL,
            node: nodeName,
            createdAt: new Date().toISOString(),
            earnedAP: 25
          })
        });

        console.log("[ASCENDICAST]: Clip saved! +25 AP awarded.");
        resolve(downloadURL);
      } catch (err) {
        console.error("Error saving clip:", err);
        reject(err);
      }
    };

    mediaRecorder.start();
    setTimeout(() => {
      mediaRecorder.stop();
    }, 15000);
  });
};

// 2. UI Clip Button Component
export const ClipCaptureButton = ({ mediaStream, userId, nodeName }) => {
  const [isClipping, setIsClipping] = useState(false);

  const handleTakeClip = async () => {
    if (!mediaStream || isClipping) return;

    setIsClipping(true);
    try {
      await captureHighlightClip(mediaStream, userId, nodeName);
      alert("Highlight Clip Captured! +25 AP Added to Wallet.");
    } catch (err) {
      alert("Failed to capture clip. Check stream connection.");
    } finally {
      setIsClipping(false);
    }
  };

  return (
    <button
      onClick={handleTakeClip}
      disabled={isClipping}
      className={`px-4 py-2.5 rounded-xl font-mono font-bold text-xs tracking-wider uppercase flex items-center space-x-2 transition-all ${
        isClipping
          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40 animate-pulse'
          : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20'
      }`}
    >
      <Camera className="w-4 h-4" />
      <span>{isClipping ? "RECORDING 15S CLIP..." : "[ TAKE CLIP (+25 AP) ]"}</span>
    </button>
  );
};