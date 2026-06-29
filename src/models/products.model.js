import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../config/firebase.js";

const COLLECTION = "products";

// Lee todos los documentos de la colección "products".
export async function findAll() {
  const colRef = collection(db, COLLECTION);
  const snapshot = await getDocs(colRef);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

// Lee un documento por su id. Devuelve null si no existe.
export async function findById(id) {
  const docRef = doc(db, COLLECTION, id);
  const snapshot = await getDoc(docRef);
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() };
}

// Crea un documento nuevo (Firestore genera el id). Devuelve el id creado.
export async function create(data) {
  const colRef = collection(db, COLLECTION);
  const docRef = await addDoc(colRef, data);
  return docRef.id;
}

// Elimina un documento por su id.
export async function remove(id) {
  const docRef = doc(db, COLLECTION, id);
  await deleteDoc(docRef);
}
