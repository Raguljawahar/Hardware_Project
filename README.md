Firebase credentials:
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC-vgdXzOTqpfFADeA9Kvj5Xrt_rwdmdu8",
  authDomain: "rescuers-monitoring.firebaseapp.com",
  databaseURL: "https://rescuers-monitoring-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "rescuers-monitoring",
  storageBucket: "rescuers-monitoring.firebasestorage.app",
  messagingSenderId: "253248907698",
  appId: "1:253248907698:web:9b4ddbc28151f1adb55cab"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
