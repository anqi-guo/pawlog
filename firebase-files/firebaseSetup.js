// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore } from "firebase/firestore";
import {
  apiKey,
  authDomain,
  projectId,
  storageBucket,
  messagingSenderId,
  appId,
} from "@env";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: apiKey,
  authDomain: authDomain,
  projectId: projectId,
  storageBucket: storageBucket,
  messagingSenderId: messagingSenderId,
  appId: appId,
/*   apiKey: "AIzaSyAt4Sj7iEtG7Rsfz4TWVMJBgJrS_8ULS_8",
  authDomain: "assignment2-81c66.firebaseapp.com",
  projectId: "assignment2-81c66",
  storageBucket: "assignment2-81c66.appspot.com",
  messagingSenderId: "111217691973",
  appId: "1:111217691973:web:af69f89825a968014c822c" */
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const database = getFirestore(app);
