 const firebaseConfig = {
    apiKey: "AIzaSyBZ1v9poXh7cS6_2QC4T3p9juLFuSnhl6s",
    authDomain: "projectidea-4a5f7.firebaseapp.com",
    databaseURL: "https://projectidea-4a5f7-default-rtdb.firebaseio.com",
    projectId: "projectidea-4a5f7",
    storageBucket: "projectidea-4a5f7.firebasestorage.app",
    messagingSenderId: "617516108070",
    appId: "1:617516108070:web:86ca04793a61a5a12019e7"
  };
  // Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Reference for the database location
var ideaproform = firebase.database().ref("projectidea");

// Listen for form submission
document.getElementById("form").addEventListener("submit", submitform);

function submitform(e) {
  e.preventDefault();

  var name = getElementval("name");
  var email = getElementval("email");
  var message = getElementval("message");

  save(name, email,message);

  //reset the form
  document.getElementById("form").reset();
}

const save = (name,email,message) => {
  var ipfb = ideaproform.push();
  ipfb.set({
    name: name,
    email:email,
    message:message
  });
};

const getElementval = (id) => {
  return document.getElementById(id).value;
};

