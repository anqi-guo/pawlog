import {collection, addDoc, doc, deleteDoc, updateDoc, getDoc, getDocs} from 'firebase/firestore';
import {database} from './firebaseSetup';

//Defines write, update and delete from database
export async function writeSpendRecordToDB (data) {
  try {
    const docRef = await addDoc (collection (database, 'spendRecord'), data);
  } catch (err) {
    console.log (err);
  }
}

export async function writeWalkRecordToDB (data) {
  try {
    const docRef = await addDoc (collection (database, 'walkRecord'), data);
  } catch (err) {
    console.log (err);
  }
}

//Defines read from database
export async function readWalkRecordFromDB (id) {
  try {
    const docSnap = await getDoc (doc (database, 'walkRecord', id));
    if (docSnap.exists()) {
      return docSnap.data();
    } else {
      console.log ('No such document');
    }
  } catch (err) {
    console.log (err);
  }
}

export async function readAllWalkRecordsFromDB () {
  try {
    const walkRecordCollectionRef = collection (database, 'walkRecord');
    const snapshot = await getDocs (walkRecordCollectionRef);
    const walkRecords = [];
    snapshot.forEach (doc => {
      walkRecords.push({ id: doc.id, ...doc.data() });
    });
    return walkRecords;
  } catch (err) {
    console.log (err);
    throw err;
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
