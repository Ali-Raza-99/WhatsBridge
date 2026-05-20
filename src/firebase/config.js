import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyD8C668x_8P_b1xu_fzNKXv2dedMf2uwto",
  authDomain: "whatsbridge-82616.firebaseapp.com",
  projectId: "whatsbridge-82616",
  storageBucket: "whatsbridge-82616.firebasestorage.app",
  messagingSenderId: "184953692746",
  appId: "1:184953692746:web:b102fdd397f312c806fcb3",
  measurementId: "G-DC89Q5BJC2"
};

let app, auth, db, storage;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
  console.log('Firebase initialized successfully');
} catch (error) {
  console.error('Firebase initialization error:', error.message);
}

export { auth, db, storage };
export default app;
