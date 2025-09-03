//alert("Hello World");

const endPoint = "https://dummyjson.com/auth/login";
// add a function to the buton



const submitForm = (e, email, password) => {
  const data = {
    email: email,
    password: password,
  };
  e.preventDefault();
  console.log(data);
  
  const payLoad =  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data), 
    credentials: "include"
  }

  fetch(endPoint, payLoad)
    .then((response) => {
    //   debugger;
      response.json();
      console.log("Success:", response);
    })
    //  .then((data) => {
    //    console.log("Success:", data);
    //  })
    .catch((error) => {
      console.error("Error logging in:", error);
    });
  
}

const holdForm = (e) => {
  e.preventDefault();
  alert("Just Here");
  const password = document.getElementById("login-password").value;
  const email = document.getElementById("login-email").value;

  if (password.length < 8) {
    alert("Password must be at least 8 characters long");
  } else if (password.length > 20) {
    alert("Password must not exceed 20 characters");
  } else {
    submitForm(e, email, password);
  }
};


const loginForm = document.getElementById("loginForm").addEventListener("submit", holdForm);

// console.log(`my email is ${email} and my password is ${password}`);

  // validation or error check
  // if (password.length < 8) {
  //     alert("Password must be at least 8 characters long");
  //     return;
  // } else if ( password.length > 20) {
  //     alert("Password must not exceed 20 characters");
  //     return;
  // } else {
  //     // send data to the server

  // }
  //  axios

    // switch case
  // switch (password) {
  //     case password < 8:
  //         alert("Password must be at least 8 characters long");
  //         break;
  //     case password > 20:

  //     default:
  //         break;
  // }