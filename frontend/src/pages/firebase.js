import { initializeApp } from "firebase/app";
import { getAuth, GithubAuthProvider, signInWithPopup } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDRpHB4Xm3X3-6kpFzwkbox4CHv3qVdGHc",
  authDomain: "manager-dashbaord.firebaseapp.com",
  projectId: "manager-dashbaord",
  storageBucket: "manager-dashbaord.firebasestorage.app",
  messagingSenderId: "780147397608",
  appId: "1:780147397608:web:112b77c6c978a611874a5d",
  measurementId: "G-G5ST7JLPBS"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GithubAuthProvider();
provider.addScope("user:email");
// ✅ Request more GitHub data & repo access
provider.addScope("read:user");
provider.addScope("user:email");
provider.addScope("repo");

// ✅ Custom login wrapper that saves token
async function loginWithGithub() {
  const result = await signInWithPopup(auth, provider);

  // The signed-in user info
  const user = result.user;

  // ✅ GitHub access token
  const credential = GithubAuthProvider.credentialFromResult(result);
  const token = credential.accessToken;

  // Store user + token in localStorage
  localStorage.setItem("user", JSON.stringify({
    displayName: user.displayName,
    email: user.email,
    photoURL: user.photoURL,
    uid: user.uid,
    accessToken: token,
  }));

  return { user, token };
}
export { auth, provider, signInWithPopup, loginWithGithub };
