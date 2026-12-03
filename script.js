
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



/* =================================
   ON REPEAT - MUSIC PLAYER
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const vinyl = document.getElementById("vinyl-record");

    if (!vinyl) {
        return;
    }

    const albums = [
        {
            album: "Pearl",
            artist: "Rubel",
            song: "O Velho e o Mar",
            cover: "assets/pearl.jpg",
            spotify: "7ewJYOXZzeCRWPSnXif0rU"
        },
        {
            album: "Comedown Machine",
            artist: "The Strokes",
            song: "Chances",
            cover: "assets/comedown.jpg",
            spotify: "718purgMpFb2Axhuz0Hbq1"
        },
        {
            album: "A Tábua de Esmeralda",
            artist: "Jorge Ben Jor",
            song: "Magnólia",
            cover: "assets/esmeralda.jpg",
            spotify: "68DcdIbgA4vEektkulFWPZ"
        },
        {
            album: "Dominguinho",
            artist: "João Gomes, Jota.pê & Mestrinho",
            song: "Pontes Indestrutíveis",
            cover: "assets/dominguinho.jpg",
            spotify: "4YJiSGhVT4OPJ9hftf4wvq"
        }
    ];

    const albumCards = document.querySelectorAll(".album-card");

    const currentCover = document.getElementById("current-cover");
    const vinylCover = document.getElementById("vinyl-cover");
    const tonearm = document.getElementById("tonearm");

    const songTitle = document.getElementById("song-title");
    const songArtist = document.getElementById("song-artist");
    const albumTitle = document.getElementById("album-title");

    const playButton = document.getElementById("play-record");
    const previousButton = document.getElementById("previous-song");
    const nextButton = document.getElementById("next-song");

    const spotifyContainer = document.getElementById("spotify-container");
    const playerHint = document.querySelector(".player-hint");

    let currentAlbum = 0;
    let isPlaying = false;
    let spotifyController = null;

    playButton.disabled = true;

    playerHint.textContent = "Loading Spotify player...";

    /* Animação do toca-discos */

    function updateAnimation(playing) {

        isPlaying = playing;

        vinyl.classList.toggle("playing", playing);
        tonearm.classList.toggle("playing", playing);

        playButton.textContent = playing ? "Ⅱ" : "▶";

        playButton.setAttribute(
            "aria-pressed",
            String(playing)
        );

        playButton.setAttribute(
            "aria-label",
            playing ? "Pause music" : "Play music"
        );

    }

    /* Selecionar álbum */

    function selectAlbum(index) {

        currentAlbum = index;

        const selected = albums[currentAlbum];

        currentCover.src = selected.cover;
        currentCover.alt = selected.album + " album cover";

        vinylCover.src = selected.cover;

        songTitle.textContent = selected.song;
        songArtist.textContent = selected.artist;
        albumTitle.textContent = selected.album;

        albumCards.forEach(function (card, position) {

            const active = position === currentAlbum;

            card.classList.toggle("selected", active);

            card.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

        updateAnimation(false);

        if (spotifyController) {

            spotifyController.loadUri(
                "spotify:track:" + selected.spotify
            );

        }

    }

    /* Clique nas capas */

    albumCards.forEach(function (card) {

        card.addEventListener("click", function () {

            const index = Number(card.dataset.album);

            if (index !== currentAlbum) {
                selectAlbum(index);
            }

        });

    });

    /* Música anterior */

    previousButton.addEventListener("click", function () {

        let previous = currentAlbum - 1;

        if (previous < 0) {
            previous = albums.length - 1;
        }

        selectAlbum(previous);

    });

    /* Próxima música */

    nextButton.addEventListener("click", function () {

        let next = currentAlbum + 1;

        if (next >= albums.length) {
            next = 0;
        }

        selectAlbum(next);

    });

    /* Botão de reprodução */

    playButton.addEventListener("click", function () {

        if (!spotifyController) {
            return;
        }

        if (isPlaying) {

            spotifyController.pause();

        } else {

            spotifyController.play();

        }

    });

    /* Integração oficial do Spotify */

    window.onSpotifyIframeApiReady = function (IFrameAPI) {

        spotifyContainer.innerHTML = "";

        const player = document.createElement("div");

        spotifyContainer.appendChild(player);

        const options = {
            width: "100%",
            height: 152,
            uri: "spotify:track:" + albums[currentAlbum].spotify
        };

        IFrameAPI.createController(

            player,

            options,

            function (controller) {

                spotifyController = controller;

                controller.addListener("ready", function () {

                    playButton.disabled = false;

                    playerHint.textContent =
                        "Press play and enjoy the music.";

                });

                /* Sincronizar disco com o Spotify */

                controller.addListener(
                    "playback_update",
                    function (event) {

                        const playing =
                            !event.data.isPaused &&
                            !event.data.isBuffering;

                        updateAnimation(playing);

                    }
                );

            }

        );

    };

    /* Carregar a API do Spotify */

    const spotifyScript = document.createElement("script");

    spotifyScript.src =
        "https://open.spotify.com/embed/iframe-api/v1";

    spotifyScript.async = true;

    spotifyScript.onerror = function () {

        playerHint.textContent =
            "Spotify is unavailable. Please reload the page.";

        spotifyContainer.textContent =
            "Unable to load the Spotify player.";

    };

    document.head.appendChild(spotifyScript);

});
