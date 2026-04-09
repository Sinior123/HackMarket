let isLogin = true;

function openAuth() {
  document.getElementById("authPopup").style.display = "block";
}

function closeAuth() {
  document.getElementById("authPopup").style.display = "none";
}

function switchAuth() {
  isLogin = !isLogin;

  document.getElementById("authTitle").innerText = isLogin ? "Login" : "Register";
  document.getElementById("authBtn").innerText = isLogin ? "Login" : "Register";
  document.getElementById("switchText").innerHTML = isLogin 
    ? `Don't have account? <span onclick="switchAuth()">Register</span>`
    : `Already have account? <span onclick="switchAuth()">Login</span>`;
}

function handleAuth() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (!user || !pass) {
    alert("Fill all fields");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (isLogin) {
    if (users[user] && users[user] === pass) {
      alert("Login success 🔥");
      localStorage.setItem("currentUser", user);
      closeAuth();
    } else {
      alert("Wrong login ❌");
    }
  } else {
    if (users[user]) {
      alert("User exists ❌");
    } else {
      users[user] = pass;
      localStorage.setItem("users", JSON.stringify(users));
      alert("Registered successfully ✅");
      switchAuth();
    }
  }
}
