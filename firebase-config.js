// Firebase Console → Project settings → Your apps → Web app → SDK setup and configuration
// Осы мәндер құпия емес (қауіпсіздікті firestore.rules қамтамасыз етеді).
// Бос қалса, қосымша қонақ режимінде (localStorage) жұмыс істейді.
export const firebaseConfig = {
  apiKey: "AIzaSyCvLalQubkxbrgzA1ytfTByi9AYVIeweJw",
  authDomain: "mylife-2b535.firebaseapp.com",
  projectId: "mylife-2b535",
  storageBucket: "mylife-2b535.firebasestorage.app",
  messagingSenderId: "427150826594",
  appId: "1:427150826594:web:4a321b1c01a44112cd053b"
  measurementId: "G-RV13D3LH74"
};
export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
