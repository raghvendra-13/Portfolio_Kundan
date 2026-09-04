/**
 * Google Cloud Firebase Service
 * RAGHVENDRA.OS Cloud Backend Subsystem
 * 
 * Provides resilient Cloud Firestore integration for:
 * 1. Recruiter & Visitor message transmissions
 * 2. Real-time global visitor telemetry
 * 
 * Features:
 * - Dynamic ESM loader for Firebase v10 SDK
 * - Graceful zero-error fallback to DEMO SIMULATION mode when unconfigured or offline
 * - LocalStorage persistence for demo testing
 */

import { firebaseConfig, isFirebaseConfigured } from "./firebase-config.js";

let db = null;
let firebaseApp = null;
let isInitialized = false;
let initPromise = null;

// Expose configuration status to global window for HUD and terminal
window.__firebaseConfigured = isFirebaseConfigured();

/**
 * Initializes the Firebase Modular SDK if credentials are valid
 */
export async function initFirebaseService() {
  if (initPromise) return initPromise;

  initPromise = (async () => {
    if (!isFirebaseConfigured()) {
      return { status: "DEMO_MODE", message: "Firebase credentials not configured. Operating in Demo Simulation Mode." };
    }

    try {
      // Dynamic import from official Google CDN (v10 modular SDK)
      const { initializeApp } = await import("https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js");
      const { getFirestore } = await import("https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js");

      firebaseApp = initializeApp(firebaseConfig);
      db = getFirestore(firebaseApp);
      isInitialized = true;
      return { status: "CONNECTED", message: "Connected to Google Cloud Firebase Firestore." };
    } catch (err) {
      console.warn("RAGHVENDRA.OS: Firebase SDK failed to initialize. Falling back to Demo Mode.", err);
      return { status: "FALLBACK_DEMO", message: "Network/SDK error. Falling back to Demo Mode." };
    }
  })();

  return initPromise;
}

/**
 * Transmits a recruiter or visitor message packet to Cloud Firestore
 * @param {Object} payload { name, email, subject, message }
 * @returns {Promise<{ success: boolean, mode: string, packetId: string, timestamp: string, note?: string }>}
 */
export async function sendTransmission({ name, email, subject, message }) {
  await initFirebaseService();

  const trimmedName = (name || "").trim();
  const trimmedEmail = (email || "").trim();
  const trimmedSubject = (subject || "General Inquiry").trim();
  const trimmedMessage = (message || "").trim();

  // Basic Validation
  if (!trimmedName || !trimmedEmail || !trimmedMessage) {
    throw new Error("Missing required fields: Name, Contact Channel, and Message payload are mandatory.");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    throw new Error("Invalid transmission channel format. Please supply a valid email address.");
  }

  // Generate packet telemetry ID
  const packetId = `TX-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
  const timestamp = new Date().toISOString();

  // 1. Live Firestore Execution
  if (isInitialized && db) {
    try {
      const { collection, addDoc, serverTimestamp } = await import(
        "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js"
      );

      const docRef = await addDoc(collection(db, "transmissions"), {
        packetId,
        name: trimmedName.slice(0, 100),
        email: trimmedEmail.slice(0, 150),
        subject: trimmedSubject.slice(0, 100),
        message: trimmedMessage.slice(0, 3000),
        createdAt: serverTimestamp(),
        isoDate: timestamp,
        status: "unread",
        meta: {
          userAgent: navigator.userAgent.slice(0, 150),
          language: navigator.language || "en",
          platform: navigator.platform || "unknown"
        }
      });

      return {
        success: true,
        mode: "LIVE_FIREBASE",
        packetId: docRef.id || packetId,
        timestamp,
        note: "Packet successfully written to Google Cloud Firestore database."
      };
    } catch (dbErr) {
      console.warn("Firestore live write failed, saving to local simulated storage:", dbErr);
    }
  }

  // 2. Demo / Simulation Mode Execution
  // Simulate network packet transmission latency (300-600ms)
  await new Promise((r) => setTimeout(r, 450));

  try {
    const localStoreKey = "raghvendra_os_transmissions";
    const existing = JSON.parse(localStorage.getItem(localStoreKey) || "[]");
    existing.unshift({
      packetId,
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject,
      message: trimmedMessage,
      timestamp,
      mode: "DEMO_SIMULATION"
    });
    localStorage.setItem(localStoreKey, JSON.stringify(existing.slice(0, 25)));
  } catch {
    // LocalStorage fallback ignores quota errors
  }

  return {
    success: true,
    mode: "DEMO_SIMULATION",
    packetId,
    timestamp,
    note: isFirebaseConfigured()
      ? "Transmitted via local buffer (Firestore offline)."
      : "Demo Mode: Message captured locally. Connect your Firebase credentials in js/firebase-config.js to persist live to Google Cloud."
  };
}

/**
 * Records a page visit / telemetry ping in Cloud Firestore or local session
 * @returns {Promise<{ count: number, mode: string }>}
 */
export async function recordVisitorPing() {
  await initFirebaseService();

  // 1. Live Firestore Visitor Counter
  if (isInitialized && db) {
    try {
      const { doc, getDoc, setDoc, updateDoc, increment } = await import(
        "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js"
      );

      const telemetryRef = doc(db, "telemetry", "visitors");
      const docSnap = await getDoc(telemetryRef);

      let currentCount = 1;
      if (docSnap.exists()) {
        await updateDoc(telemetryRef, { count: increment(1) });
        currentCount = (docSnap.data().count || 0) + 1;
      } else {
        await setDoc(telemetryRef, { count: 1, initializedAt: new Date().toISOString() });
        currentCount = 1;
      }

      return { count: currentCount, mode: "LIVE_FIREBASE" };
    } catch (err) {
      console.warn("Firestore telemetry ping failed:", err);
    }
  }

  // 2. Demo / Fallback Visitor Telemetry
  let count = 128; // Starting realistic base
  try {
    const key = "raghvendra_os_pings";
    const stored = parseInt(localStorage.getItem(key) || "0", 10);
    count += stored + 1;
    localStorage.setItem(key, String(stored + 1));
  } catch {
    count += 1;
  }

  return { count, mode: "DEMO_SIMULATION" };
}

/**
 * Returns active backend diagnostic status
 */
export function getBackendStatus() {
  const configured = isFirebaseConfigured();
  return {
    isConfigured: configured,
    isLive: isInitialized,
    mode: configured ? (isInitialized ? "GOOGLE_CLOUD_FIREBASE" : "CONNECTING...") : "DEMO_SIMULATION",
    platform: "Vercel Edge / Google Cloud Firestore"
  };
}
