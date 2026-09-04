# 🚀 Production Deployment Guide: Vercel & Google Cloud Firebase

This guide provides step-by-step instructions for deploying **RAGHVENDRA.OS** to **Vercel** and connecting it to a free, scalable backend on **Google Cloud / Firebase Firestore** for message transmissions and live visitor telemetry.

---

## ⚡ Quick Summary

- **Frontend Hosting**: **Vercel** (Global Edge CDN, automatic HTTPS, zero-config static hosting).
- **Backend Database**: **Google Cloud Firebase Firestore** (Serverless NoSQL database for recruiter transmissions & visitor pings).
- **Zero-Build Architecture**: Runs natively without Webpack, Vite, or npm build steps. Out-of-the-box, it also runs in **Demo / Simulation Mode** if Firebase is not yet configured.

---

## Part 1: Deploying to Vercel (Time: 1 Minute)

### Option A: Via GitHub (Recommended)

1. Push your portfolio code to your GitHub account:
   ```bash
   git init
   git add .
   git commit -m "Deploy: RAGHVENDRA.OS portfolio v2.6.4"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
   git push -u origin main
   ```

2. Go to **[https://vercel.com/](https://vercel.com/)** and log in with your GitHub account.
3. Click **"Add New..."** → **"Project"**.
4. Select your `portfolio` repository and click **"Import"**.
5. In the configuration window:
   - **Framework Preset**: Leave as **"Other"**.
   - **Root Directory**: `./` (Default).
   - **Build & Output Settings**: Leave empty (No build command needed!).
6. Click **"Deploy"**.
7. 🎉 **Done!** Vercel will deploy your site in ~15 seconds and assign you a free production URL (e.g. `https://raghvendra-portfolio.vercel.app`).

---

### Option B: Via Vercel CLI (Direct from Terminal)

If you have Node.js installed:
```bash
# 1. Install Vercel CLI globally (one-time)
npm install -g vercel

# 2. In your portfolio directory, run:
vercel

# Follow terminal prompts (hit Enter to accept defaults)
# When ready for production:
vercel --prod
```

---

## Part 2: Setting Up Google Cloud Firebase (Time: 2 Minutes)

Firebase provides a 100% free tier that never expires. You don't need to enter a credit card.

### Step 1: Create a Free Firebase Project
1. Open the **[Firebase Console (Google Cloud)](https://console.firebase.google.com/)**.
2. Sign in with your Google account.
3. Click **"Add Project"** (or "Create a project").
4. Enter a name (e.g., `raghvendra-portfolio`).
5. Disable Google Analytics (optional, to speed up setup) and click **"Create project"**.

---

### Step 2: Create Cloud Firestore Database
1. In the left sidebar of Firebase Console, navigate to **Build** → **Firestore Database**.
2. Click **"Create database"**.
3. Choose a database location close to your target audience (e.g. `asia-south1` (Mumbai), `us-central`, or `europe-west`).
4. Select **"Start in production mode"** (or test mode) and click **"Create"**.

---

### Step 3: Apply Security Rules
1. Inside your Firestore Database tab, click the **"Rules"** sub-tab at the top.
2. Copy the contents of the `firestore.rules` file in this repository:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       
       // Allow public submissions with validation; read restricted to admin
       match /transmissions/{transmissionId} {
         allow create: if request.resource.data.name is string 
                       && request.resource.data.name.size() > 0 
                       && request.resource.data.name.size() <= 100
                       && request.resource.data.email is string
                       && request.resource.data.email.size() > 3
                       && request.resource.data.email.size() <= 150
                       && request.resource.data.message is string
                       && request.resource.data.message.size() > 0
                       && request.resource.data.message.size() <= 3000;
         allow read, update, delete: if request.auth != null;
       }

       // Allow visitor telemetry counter
       match /telemetry/{docId} {
         allow read: if true;
         allow create, update: if true;
         allow delete: if request.auth != null;
       }

       match /{document=**} {
         allow read, write: if request.auth != null;
       }
     }
   }
   ```
3. Click **"Publish"**.

---

### Step 4: Get Your Web App Keys
1. In Firebase Console, click the ⚙️ **Gear icon** (Project Settings) next to *Project Overview* in the top-left.
2. Scroll down to **"Your apps"** and click the Web icon (`</>`).
3. App nickname: `RAGHVENDRA-WEB`.
4. Click **"Register app"**.
5. You will see a `firebaseConfig` snippet like this:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyDxxxxxxxxxxxxxxxxxxxxxxxx",
     authDomain: "raghvendra-portfolio.firebaseapp.com",
     projectId: "raghvendra-portfolio",
     storageBucket: "raghvendra-portfolio.appspot.com",
     messagingSenderId: "123456789012",
     appId: "1:123456789012:web:abcdef1234567890"
   };
   ```

---

### Step 5: Paste Your Keys into the Project
1. Open [`js/firebase-config.js`](file:///x:/portfolio/js/firebase-config.js) in your editor.
2. Replace the placeholder values with your real keys from Step 4.
3. Save the file and commit/push to GitHub (or redeploy with `vercel --prod`).
4. **Done!** The HUD badge will now display: `FIREBASE LIVE` and all contact submissions will immediately flow directly to your Firebase Console!

---

## 📬 How to View Submitted Messages

1. Go to **[Firebase Console](https://console.firebase.google.com/)**.
2. Select your project → **Firestore Database** → **Data** tab.
3. Click on the `transmissions` collection.
4. You will see each incoming message with:
   - `name`: Recruiter or sender name
   - `email`: Contact return email
   - `subject`: Intent (e.g. "Internship / Full-Time Opportunity")
   - `message`: Full message payload
   - `packetId`: Unique tracking ID
   - `createdAt`: Timestamp
   - `meta`: Browser and platform telemetry

---

## 🛡️ Security & Privacy Features

- **Read Protected**: Visitors **cannot** read or browse submissions made by other recruiters. Only you can view them in the Firebase Console.
- **Payload Validation**: Prevents malicious data injection or oversized payloads.
- **Safe Out-of-the-Box**: If keys are omitted or invalid, RAGHVENDRA.OS automatically runs in **Demo Simulation Mode** without throwing console errors.

---

## 🧪 Testing Locally Before Deployment

You can test the entire site locally using any static web server:

```powershell
# Using Python:
python -m http.server 3000

# Or using Node.js / npx:
npx serve . -l 3000
```
Then visit `http://localhost:3000`.
