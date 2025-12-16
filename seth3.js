document.addEventListener("DOMContentLoaded", function () {

    const themeBtn = document.getElementById("themeBtn");
    const editJobBtn = document.getElementById("editJobBtn");
    const jobTitle = document.getElementById("jobTitle");
    const toggleSkillsBtn = document.getElementById("toggleSkillsBtn");
    const skillsSection = document.getElementById("skillsSection");
    const toggleHobbiesBtn = document.getElementById("toggleHobbiesBtn");
    const hobbiesSection = document.getElementById("hobbiesSection");
    const msgBox = document.getElementById("msgBox");
    const counter = document.getElementById("counter");
    const dateDisplay = document.getElementById("dateDisplay");
    const greetingBtn = document.getElementById("greetingBtn");
    const greetingText = document.getElementById("greetingText");

    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        themeBtn.textContent = document.body.classList.contains("dark-mode")
            ? "Light Mode"
            : "Dark Mode";
    });

    editJobBtn.addEventListener("click", function () {
        const newTitle = prompt("Enter your job title:", jobTitle.textContent);
        if (newTitle && newTitle.trim() !== "") {
            jobTitle.textContent = newTitle.trim();
        }
    });

    toggleSkillsBtn.addEventListener("click", function () {
        skillsSection.style.display =
            skillsSection.style.display === "none" ? "block" : "none";
        toggleSkillsBtn.textContent =
            skillsSection.style.display === "none" ? "Show Skills" : "Hide Skills";
    });

    toggleHobbiesBtn.addEventListener("click", function () {
        hobbiesSection.style.display =
            hobbiesSection.style.display === "none" ? "block" : "none";
        toggleHobbiesBtn.textContent =
            hobbiesSection.style.display === "none" ? "Show Hobbies" : "Hide Hobbies";
    });

    msgBox.addEventListener("keyup", function () {
        counter.textContent = 200 - msgBox.value.length;
    });

    window.validateForm = function () {
        const name = document.getElementById("nameField").value.trim();
        const email = document.getElementById("emailField").value.trim();

        if (!name || !email) {
            alert("Please complete all required fields.");
            return false;
        }

        alert("Message sent successfully!");
        return true;
    };

    dateDisplay.textContent = new Date().toDateString();

    greetingBtn.addEventListener("click", function () {
        const hour = new Date().getHours();
        greetingText.textContent =
            hour < 12
                ? "Good Morning!"
                : hour < 18
                ? "Good Afternoon!"
                : "Good Evening!";
    });

});
