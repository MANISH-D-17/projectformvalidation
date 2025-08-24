document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent form submission

  let phone = document.getElementById("phone").value.trim();
  let idProof = document.getElementById("idProof").value.trim();
  let errorMsg = document.getElementById("error-msg");

  // Regex patterns
  let phoneRegex = /^(\+91\d{10}|\d{10})$/;
  let aadhaarRegex = /^\d{12}$/;
  let panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

  // Phone validation
  if (!phoneRegex.test(phone)) {
    errorMsg.textContent = "Invalid phone number format.";
    return;
  }

  // Aadhaar or PAN validation
  if (!(aadhaarRegex.test(idProof) || panRegex.test(idProof))) {
    errorMsg.textContent = "Enter a valid Aadhaar (12 digits) or PAN (ABCDE1234F).";
    return;
  }

  // If everything is valid
  errorMsg.textContent = "";
  alert("Booking Successful! Thank you for choosing Manish's PG Room.");
  this.reset();
});
