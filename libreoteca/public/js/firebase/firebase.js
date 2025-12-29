

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCE6ET_YTiBxCgUqFRuSDyvcKvCG7_AqbI",
  authDomain: "libreoteca-ba7de.firebaseapp.com",
  databaseURL: "https://libreoteca-ba7de-default-rtdb.firebaseio.com",
  projectId: "libreoteca-ba7de",
  storageBucket: "libreoteca-ba7de.firebasestorage.app",
  messagingSenderId: "352261072870",
  appId: "1:352261072870:web:bf181a36da083a3ac45827"
};


const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);
export { app };
