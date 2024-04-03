import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { database, auth } from "./firebaseSetup";
import { collection, addDoc, getDocs } from "firebase/firestore";

// Function to upload image to Firebase Storage and save metadata in Firestore
export async function savePhoto(imageUri, location) {
  try {
    // Upload to Storage
    const response = await fetch(imageUri);
    const blob = await response.blob();
    const storage = getStorage();
    const fileName = `photos/${
      auth.currentUser.uid
    }/${new Date().toISOString()}.jpg`;
    const storageRef = ref(storage, fileName);
    await uploadBytes(storageRef, blob);
    const photoURL = await getDownloadURL(storageRef);

    // Save metadata in Firestore
    await addDoc(
      collection(database, "users", auth.currentUser.uid, "photos"),
      {
        imageUrl: photoURL,
        location: location,
        timestamp: new Date(),
      }
    );

    console.log("Photo saved successfully");
  } catch (error) {
    console.error("Error saving photo: ", error);
    throw error; // Rethrow the error so it can be caught by the caller
  }
}

// Function to fetch all user's photos from Firestore
export async function getPhotos() {
  const photos = [];
  const querySnapshot = await getDocs(
    collection(database, "users", auth.currentUser.uid, "photos")
  );
  querySnapshot.forEach((doc) => {
    photos.push({ id: doc.id, ...doc.data() });
  });
  return photos;
}

// Function to delete a photo from Firestore and Storage
export async function deletePhoto(photoId) {
  try {
    // Delete from Firestore
    await deleteDoc(
      doc(database, "users", auth.currentUser.uid, "photos", photoId)
    );

    // Delete from Storage
    const storage = getStorage();
    await deleteObject(
      ref(storage, `photos/${auth.currentUser.uid}/${photoId}`)
    );

    console.log("Photo deleted successfully");
  } catch (error) {
    console.error("Error deleting photo: ", error);
    throw error; // Rethrow the error so it can be caught by the caller
  }
}

export const markPhotoOnMap = async (photo) => {
  await addDoc(collection(database, "markedPhotos"), {
    imageUrl: photo.imageUrl,
    location: photo.location,
    timestamp: new Date(),
  });
};

export const getMarkedPhotos = async () => {
  const querySnapshot = await getDocs(collection(database, "markedPhotos"));
  const photos = [];
  querySnapshot.forEach((doc) => {
    const data = doc.data();
    photos.push({
      id: doc.id,
      ...data,
      location: data.location, // Make sure this matches your data structure
    });
  });
  return photos;
};
