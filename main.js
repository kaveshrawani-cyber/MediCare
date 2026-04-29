import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAx2PTDurfZ1-x1fusJfVmbo7QbxRTWOTQ",
  authDomain: "medicare-59038.firebaseapp.com",
  projectId: "medicare-59038",
  storageBucket: "medicare-59038.firebasestorage.app",
  messagingSenderId: "945183238489",
  appId: "1:945183238489:web:9a2e9d3ec95f4cac7f4448",
  measurementId: "G-FKPC53BBGF"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 🔥 MAKE DB GLOBAL so HTML can use it
window.db = db;

console.log("🔥 Firebase Ready");