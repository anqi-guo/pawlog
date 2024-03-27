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

// CRUD
// Create
export async function writeToDB(
  collectionName, 
  data
  ) {
  try {
    if (collectionName!=="users") {
      const docRef = await addDoc(collection(database, "users", auth.currentUser.uid, collectionName), data);
      console.log(`writing to ${collectionName}: ${docRef.id}`)
    } else {
      const docRef = await setDoc(doc(database, "users", auth.currentUser.uid), {
        email: auth.currentUser.email,
        fullName: data.fullName,
      });
      console.log(`writing to users: ${docRef.id}`)
    }
  } catch (err) {
    console.log(err);
  }
}

export async function writeSpendRecordToDB(data) {
  writeToDB("spendRecord", data);
}

export async function writeWalkRecordToDB(data) {
  writeToDB("walkRecord", data);
}

export async function writeUserToDB(data) {
  writeToDB("users", data);
}

// Read
export async function readWalkRecordFromDB(id) {
  try {
    const parentDocRef = doc(database, 'users', auth.currentUser.uid);
    const subcollectionRef = collection(parentDocRef, 'walkRecord');
    const subDocRef = doc(subcollectionRef, id);

    const docSnap = await getDoc(subDocRef);
    if (docSnap.exists()) {
      return docSnap.data();
    } else {
      console.log("No such document");
    }
  } catch (err) {
    console.log(err);
  }
}

export async function getWalkRecordsFromLastWeek() {
  const parentDocRef = doc(database, 'users', auth.currentUser.uid);
  const subcollectionRef = collection(parentDocRef, 'walkRecord');

  // calculate the start date of the last week
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 7);

  // create a query to fetch documents where startTime is within last week
  const q = query(subcollectionRef, where("startTime", ">=", startDate));

  try {
    const snapshot = await getDocs(q);
    const walkRecords = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return walkRecords;
  } catch (error) {
    console.error("Error fetching walk records:", error);
    return [];
  }
}

export async function readAllWalkRecordsFromDB() {
  try {
    const parentDocRef = doc(database, 'users', auth.currentUser.uid);
    const subcollectionRef = collection(parentDocRef, 'walkRecord');
    const snapshot = await getDocs(subcollectionRef);
    const walkRecords = [];
    snapshot.forEach((doc) => {
      walkRecords.push({ id: doc.id, ...doc.data() });
    });
    return walkRecords;
  } catch (err) {
    console.log(err);
    throw err;
  }
}

// Update
export async function updateSpendRecordToDB(documentId, data) {
  const docRef = doc(database, "users", auth.currentUser.uid, "spendRecord", documentId);

  try {
    await updateDoc(docRef, data);
  } catch (err) {
    console.log(err);
  }
}

// Delete
export async function deleteSpendRecordToDB(id) {
  try {
    const docRef = doc(database, "users", auth.currentUser.uid, "spendRecord", id);
    await deleteDoc(docRef);
  } catch (err) {
    console.log(err);
  }
}