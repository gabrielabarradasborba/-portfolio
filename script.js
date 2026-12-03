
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
