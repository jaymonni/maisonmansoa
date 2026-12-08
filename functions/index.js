"use strict";
// Maison Mansoa — préparation serveur Stripe (aucune vente ouverte).
// Déploiement volontairement bloqué tant que le catalogue, les destinations,
// les stocks et le webhook ne sont pas reliés et testés.
const { onRequest } = require("firebase-functions/v2/https");

exports.createCheckoutSession = onRequest(
  { region: "europe-west1", cors: false, invoker: "private" },
  (_req, res) => {
    res.set("Cache-Control", "no-store");
    res.status(503).json({
      error: "CHECKOUT_NOT_READY",
      message: "Les commandes Maison Mansoa ne sont pas encore ouvertes."
    });
  }
);

// Ne jamais déclarer une commande payée sur la seule base d'une redirection
// navigateur : un webhook Stripe vérifié devra confirmer le paiement.

 // Notifications transactionnelles — aucun contenu client transmis.
const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { defineSecret } = require("firebase-functions/params");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const { createHash } = require("node:crypto");
initializeApp();
const brevoKey = defineSecret("BREVO_API_KEY");
exports.notifyVisitorMessage = onDocumentCreated({
  document: "conversations/{id}/messages/{messageId}",
  region: "europe-west9", secrets: [brevoKey], retry: false,
  maxInstances: 2, timeoutSeconds: 30
}, async event => {
  const message = event.data?.data();
  if (message?.sender !== "visitor") return;
  const db = getFirestore();
  const now = Date.now();
  const day = new Date(now).toISOString().slice(0, 10);
  const state = db.collection("_notificationLimits");
  const daily = state.doc("daily-" + day);
  const conversation = state.doc("conversation-" + createHash("sha256").update(event.params.id).digest("hex"));
  const marker = state.doc("message-" + createHash("sha256").update(event.data.ref.path).digest("hex"));
  const allowed = await db.runTransaction(async tx => {
    const [d, c, m] = await Promise.all([tx.get(daily), tx.get(conversation), tx.get(marker)]);
    if (m.exists || (d.data()?.count || 0) >= 50 || now - (c.data()?.last || 0) < 60000) return false;
    tx.set(daily, {count: FieldValue.increment(1)}, {merge: true});
    tx.set(conversation, {last: now});
    tx.create(marker, {reservedAt: FieldValue.serverTimestamp()});
    return true;
  });
  if (!allowed) return;
  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {"api-key": brevoKey.value(), "content-type": "application/json", accept: "application/json"},
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        sender: {name: "Maison Mansoa", email: "boutique.mansoa@hotmail.com"},
        to: [{email: "boutique.mansoa@hotmail.com"}],
        subject: "Maison Mansoa – Nouveau message client",
        htmlContent: '<p>Bonjour,</p><p>Vous avez reçu un nouveau message sur la messagerie de votre boutique Maison Mansoa.</p><p>Connectez-vous à votre espace d’administration pour le consulter et y répondre.</p><p><a href="https://jaymonni.github.io/maisonmansoa/administration.html">Accéder à ma messagerie</a></p>'
      })
    });
    if (!response.ok) console.error("Notification Brevo refusée", response.status);
    else console.info("Notification Brevo acceptée");
  } catch {
    console.error("Notification Brevo indisponible");
  }
});
