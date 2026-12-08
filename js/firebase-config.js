// Configuration publique du SDK Web Firebase. Ne jamais ajouter de secret serveur ici.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app-check.js";
export const firebaseConfig = {
  apiKey: "AIzaSyDIPvJm7ShFRBOjk1jMTP2lulWfBwyZ5AY",
  authDomain: "maison-mansoa-8851c.firebaseapp.com",
  projectId: "maison-mansoa-8851c",
  storageBucket: "maison-mansoa-8851c.firebasestorage.app",
  messagingSenderId: "915303248027",
  appId: "1:915303248027:web:75207a1f67a4eb81d2963e"
};
export const app = initializeApp(firebaseConfig);

// App Check : clé de site publique, protection obligatoire à activer après les tests.
export const appCheck = initializeAppCheck(app, {
  provider: new ReCaptchaEnterpriseProvider("6LewUEluAAAAAF98FrUgh5UO1n1bMe2m6Uz5PuT1"),
  isTokenAutoRefreshEnabled: true
});
