document.getElementById("contact-form").addEventListener("submit", function(event) {
  event.preventDefault();
  
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  // Simulate sending message
  document.getElementById("form-response").textContent = `Thank you! Your message has been sent from ${email}.`;
  
  // Clear form
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";
});
