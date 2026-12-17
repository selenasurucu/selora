import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';

//web config copied from firebase console
const firebaseConfig = {
  apiKey: "AIzaSyAJZcVekcsnY8BLSx6dbtEPaqEucUxs67o",
  authDomain: "selora-5c506.firebaseapp.com",
  projectId: "selora-5c506",
  storageBucket: "selora-5c506.firebasestorage.app",
  messagingSenderId: "807677308705",
  appId: "1:807677308705:web:49ef83d751b75b265b5860",
  measurementId: "G-ZJWVTLDKTW"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);