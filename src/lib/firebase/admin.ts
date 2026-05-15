import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  meta: { ip: string; userAgent: string | null };
};

function getPrivateKey(): string | undefined {
  const raw = process.env.FIREBASE_PRIVATE_KEY;
  if (!raw) return undefined;
  return raw.replace(/^"|"$/g, "").replace(/\\n/g, "\n");
}

function getAdminApp(): App | null {
  if (getApps().length > 0) return getApps()[0]!;
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = getPrivateKey();
  if (!projectId || !clientEmail || !privateKey) return null;
  return initializeApp({
    credential: cert({ projectId, clientEmail, privateKey }),
  });
}

export async function saveContactSubmission(
  payload: ContactPayload
): Promise<{ ok: true; stored: true } | { ok: true; stored: false }> {
  const app = getAdminApp();
  if (!app) return { ok: true, stored: false };

  const db = getFirestore(app);
  await db.collection("contact_submissions").add({
    name: payload.name,
    email: payload.email,
    subject: payload.subject || null,
    message: payload.message,
    meta: payload.meta,
    source: "portfolio-web",
    createdAt: FieldValue.serverTimestamp(),
  });

  return { ok: true, stored: true };
}
