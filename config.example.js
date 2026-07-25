/* Copy this file to config.js and fill in your Firebase project's values.
   config.js is gitignored so it is never committed.

   Get these from: Firebase Console -> Project settings -> Your apps -> Web app.

   IMPORTANT: a Firebase web config is not a secret. Google publishes it in
   their own docs and every visitor's browser can read it at runtime. Keeping it
   out of git stops a real key landing in this PUBLIC repo, but it is not what
   secures your data. Read SECURITY.md before going live. */
window.GOLF_CONFIG = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT.firebaseapp.com",
  databaseURL:       "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
  projectId:         "YOUR_PROJECT",
  storageBucket:     "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId:             "YOUR_APP_ID"
};
