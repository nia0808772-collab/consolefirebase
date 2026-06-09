 //1.Impor module yang diperlukan dari firbase dan firestore
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js"
import {
    getFirestore,
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js"

//2.konfigurasi firebase dengan informasi proyek anda
const firebaseConfig = {
  apiKey: "AIzaSyDuCqxKC9FhVr5n8Fjx__Yt5sVA4ANsS0w",
  authDomain: "uasgenap2026.firebaseapp.com",
  projectId: "uasgenap2026",
  storageBucket: "uasgenap2026.firebasestorage.app",
  messagingSenderId: "730755756639",
  appId: "1:730755756639:web:cab6fe110779a18db1e1ea"
};

//3. Inisialisasi aplikasi firebaee dan firestore
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
const siswaCollection = collection(db, "nilaisiswa")

//fungsi untuk mengambil data siswa dari firestore
//data ditampilkan di console
async function getSemuaSiswa() {
 const querySnapshot = await getDocs(siswaCollection)
 querySnapshot.forEach ((doc) => {
   //tampilkan data siswa di console
   console.log(`ID: ${doc.id} =>`, doc.data())
 }) 
}

//penggul fungsi untuk mengambil data siswa
getSemuaSiswa()
