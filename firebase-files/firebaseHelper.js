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
      console.log(`writing to ${collectionName}: ${docRef.id}`);
    } else {
      const docRef = await setDoc(
        doc(database, "users", auth.currentUser.uid),
        {
          email: auth.currentUser.email,
          fullName: data.fullName,
        }
      );
      console.log(`writing to users: ${docRef.id}`);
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
  fetchAll = false
) {
  try {
    const parentDocRef = doc(database, "users", auth.currentUser.uid);
    const subcollectionRef = collection(parentDocRef, collectionName);

    let queryRef;
    let docSnap;
    if (documentId) {
      console.log(`reading ${collectionName}: ${documentId}`);
      queryRef = doc(subcollectionRef, documentId);
      docSnap = await getDoc(queryRef);
      return docSnap.data();
    } else {
      if (fetchAll) {
        console.log(`reading all ${collectionName}`);
        queryRef = subcollectionRef;
      } else if (queryConditions) {
        console.log(`reading ${collectionName} with conditions`);
        queryRef = query(subcollectionRef, ...queryConditions);
      } else {
        throw new Error("Invaid parameters");
      }
      docSnap = await getDocs(queryRef);
      if (!docSnap.empty) {
        const records = docSnap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        return records;
      } else {
        console.log("No such document");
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

export async function getWalkRecordsFromLastWeek() {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 7);
  return await readFromDB("walkRecord", null, [
    where("startTime", ">=", startDate),
  ]);
}

export async function getSpendRecordsFromLastWeek() {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 7);
  return await readFromDB("spendRecord", null, [
    where("date", ">=", startDate),
  ]);
}

export async function getAllWalkRecords() {
  return await readFromDB("walkRecord", null, null, true);
}

export async function getAllSpendRecords() {
  return await readFromDB("spendRecord", null, null, true);
}

// Update
export async function updateSpendRecordToDB(documentId, data) {
  const docRef = doc(
    database,
    "users",
    auth.currentUser.uid,
    "spendRecord",
    documentId
  );

  try {
    await updateDoc(docRef, data);
  } catch (err) {
    console.log(err);
  }
}

// Delete
export async function deleteSpendRecordToDB(id) {
  try {
    const docRef = doc(
      database,
      "users",
      auth.currentUser.uid,
      "spendRecord",
      id
    );
    await deleteDoc(docRef);
  } catch (err) {
    console.log(err);
  }
}
