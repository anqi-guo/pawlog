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
  deleteObject,
  listAll,
  uploadBytesResumable,
  getDownloadURL,
} from "firebase/storage";
import { database, auth } from "./firebaseSetup";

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
          fullName: auth.currentUser.displayName,
        }
      );
      console.log("User added to DB: ", auth.currentUser.uid);
    }
  } catch (err) {
    console.log("error from writeToDB: ", err);
  }
}

export async function writeProfilePhotoToDB(imageURI) {
  try {
    const profileImgPath = `profileImages/${auth.currentUser.uid}`;
    const storageRef = ref(getStorage(), profileImgPath);
    const response = await fetch(imageURI);
    const blob = await response.blob();
    await uploadBytesResumable(storageRef, blob);
    const photoURL = await getDownloadURL(storageRef);
    console.log("upload profile photo successful:", photoURL);
    return photoURL;
  } catch (err) {
    console.log("writeProfilePhotoToDB error:", err);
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
    console.log("updateToDB error:", err);
  }
}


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
    console.log("deleteFromDB error:", err);
  }
}

export async function deleteUserFromDB() {
  try {
    const docRef = doc(database, "users", auth.currentUser.uid);
    await deleteDoc(docRef);
    console.log("User deleted from DB");
    // delete photos of the user
    await deletePhotosOfUser();
  } catch (err) {
    console.log("deleteUserFromDB error:", err);
  }
}

export async function deletePhotosOfUser() {
  try {
    const folderPath = `photos/${auth.currentUser.uid}`;
    const listRef = ref(getStorage(), folderPath);

    const res = await listAll(listRef);
    res.items.forEach((itemRef) => {
      deleteObject(itemRef);
    });

    const profileImgPath = `profileImages/${auth.currentUser.uid}`;
    const profileImgRef = ref(getStorage(), profileImgPath);
    deleteObject(profileImgRef);

    console.log("Photos deleted successfully");
  } catch (err) {
    console.log("deletePhotosOfUser error:", err);
  }
}