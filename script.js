const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("active");

    menuBtn.textContent =
        navbar.classList.contains("active") ? "✕" : "☰";

});

document.querySelectorAll("#navbar a").forEach(link => {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");
        menuBtn.textContent = "☰";

    });

});


// CURRENT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// APPOINTMENT DATE VALIDATION

const appointmentDate =
    document.getElementById("appointmentDate");

const today = new Date().toISOString().split("T")[0];

appointmentDate.setAttribute("min", today);


// APPOINTMENT FORM

const appointmentForm =
    document.getElementById("appointmentForm");

const formMessage =
    document.getElementById("formMessage");

appointmentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = appointmentForm.querySelector(
        'input[type="text"]'
    ).value;

    const phone = appointmentForm.querySelector(
        'input[type="tel"]'
    ).value;

    if (phone.length < 10) {

        formMessage.style.color = "red";

        formMessage.textContent =
            "Please enter a valid phone number.";

        return;

    }

    formMessage.style.color = "#087b48";

    formMessage.textContent =
        "Thank you, " + name +
        "! Your appointment request has been received.";

    appointmentForm.reset();

    appointmentDate.setAttribute("min", today);

});