import {collection, addDoc, doc, deleteDoc, updateDoc} from 'firebase/firestore';
import {database} from './firebaseSetup';

//Defines write, update and delete from database
export async function writeSpendRecordToDB (data) {
  try {
    const docRef = await addDoc (collection (database, 'spendRecord'), data);
  } catch (err) {
    console.log (err);
  }
}

export async function updateSpendRecordToDB (documentId, data) {
  try {
    const documentRef = await doc(database, 'spendRecord', documentId);
    updateDoc(documentRef, data)
  } catch (err) {
    console.log (err);
  }
}

export async function deleteSpendRecordToDB (id) {
  try {
    await deleteDoc (doc (database, 'spendRecord', id));
  } catch (err) {
    console.log (err);
  }
}
