const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const modalClose = document.getElementById("modalClose");

let clickCount = 0;
const maxClicks = 17;

openModal.addEventListener("click", function () {

    if (clickCount < maxClicks) {
        clickCount++;

        const maxX = window.innerWidth - openModal.offsetWidth;
        const maxY = window.innerHeight - openModal.offsetHeight;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        openModal.style.position = "fixed";
        openModal.style.left = randomX + "px";
        openModal.style.top = randomY + "px";

    } else {
        modal.classList.add("active");

        openModal.style.position = "";
        openModal.style.left = "";
        openModal.style.top = "";
    }
});

modalClose.addEventListener("click", function () {
    modal.classList.remove("active");
});

modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        modal.classList.remove("active");
    }
});