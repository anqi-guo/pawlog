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
import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
  uploadBytesResumable,
} from "firebase/storage";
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
    } else {
      const docRef = await setDoc(
        doc(database, "users", auth.currentUser.uid),
        {
          email: auth.currentUser.email,
          fullName: data.fullName,
        }
      );
    }
  } catch (err) {
    console.log(err);
  }
}

// Read
export async function readFromDB(
  collectionName,
  documentId,
  queryConditions = null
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

export async function getRecordsFromLastWeek(collectionName, dateAttribute) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 7);
  return await readFromDB(collectionName, null, [
    where(dateAttribute, ">=", startDate),
  ]);
}


export async function getWalksForToday() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  //console.log("today:", today);
  const ref = collection(database, "users", auth.currentUser.uid, "walks");
  const q = query(ref, where("date", ">=", today));
  const walksSnapshot = await getDocs(q);
  return walksSnapshot.size;
}

// export async function getProfileImage() {
//   try {
//     const docRef = doc(database, "users", auth.currentUser.uid);
//     const docSnap = await getDoc(docRef);
//     return docSnap.data().image;
//   } catch (err) {
//     console.log(err);
//   }
// }

// Update
export async function updateToDB(collectionName, documentId, data) {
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

// export async function updateUserToDB(data) {
//   try {
//     if (data.image) {
//       const response = await fetch(data.image);
//       const blob = await response.blob();

//       const storage = getStorage();
//       const storageRef = ref(storage, `profileImages/${auth.currentUser.uid}`);
      
//       await uploadBytesResumable(storageRef, blob);
//       data.image = await getDownloadURL(storageRef);
//     } else {
//       deleteObject(ref(getStorage(), `profileImages/${auth.currentUser.uid}`));
//     }
//     const docRef = doc(database, "users", auth.currentUser.uid);
//     await updateDoc(docRef, data);
//   } catch (err) {
//     console.log(err);
//   }
// }

// Delete
export async function deleteFromDB(collectionName, documentId) {
  try {
    const docRef = doc(
      database,
      "users",
      auth.currentUser.uid,
      collectionName,
      documentId
    );
    await deleteDoc(docRef);
  } catch (err) {
    console.log(err);
  }
}

export async function deleteUserFromDB() {
  try {
    const docRef = doc(database, "users", auth.currentUser.uid);
    await deleteDoc(docRef);
    console.log("User deleted from DB");
  } catch (err) {
    console.log(err);
  }
}