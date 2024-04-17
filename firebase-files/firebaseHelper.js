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
import { Alert } from "react-native";

// CRUD
// Create
export async function createUserInDB(data) {
  try {
    const docRef = await setDoc(
      doc(database, "users", auth.currentUser.uid),
      data
    );
    console.log("User added to DB: ", docRef.id);
  } catch (err) {
    console.log("createUserInDB error:", err);
  }
}

export async function createPlanInDB(data) {
  try {
    const fullData = {
      createdBy: auth.currentUser.uid,
      applicants: [],
      ...data,
    };
    const docRef = await addDoc(collection(database, "plans"), fullData);
    console.log("Plan added to DB: ", docRef.id);
  } catch (err) {
    console.log("createPlanInDB error:", err);
  }
}

export async function addRecordToUserInDB(collectionName, data) {
  try {
    const docRef = await addDoc(
      collection(database, "users", auth.currentUser.uid, collectionName),
      data
    );
    console.log("Record added to DB: ", docRef.id);
  } catch (err) {
    console.log("addRecordToUserInDB error:", err);
  }
}

export async function writeToDB(collectionName, data) {
  try {
    if (collectionName === "users") {
      const docRef = await setDoc(
        doc(database, "users", auth.currentUser.uid),
        data
      );
      console.log("User added to DB: ", auth.currentUser.uid);
    } else if (collectionName === "plans") {
      const newData = {
        createdBy: auth.currentUser.uid,
        ...data,
      };
      const docRef = await addDoc(collection(database, "plans"), newData);
      console.log("Plan added to DB: ", docRef.id);
    } else {
      const docRef = await addDoc(
        collection(database, "users", auth.currentUser.uid, collectionName),
        data
      );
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

export async function getPushTokenFromDB(userId) {
  const docRef = doc(database, "users", userId);
  try {
    const docSnap = await getDoc(docRef);
    return docSnap.data().pushToken;
  } catch (err) {
    console.log("getPushTokenFromDB error:", err);
  }
}

export async function getPlanApplicants(planId) {
  try {
    const docRef = doc(database, "plans", planId);
    const docSnap = await getDoc(docRef);
    return docSnap.data().applicants;
  } catch (err) {
    console.log("getPlanApplicants error:", err);
  }
}

// Update
export async function updateToDB(subcollectionName, documentId, data) {
  let docRef;
  if (!subcollectionName && !documentId) {
    docRef = doc(database, "users", auth.currentUser.uid);
  } else {
    docRef = doc(
      database,
      "users",
      auth.currentUser.uid,
      subcollectionName,
      documentId
    );
  }
  try {
    await updateDoc(docRef, data);
  } catch (err) {
    console.log("updateToDB error:", err);
  }
}

export async function joinPlan(planId, applicantId, applicantName) {
  try {
    const docRef = doc(database, "plans", planId);
    const docSnap = await getDoc(docRef);
    const { applicants } = docSnap.data();
    const newApplicant = { applicantId, applicantName, status: "pending" };
    if (applicants) {
      const isApplicantExist = applicants.some(
        (applicant) => applicant.applicantId === applicantId
      );
      if (isApplicantExist) {
        Alert.alert("You have already applied to this plan");
        return;
      }
      applicants.push(newApplicant);
      await updateDoc(docRef, { applicants });
    } else {
      await updateDoc(docRef, { applicants: [newApplicant] });
    }
    console.log("Applicant added to plan");
    return true;
  } catch (err) {
    console.log("addApplicantToPlan error:", err);
  }
}

export async function updateApplicantStatus(planId, applicantId, status) {
  try {
    const docRef = doc(database, "plans", planId);
    const docSnap = await getDoc(docRef);
    const { applicants } = docSnap.data();
    const updatedApplicants = applicants.map((applicant) => {
      if (applicant.applicantId === applicantId) {
        return { ...applicant, status };
      } else {
        return applicant;
      }
    });
    await updateDoc(docRef, { applicants: updatedApplicants });
  } catch (err) {
    console.log("updateApplicantStatus error:", err);
  }
}

// Delete
export async function deleteFromDB(collectionName, documentId) {
  try {
    if (!documentId && !collectionName) {
      // delete all subcollections of the user
      const userDocRef = doc(database, "users", auth.currentUser.uid);
      await deleteAllSubcollections(userDocRef);
      // delete user document
      await deleteDoc(userDocRef);
      // delete photos of the user
      await deletePhotosOfUser();
    } else {
      const docRef = doc(
        database,
        "users",
        auth.currentUser.uid,
        collectionName,
        documentId
      );
      await deleteDoc(docRef);
    }
    console.log("Document deleted from DB");
  } catch (err) {
    console.log("deleteFromDB error:", err);
  }
}

export async function deleteAllSubcollections(parentDocRef) {
  const collections = [
    "photos",
    "alarm",
    "notifications",
    "walkRecord",
    "spendRecord",
  ];
  for (let collectionName of collections) {
    const subcollectionRef = collection(parentDocRef, collectionName);
    const subcollectionDocs = await getDocs(subcollectionRef);
    subcollectionDocs.forEach(async (doc) => {
      await deleteDoc(doc.ref);
    });
  }
}

export async function deleteUserFromDB() {
  try {
    // delete subcollections
    await deleteFromDB("photos", null);
    await deleteFromDB("alarm", null);
    await deleteFromDB("notifications", null);
    await deleteFromDB("walkRecord", null);
    await deleteFromDB("spendRecord", null);
    // delete user document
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

export async function deletePlan(planId) {
  try {
    const docRef = doc(database, "plans", planId);
    await deleteDoc(docRef);
    console.log("Plan deleted from DB");
  } catch (err) {
    console.log("deletePlan error:", err);
  }
}
