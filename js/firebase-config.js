/**
 * Google Cloud Firebase Configuration
 * RAGHVENDRA.OS Cloud Telemetry & Transmission Subsystem
 * 
 * Instructions:
 * 1. Create a free project at https://console.firebase.google.com/
 * 2. Click "Add App" -> Web (</>) -> Register App
 * 3. Copy the "firebaseConfig" object credentials and replace the placeholder strings below.
 * 4. In Firebase Console, go to "Build" -> "Firestore Database" -> "Create database".
 * 5. In "Rules", paste the rules provided in the project's `firestore.rules` file.
 * 
 * Note: If placeholders are left as-is, RAGHVENDRA.OS automatically operates in
 * DEMO / SIMULATION MODE with realistic HUD packet transmission feedback,
 * preventing any crash or network errors!
 */

export const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY_HERE",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID_HERE",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID_HERE",
  appId: "YOUR_APP_ID_HERE",
  measurementId: "YOUR_MEASUREMENT_ID_HERE"
};

/**
 * Validates if actual Firebase credentials have been configured
 * @returns {boolean}
 */
export function isFirebaseConfigured() {
  return Boolean(
    firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.includes("YOUR_") &&
    firebaseConfig.projectId &&
    !firebaseConfig.projectId.includes("YOUR_")
  );
}
