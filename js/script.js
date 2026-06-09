document.addEventListener("DOMContentLoaded", () => {

    // -----------------------------
    // NAVIGATION (простий SPA режим)
    // -----------------------------
    const menuItems = document.querySelectorAll(".menu-item");
    const sections = document.querySelectorAll("section");

    function showSection(index) {
        sections.forEach((sec, i) => {
            sec.style.display = (i === index) ? "block" : "none";
        });
    }

    menuItems.forEach((item, index) => {
        item.addEventListener("click", () => {

            menuItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");

            showSection(index);
        });
    });

    // стартово показуємо тільки перший блок (Home)
    showSection(0);

    // -----------------------------
    // PROJECTS DATA (тимчасово тут)
    // пізніше винесемо в JSON файл
    // -----------------------------
    const projects = [
        {
            title: "Carpathian Survival",
            desc: "Гра в стилі Terraria на Python + Pygame.",
            img: "images/project1.jpg"
        },
        {
            title: "PyWeather",
            desc: "Погода в реальному часі.",
            img: "images/project2.jpg"
        },
        {
            title: "Task Manager",
            desc: "Менеджер задач для команд.",
            img: "images/project3.jpg"
        }
    ];

    const grid = document.querySelector(".projects-grid");

    function renderProjects() {
        if (!grid) return;

        grid.innerHTML = "";

        projects.forEach(p => {
            const card = document.createElement("div");
            card.className = "project-card";

            card.innerHTML = `
                <img src="${p.img}" alt="${p.title}">
                <div class="project-content">
                    <h3>${p.title}</h3>
                    <p>${p.desc}</p>
                    <button>Відкрити</button>
                </div>
            `;

            grid.appendChild(card);
        });
    }

    renderProjects();

    // -----------------------------
    // SIMPLE ANIMATION ON SCROLL
    // -----------------------------
    const cards = document.querySelectorAll(".project-card, .stat-card, .member-card");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = 0;
        card.style.transform = "translateY(20px)";
        card.style.transition = "0.5s ease";
        observer.observe(card);
    });

});