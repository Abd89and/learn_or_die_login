// Firebase config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  // باقي الإعدادات حسب مشروعك
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// حفظ الدخول
if (localStorage.getItem("loggedIn") === "true") {
  document.querySelector(".container").style.display = "none";
  document.getElementById("welcome-screen").classList.remove("hidden");
}

// تسجيل الدخول بفيسبوك
document.getElementById("fb-login").onclick = () => {
  const provider = new firebase.auth.FacebookAuthProvider();
  auth.signInWithPopup(provider).then(() => {
    localStorage.setItem("loggedIn", "true");
    showWelcome();
  });
};

// تسجيل الدخول بجوجل
document.getElementById("google-login").onclick = () => {
  const provider = new firebase.auth.GoogleAuthProvider();
  auth.signInWithPopup(provider).then(() => {
    localStorage.setItem("loggedIn", "true");
    showWelcome();
  });
};

// تسجيل يدوي
document.getElementById("manual-login").onclick = () => {
  const id = document.getElementById("manual-id").value;
  const pass = document.getElementById("manual-pass").value;
  if (id && pass) {
    localStorage.setItem("loggedIn", "true");
    showWelcome();
  }
};

// إنشاء حساب ضيف
document.getElementById("guest-signup").onclick = () => {
  document.getElementById("guest-form").style.display = "block";
};

document.getElementById("guest-submit").onclick = () => {
  const user = document.getElementById("guest-username").value;
  const pass = document.getElementById("guest-password").value;
  if (user && pass) {
    localStorage.setItem("loggedIn", "true");
    showWelcome();
  }
};

function showWelcome() {
  document.querySelector(".container").style.display = "none";
  document.getElementById("welcome-screen").classList.remove("hidden");
}