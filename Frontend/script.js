import {
auth
}
from "./firebase.js";

import {
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut,
onAuthStateChanged
}
from
"https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";

const API_URL = "http://localhost:5000/api";

async function signup(){

try {
const name =
document.getElementById(
"name"
)?.value;

const email =
document.getElementById(
"email"
).value;

const password =
document.getElementById(
"password"
).value;

const userCredential =
await createUserWithEmailAndPassword(
auth,
email,
password
);

const token =
await userCredential.user.getIdToken();

const response =
await fetch(
`${API_URL}/users`,
{
method: "POST",
headers: {
"Content-Type": "application/json",
Authorization: `Bearer ${token}`
},
body: JSON.stringify({
name,
email
})
}
);

if (!response.ok) {
const data = await response.json().catch(() => ({}));
throw new Error(data.message || "Could not save user");
}

alert(
"Account Created"
);

window.location.href = "dashboard.html";
}
catch (err) {
alert(err.message);
}

}

async function login(){

try {
const email =
document.getElementById(
"email"
).value;

const password =
document.getElementById(
"password"
).value;

await signInWithEmailAndPassword(
auth,
email,
password
);

window.location.href = "dashboard.html";
}
catch (err) {
alert(err.message);
}

}

async function logout(){

await signOut(auth);
window.location.href = "login.html";

}

async function loadDashboard(user){

const title =
document.getElementById(
"welcome"
);

if (!title) {
return;
}

if (!user) {
window.location.href = "login.html";
return;
}

try {
const token =
await user.getIdToken();

const response =
await fetch(
`${API_URL}/users/me`,
{
headers: {
Authorization: `Bearer ${token}`
}
}
);

if (!response.ok) {
throw new Error("Could not load user");
}

const data =
await response.json();

title.textContent =
`Welcome ${data.user.name || data.user.email}`;
}
catch (err) {
title.textContent = "Welcome";
}

}

onAuthStateChanged(auth, loadDashboard);

window.signup = signup;
window.login = login;
window.logout = logout;
