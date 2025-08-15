// =======================
// Hire Me Button Alert
// =======================
const hireMeBtn = document.getElementById("hireMeBtn");
hireMeBtn.addEventListener("click", function () {
    alert("Thank you for your interest! Please use the contact form below to get in touch.");
});

// =======================
// Toggle "More About Me" Text
// =======================
const toggleBtn = document.getElementById("toggleBtn");
const moreText = document.getElementById("moreText");

toggleBtn.addEventListener("click", function () {
    if (moreText.style.display === "none" || moreText.style.display === "") {
        moreText.style.display = "block";
        toggleBtn.textContent = "Show Less";
    } else {
        moreText.style.display = "none";
        toggleBtn.textContent = "More about me";
    }
});

// =======================
// Contact Form Validation
// =======================
const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault(); // Stop form from submitting

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (name === "" || email === "") {
        alert("Please fill in both your name and email before sending.");
        return;
    }

    // If validation passes
    alert(`Thank you, ${name}! Your message has been sent.`);
    contactForm.reset();
});
