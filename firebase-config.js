// Firebase Console → Project settings → Your apps → Web app → SDK setup and configuration
// Осы мәндер құпия емес (қауіпсіздікті firestore.rules қамтамасыз етеді).
// Бос қалса, қосымша қонақ режимінде (localStorage) жұмыс істейді.
export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
