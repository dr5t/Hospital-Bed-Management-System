import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

                                            
                                                     
const firebaseConfig = {
  apiKey: "removed_for_privacy",
  authDomain: "removed_for_privacy",
  projectId: "removed_for_privacy",
  storageBucket: "removed_for_privacy",
  messagingSenderId: "removed_for_privacy",
  appId: "removed_for_privacy",
  measurementId: "removed_for_privacy"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
