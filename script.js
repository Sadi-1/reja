import "./public/main.css";

document.querySelectorAll('.right-nav a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.right-nav a').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
  });
});


const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item => {
    item.addEventListener("click", function () {

        navItems.forEach(nav => {
            nav.classList.remove("active");
        });

        this.classList.add("active");
    });
});

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeToggle.querySelector("i");

    if (document.body.classList.contains("dark")) {
        icon.classList.replace("fa-moon", "fa-sun");
    } else {
        icon.classList.replace("fa-sun", "fa-moon");
    }
});

// 