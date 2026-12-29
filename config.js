// config.js (dans sekhamet-enveloppe/)

/* =========================================================
   CONFIGURATION DE L'APPLICATION
   ========================================================= */

const urlParams = new URLSearchParams(window.location.search);
const appFromUrl = urlParams.get("app");

/* =========================================================
   CONFIGURATION DES PROGRAMMES À AFFICHER
   ========================================================= */

// CHANGER CETTE VARIABLE pour choisir les pages gérées par l'app :
// variables possibles : ["origine", "enveloppe", "emergence"]
// puis quand les paramètres seront entrés "fondement" (pour la mini-app bonus sur la préparation de notre environnement pour bien vivre le programme principal) et éventuellement "envol"
window.ALLOWED_APP_IDS = ["reset"];
// Les notifications suivent exactement les mêmes pages
window.NOTIFICATION_APP_IDS = window.ALLOWED_APP_IDS;

// CHANGER CETTE VARIABLE pour choisir la PAGE PAR DÉFAUT vers laquelle on est redirigé en cas de soucis :
window.DEFAULT_APP_ID = "reset";
window.TECH_SUPPORT_EMAIL = "contact@sekhamet.com";

// Ordre de progression par défault
window.PROGRAM_FLOW = ["reset"];

// OneSignal : laisser sur false tant que tu veux seulement les notifs natives
window.ENABLE_ONESIGNAL = false;

// Programme actif
window.APP_ID = window.ALLOWED_APP_IDS.includes(appFromUrl)
  ? appFromUrl
  : window.DEFAULT_APP_ID;


/* =========================================================
   CONFIGURATION DES PROGRAMMES
   ========================================================= */

window.APP_CONFIGS = {
  
reset: {
    ID: "reset",
    NAME: "RESET",
    STORAGE_PREFIX: "reset_",
    CACHE_NAME: "reset-pwa-v1",
    ICON_192: "./core/assets/icons/RESET-192.png",
    ICON_512: "./core/assets/icons/RESET-512.png",
    NOTIF_TITLE: "RESET — Défi du jour",
    INSTALL_TITLE: "Installer RESET ?",
    INSTALL_LABEL: "📱 Installer RESET sur l'écran d'accueil",
    MAIN_TITLE: "Reviens à toi, un pas à la fois.",
    BROWSER_TITLE: "RESET - Défi Quotidien",
    TOTAL_DAYS: 25,
    SUPPORT_URL: "https://calendly.com/sekhamet/30min?back=1&month=2026-03"
  },
 
};


/* =========================================================
   CONFIG ACTIVE
   ========================================================= */

window.APP_CONFIG = window.APP_CONFIGS[window.APP_ID] || window.APP_CONFIGS.enveloppe;
