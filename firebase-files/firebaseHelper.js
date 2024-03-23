import {collection, addDoc, doc, deleteDoc, updateDoc} from 'firebase/firestore';
import {database} from './firebaseSetup';

//Defines write, update and delete from database
export async function writeToDB (data) {
  try {
    const docRef = await addDoc (collection (database, 'activities'), data);
  } catch (err) {
    console.log (err);
  }
}

export async function updateToDB (documentId, data) {
  try {
    const documentRef = await doc(database, 'activities', documentId);
    updateDoc(documentRef, data)
  } catch (err) {
    console.log (err);
  }
}

export async function deleteFromDB (id) {
  try {
    await deleteDoc (doc (database, 'activities', id));
  } catch (err) {
    console.log (err);
  }
}
