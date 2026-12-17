import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}import { db } from './firebaseConfig';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Handle joining or switching node queues
export async function handleJoinNodeQueue(userId, nodeData) {
  try {
    const userProfileRef = doc(db, 'users', userId);
    
    // Updates the player profile with the active node lobby & queue status
    await updateDoc(userProfileRef, {
      'nodeStatus.activeNode': nodeData.name,
      'nodeStatus.location': nodeData.location,
      'nodeStatus.isQueued': true,
      'nodeStatus.queueJoinedAt': serverTimestamp(),
      'nodeStatus.nodeId': nodeData.id
    });

    console.log(`Successfully connected user ${userId} to lobby: ${nodeData.name}`);
  } catch (error) {
    console.error("Error syncing node queue to player profile:", error);
  }
}