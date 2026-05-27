// THEME

const themeBtn = document.getElementById("themeToggle");

if(localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-theme");
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    if(document.body.classList.contains("light-theme")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }

});

// SHOW MORE

const showBtn = document.getElementById("showMoreBtn");

showBtn.addEventListener("click", () => {

    const hiddenCards = document.querySelectorAll(".hidden");

    hiddenCards.forEach(card => {
        card.style.display = "block";
    });

    showBtn.style.display = "none";

});

// FORM

const form = document.getElementById("contactForm");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if(!email.includes("@")) {
        alert("Введите корректный email");
        return;
    }

    console.log("Имя:", name);
    console.log("Email:", email);
    console.log("Сообщение:", message);

    alert("Сообщение отправлено!");

    form.reset();

});