import {
initializeApp
}
from
"https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";

import {
getAuth
}
from
"https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";

const API_URL = "http://localhost:5000/api";

const response =
await fetch(`${API_URL}/firebase-config`);

if (!response.ok) {
throw new Error("Could not load Firebase config");
}

const firebaseConfig =
await response.json();

const app =
initializeApp(firebaseConfig);

export const auth =
getAuth(app);
