import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAEIIx_-v-y4oxojMA8hDetQ2bWoHM8BR0",
  authDomain: "task-master-demo-77a66.firebaseapp.com",
  projectId: "task-master-demo-77a66",
  storageBucket: "task-master-demo-77a66.firebasestorage.app",
  messagingSenderId: "618339502710",
  appId: "1:618339502710:web:62c8536c5b0724d8d76d57",
  measurementId: "G-L7G0KVZLDV",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
