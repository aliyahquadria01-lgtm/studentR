// Initialize EmailJS
(function() {
    emailjs.init("YOUR_PUBLIC_KEY"); // 🔴 Replace with your Public Key
})();

document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let fullname = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let studentId = document.getElementById("studentId").value;
    let department = document.getElementById("department").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let message = document.getElementById("message");

    if (password !== confirmPassword) {
        message.style.color = "red";
        message.innerHTML = "Passwords do not match!";
        return;
    }

    const templateParams = {
        full_name: fullname,
        email: email,
        student_id: studentId,
        department: department,
        password: password
    };

    emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", templateParams)
        .then(function(response) {
            message.style.color = "green";
            message.innerHTML = "Registration Successful! Details sent to admin.";
            document.getElementById("registrationForm").reset();
        }, function(error) {
            message.style.color = "red";
            message.innerHTML = "Failed to send registration. Check configuration.";
        });
});