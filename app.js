import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyACDbn2sH_rIcfuX6KGmMseBuodpXnhi0s",
  authDomain: "authentiction-form.firebaseapp.com",
  projectId: "authentiction-form",
  storageBucket: "authentiction-form.firebasestorage.app",
  messagingSenderId: "922699621753",
  appId: "1:922699621753:web:26c3a98cfadfdcf7c37ba8",
  measurementId: "G-7V7YSWDHE5",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

//SignUp with Email/Password

document.getElementById("signUp-btn")?.addEventListener("click", () => {
  const Email = document.getElementById("email").value;
  const Password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, Email, Password)
    .then(() => {
      alert("SignUp Successful✔🎉");
      window.location.href = "welcome.html";
    })
    .catch((error) => {
      alert(error.message);
    });
});

//  SignIn with email and password

document.getElementById("signIn-btn")?.addEventListener("click", () => {
  const Email = document.getElementById("login-email").value;
  const Password = document.getElementById("login-password").value;
  signInWithEmailAndPassword(auth, Email, Password)
    .then(() => {
      alert("Login successful!");
      window.location.href = "welcome.html";
    })
    .catch((error) => {
      console.error("Error code:", error.code);
      console.error("Error message:", error.message);
      alert(error.message);
    });
});

// Continue with google

document.getElementById("google-btn")?.addEventListener("click", () => {
  signInWithPopup(auth, provider)
    .then(() => {
      alert("Login Successful");
      window.location.href = "welcome.html";
    })
    .catch((error) => {
      alert("Error: " + error.message);
    });
});

//Show user email on welcome page
onAuthStateChanged(auth, (user) => {
  if (user && window.location.pathname.includes("welcome.html")) {
    document.getElementById("user-email").textContent = user.email;
  } else if (!user && window.location.pathname.includes("welcome.html")) {
    window.location.href = "index.html";
  }
});

//Logout

document.getElementById("logout-btn")?.addEventListener("click", () => {
  signOut(auth)
    .then(() => {
      alert("Logout successful✔");
      window.location.href = "index.html";
    })
    .catch((error) => {
      alert(error.message);
    });
});

//reset password link

document
  .getElementById("reset-password-link")
  ?.addEventListener("click", (e) => {
    e.preventDefault();
    const email = prompt("Enter your registered email address:");
    if (email) {
      sendPasswordResetEmail(auth, email)
        .then(() => {
          alert("✅ Password reset link sent! Check your inbox.");
        })

        .catch((error) => {
          alert("❌ " + error.message);
        });
    } else {
      alert("Please enter a valid email address.");
    }
  });
