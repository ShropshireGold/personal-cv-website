const contactForm = document.getElementById("contactForm");
function validateForm() {
    const firstName = document.getElementById("firstName").value;
    const projectDescription = document.getElementById("projectDescription").value;
    const email = document.getElementById("email").value;
    const confirmEmail = document.getElementById("confirmEmail").value;
    const phoneNumber = document.getElementById("phoneNumber").value;
    const contactMethod = document.getElementById("contactMethod").value;
    const projectDate = document.getElementById("projectDate").value;
    const projectDuration = document.getElementById("projectDuration").value;

  if (
    firstName === "" ||
    projectDescription === "" ||
    email === "" ||
    confirmEmail === "" ||
    phoneNumber === "" ||
    contactMethod === "" ||
    projectDate === "" ||
    projectDuration === ""
) {
    alert("Please complete all fields.");
    return false;
}

return true;
}

function checkEmails() {
    const email = document.getElementById("email").value;
    const confirmEmail = document.getElementById("confirmEmail").value;

    if (email !== confirmEmail) {
        alert("Email addresses do not match.");
        return false;
    }

    return true;
}

function checkDate() {
    const projectDate = document.getElementById("projectDate").value;

   const selectedDate = new Date(projectDate + "T00:00:00");
    const tomorrow = new Date();

tomorrow.setHours(0, 0, 0, 0);
tomorrow.setDate(tomorrow.getDate() + 1);
  
  if (selectedDate < tomorrow) {
    alert("Project date must be at least one day in the future.");
    return false;
}

return true;
}

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    if (!checkEmails()) {
        return;
    }

    if (!checkDate()) {
        return;
    }

const firstName = document.getElementById("firstName").value;
const projectDescription = document.getElementById("projectDescription").value;
const email = document.getElementById("email").value;
const phoneNumber = document.getElementById("phoneNumber").value;
const contactMethod = document.getElementById("contactMethod").value;
const projectDate = document.getElementById("projectDate").value;
const projectDuration = document.getElementById("projectDuration").value;

alert(
    "To: 260329185@aston.ac.uk\n\n" +
    "First Name: " + firstName + "\n" +
    "Project Description: " + projectDescription + "\n" +
    "Email: " + email + "\n" +
    "Phone Number: " + phoneNumber + "\n" +
    "Preferred Contact Method: " + contactMethod + "\n" +
    "Project Date: " + projectDate + "\n" +
    "Project Duration: " + projectDuration
);  
  
});
