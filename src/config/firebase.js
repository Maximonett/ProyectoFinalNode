import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import "dotenv/config";

// Las credenciales se cargan desde el archivo .env (nunca se suben al repo).
const firebaseConfig = {
  apiKey: process.env.apiKey,
  authDomain: process.env.authDomain,
  projectId: process.env.projectId,
  storageBucket: process.env.storageBucket,
  messagingSenderId: process.env.messagingSenderId,
  appId: process.env.appId,
};

// Inicializa la app de Firebase y la conexión a Firestore.
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
