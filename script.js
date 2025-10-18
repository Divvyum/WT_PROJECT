document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent form from submitting

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const error = document.getElementById("error");


  const validEmail = "abc@gmail.com";
  const validPassword = "12345";

  
  const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

  if (!emailPattern.test(email)) {
    error.textContent = "Please enter a valid Gmail address.";
    return;
  }

  if (email === validEmail && password === validPassword) {
    // Store login status in localStorage
    localStorage.setItem("isLoggedIn", "true");
    window.location.href = "dashboard.html"; 
  } else {
    error.textContent = "Invalid email or password!";
  }
  
});
