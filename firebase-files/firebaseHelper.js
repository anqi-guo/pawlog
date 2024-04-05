import {
  collection,
  setDoc,
  addDoc,
  doc,
  deleteDoc,
  updateDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import { database, auth } from "./firebaseSetup";
import { err } from "react-native-svg";

// CRUD
// Create
export async function writeToDB(collectionName, data) {
  try {
    if (collectionName !== "users") {
      const docRef = await addDoc(
        collection(database, "users", auth.currentUser.uid, collectionName),
        data
      );
      // console.log(`writing to ${collectionName}: ${docRef.id}`);
    } else {
      const docRef = await setDoc(
        doc(database, "users", auth.currentUser.uid),
        {
          email: auth.currentUser.email,
          fullName: data.fullName,
        }
      );
      // console.log(`writing to users: ${docRef.id}`);
    }
  } catch (err) {
    console.log(err);
  }
}

export async function writeSpendRecord(data) {
  writeToDB("spendRecord", data);
}

export async function writeWalkRecord(data) {
  writeToDB("walkRecord", data);
}

export async function writeUserToDB(data) {
  writeToDB("users", data);
}

// Read
export async function readFromDB(
  collectionName,
  documentId,
  queryConditions = null,
) {
  try {
    const parentDocRef = doc(database, "users", auth.currentUser.uid);
    const subcollectionRef = collection(parentDocRef, collectionName);

    let queryRef;
    let docSnap;
    if (documentId) {
      // console.log(`reading ${collectionName}: ${documentId}`);
      queryRef = doc(subcollectionRef, documentId);
      docSnap = await getDoc(queryRef);
      return docSnap.data();
    } else {
      queryRef = query(subcollectionRef, ...queryConditions);
      docSnap = await getDocs(queryRef);
      if (!docSnap.empty) {
        const records = docSnap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        return records;
      } else {
        // console.log("No such document");
        return [];
      }
    }
  } catch (err) {
    console.error("Error reading documents:", err);
    throw err;
  }
}

export async function getWalkRecord(id) {
  return await readFromDB("walkRecord", id);
}


export async function getRecordsFromLastWeek(collectionName, dateAttribute) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 7);
  return await readFromDB(collectionName, null, [
    where(dateAttribute, ">=", startDate),
  ]);
}

export async function getWalkRecordsFromLastWeek() {
  return await getRecordsFromLastWeek("walkRecord", "startTime");
}

export async function getSpendRecordsFromLastWeek() {
  return await getRecordsFromLastWeek("spendRecord", "date");
}

// Update
export async function updateRecordToDB(collectionName, documentId, data) {
  const docRef = doc(
    database,
    "users",
    auth.currentUser.uid,
    collectionName,
    documentId
  );

  try {
    await updateDoc(docRef, data);
  } catch (err) {
    console.log(err);
  }
}

export async function updateSpendRecordToDB(documentId, data) {
  updateRecordToDB("spendRecord", documentId, data);
}

export async function updateWalkRecordToDB(documentId, data) {
  updateRecordToDB("walkRecord", documentId, data);
} 

// Delete
export async function deleteRecordFromDB(collectionName, id) {
  try {
    const docRef = doc(
      database,
      "users",
      auth.currentUser.uid,
      collectionName,
      id
    );
    await deleteDoc(docRef);
  } catch (err) {
    console.log(err);
  }
}

export async function deleteSpendRecordFromDB(id) {
  deleteRecordFromDB("spendRecord", id);
}

export async function deleteWalkRecordFromDB(id) {
  deleteRecordFromDB("walkRecord", id);
}