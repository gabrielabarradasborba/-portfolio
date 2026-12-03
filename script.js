
// ==============================
// INTERACTIVE DESK
// ==============================

document.addEventListener("DOMContentLoaded", () => {

    const energyDrink = document.getElementById("energy-drink");
    const plant = document.getElementById("plant");
    const message = document.getElementById("desk-message");

    if (energyDrink && message) {

        energyDrink.addEventListener("click", () => {

            message.textContent =
                "A little energy for a lot of coding!";

            message.classList.add("visible");

        });

    }

    if (plant && message) {

        plant.addEventListener("click", () => {

            message.textContent =
                "Growing, learning and figuring things out, one day at a time.";

            message.classList.add("visible");

        });

    }

});


/* =================================
   THE MEMORY WALL
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const photoButtons = document.querySelectorAll(".photo-button");
    const dialog = document.getElementById("photo-dialog");
    const expandedPhoto = document.getElementById("expanded-photo");
    const expandedCaption = document.getElementById("expanded-caption");
    const closePhoto = document.getElementById("close-photo");

    if (!dialog) {
        return;
    }

    photoButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const photo = button.querySelector("img");
            const caption = button.closest("figure").querySelector("figcaption");

            expandedPhoto.src = photo.src;
            expandedPhoto.alt = photo.alt;
            expandedCaption.textContent = caption.textContent;

            dialog.showModal();

        });

    });

    closePhoto.addEventListener("click", function () {
        dialog.close();
    });

    dialog.addEventListener("click", function (event) {

        if (event.target === dialog) {
            dialog.close();
        }

    });

});


/* =================================
   GABI OS - PROJECTS
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const osWindow = document.getElementById("os-window");

    if (!osWindow) {
        return;
    }

    const icons = document.querySelectorAll(".os-icon");
    const projects = document.querySelectorAll(".project-content");

    const welcome = document.getElementById("os-welcome");
    const windowTitle = document.getElementById("window-title");

    const minimizeButton = document.getElementById("minimize-window");
    const maximizeButton = document.getElementById("maximize-window");
    const closeButton = document.getElementById("close-window");
    const restoreButton = document.getElementById("restore-window");

    const startButton = document.getElementById("os-start");
    const startMenu = document.getElementById("os-start-menu");

    const clock = document.getElementById("os-clock");

    let activeProject = null;

    const projectTitles = {
        rio: "RIObeirinhos.exe",
        cofre: "Cofre Seguro.exe",
        portfolio: "My Portfolio.exe",
        about: "About.txt"
    };

    /* Abrir projetos */

    function openProject(projectName) {

        projects.forEach(function (project) {
            project.hidden = true;
        });

        const selectedProject = document.getElementById(
            "project-" + projectName
        );

        if (!selectedProject) {
            return;
        }

        selectedProject.hidden = false;

        windowTitle.textContent = projectTitles[projectName];

        activeProject = projectName;

        welcome.hidden = true;
        osWindow.hidden = false;
        restoreButton.hidden = true;

        osWindow.classList.remove("maximized");
        maximizeButton.setAttribute("aria-label", "Maximize window");

        osWindow.querySelector(".os-window-content").scrollTop = 0;

    }

    /* Clique nas pastinhas */

    icons.forEach(function (icon) {

        icon.addEventListener("click", function () {

            const projectName = icon.dataset.project;

            openProject(projectName);

        });

    });

    /* Minimizar janela */

    minimizeButton.addEventListener("click", function () {

        osWindow.hidden = true;
        welcome.hidden = false;
        restoreButton.hidden = false;

        restoreButton.textContent = projectTitles[activeProject];

    });

    /* Restaurar janela */

    restoreButton.addEventListener("click", function () {

        if (activeProject !== null) {

            osWindow.hidden = false;
            welcome.hidden = true;
            restoreButton.hidden = true;

        }

    });

    /* Maximizar janela */

    maximizeButton.addEventListener("click", function () {

        const maximized = osWindow.classList.toggle("maximized");

        if (maximized) {
            maximizeButton.setAttribute("aria-label", "Restore window size");
        } else {
            maximizeButton.setAttribute("aria-label", "Maximize window");
        }

    });

    /* Fechar janela */

    closeButton.addEventListener("click", function () {

        osWindow.hidden = true;
        welcome.hidden = false;
        restoreButton.hidden = true;

        osWindow.classList.remove("maximized");

        projects.forEach(function (project) {
            project.hidden = true;
        });

        activeProject = null;

    });

    /* Menu Start */

    startButton.addEventListener("click", function () {

        startMenu.hidden = !startMenu.hidden;

        startButton.setAttribute(
            "aria-expanded",
            String(!startMenu.hidden)
        );

    });

    /* Fechar menu ao clicar fora */

    document.addEventListener("click", function (event) {

        if (
            !startMenu.contains(event.target) &&
            !startButton.contains(event.target)
        ) {

            startMenu.hidden = true;
            startButton.setAttribute("aria-expanded", "false");

        }

    });

    /* Fechar menu com Esc */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && !startMenu.hidden) {

            startMenu.hidden = true;
            startButton.setAttribute("aria-expanded", "false");
            startButton.focus();

        }

    });

    /* Relógio em tempo real */

    function updateClock() {

        const now = new Date();

        clock.textContent = now.toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit"
        });

    }

    updateClock();

    setInterval(updateClock, 1000);

});
