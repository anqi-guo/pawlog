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

//Defines write, update and delete from database
export async function writeSpendRecordToDB(data) {
  try {
    const docRef = await addDoc(collection(database, "users",auth.currentUser.uid,"spendRecord"), data);
  } catch (err) {
    console.log(err);
  }
}

export async function writeWalkRecordToDB(data) {
  try {
    const docRef = await addDoc(collection(database, "users",auth.currentUser.uid, "walkRecord"), data);
    console.log("writing to db", docRef.id);
  } catch (err) {
    console.log(err);
  }
}

//Defines read from database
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

export async function updateSpendRecordToDB(documentId, data) {
  try {
    const documentRef = await doc(database, "spendRecord", documentId);
    updateDoc(documentRef, data);
  } catch (err) {
    console.log(err);
  }
}

export async function deleteSpendRecordToDB(id) {
  try {
    await deleteDoc(doc(database, "spendRecord", id));
  } catch (err) {
    console.log(err);
  }
}

export async function writeUserToDB(userName) {
  try {
    await setDoc(doc(database, "users", auth.currentUser.uid), {
      email: auth.currentUser.email,
      fullName: userName,
    });
  } catch (err) {
    console.log(err);
  }
}