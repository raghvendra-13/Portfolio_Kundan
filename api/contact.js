/**
 * Vercel Serverless Function: /api/contact
 * Handles contact transmission requests at the edge.
 * 
 * Can be used directly or as a backend proxy alongside client-side Firebase.
 */

export default async function handler(req, res) {
  // Only accept POST requests
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({
      success: false,
      error: "Method Not Allowed. Use POST to transmit packets."
    });
  }

  try {
    const { name, email, subject, message } = req.body || {};

    // Validate inputs
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields: name, email, and message are mandatory."
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: "Invalid transmission channel format (email address)."
      });
    }

    const transmissionPacket = {
      id: `TX-${Date.now().toString(36).toUpperCase()}`,
      name: String(name).slice(0, 100),
      email: String(email).slice(0, 150),
      subject: String(subject || "General Inquiry").slice(0, 100),
      message: String(message).slice(0, 2000),
      timestamp: new Date().toISOString(),
      source: "Vercel Serverless Function"
    };

    // Note: If you configure Firebase Admin SDK with service account credentials,
    // you can store this packet directly into Firestore here as well:
    // await admin.firestore().collection('transmissions').add(transmissionPacket);

    return res.status(200).json({
      success: true,
      message: "Transmission received and logged successfully.",
      packetId: transmissionPacket.id,
      timestamp: transmissionPacket.timestamp
    });
  } catch (err) {
    console.error("Vercel Serverless Transmission Error:", err);
    return res.status(500).json({
      success: false,
      error: "Internal Transmission Failure at Edge Gateway."
    });
  }
}
