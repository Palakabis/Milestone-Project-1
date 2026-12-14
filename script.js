
/* MOBILE NAVIGATION */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const menuOpen = navLinks.classList.contains("active");

    menuBtn.setAttribute("aria-expanded", menuOpen);

});


/* CLOSE MENU AFTER CLICKING A LINK */

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


/* EVENT REGISTRATION FORM */

const registrationForm = document.getElementById("registrationForm");

const formMessage = document.getElementById("formMessage");

registrationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Getting values from the form

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const college = document.getElementById("college").value.trim();

    const selectedEvent = document.getElementById("event").value;


    // Creating an object for registration details

    const registration = {

        name: name,

        email: email,

        phone: phone,

        college: college,

        event: selectedEvent,

        date: new Date().toLocaleString()

    };


    // Getting existing registrations from local storage

    let registrations = JSON.parse(
        localStorage.getItem("registrations") || "[]"
    );


    // Adding new registration

    registrations.push(registration);


    // Saving registration details

    localStorage.setItem(
        "registrations",
        JSON.stringify(registrations)
    );


    // Showing success message

    formMessage.textContent =
        "Thank you " + name + "! Your registration was successful.";


    // Clearing the form

    registrationForm.reset();

});
