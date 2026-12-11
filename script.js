document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".card");
    cards.forEach(card => {
        const modal = card.closest('.projet').querySelector('.modal');
        const close = modal.querySelector(".close");

        card.onclick = function (e) {
            e.stopPropagation();
            modal.style.display = "block";
        }

        close.onclick = function () {
            modal.style.display = "none";
        }

        window.addEventListener("click", function (event) {
            if (event.target === modal) {
                modal.style.display = "none";
            }
        });
    });


    const toggle = document.getElementById('theme-toggle');

    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        toggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    });

    const elements = document.querySelectorAll(".reveal");

    elements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add("visible");
        }, index * 150);
    });
});