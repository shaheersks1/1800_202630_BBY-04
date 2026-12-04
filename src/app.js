import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap';

import { onAuthStateChanged } from "firebase/auth";
import { auth } from "/src/firebaseConfig.js";
//--------------------------------------------------------------
// If you have custom global styles, import them as well:
//--------------------------------------------------------------
import '/styles/style.css';
import { db } from "./firebaseConfig";
import { doc, updateDoc } from 'firebase/firestore';

//--------------------------------------------------------------
// Custom global JS code (shared with all pages)can go here.
//--------------------------------------------------------------

// This is an example function. Replace it with your own logic.
function sayHello() {
  console.log("project up and running")
  // TODO: implement your logic here
}
document.addEventListener('DOMContentLoaded', sayHello);
const myfile = document.getElementById("myfile");

if (myfile) {
  myfile.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: function (results) {
          onAuthStateChanged(auth, (user) => {
            if (user) {
              updateDoc(doc(db, "users", user.uid), { file: results.data });
              console.log("Parsed Data:", results.data);
            }
          });
        },
        error: function (err) {
          console.error("Error parsing CSV:", err.message);
        }
      });
    }
  });
}



