const menu = document.querySelector(".menu");

if (menu) {
    const links = menu.querySelectorAll("li:not(.indicador)");
    const indicator = menu.querySelector(".indicador");

    const positionIndicator = (item) => {
        if (!indicator || !item) return;
        const offset = item.offsetLeft + (item.offsetWidth - indicator.offsetWidth) / 2;
        indicator.style.transform = `translateX(${offset}px)`;
    };

    const activeItem = menu.querySelector(".active-List");
    positionIndicator(activeItem);

    links.forEach((item) => {
        item.addEventListener("click", () => {
            menu.querySelector(".active-List")?.classList.remove("active-List");
            item.classList.add("active-List");
            positionIndicator(item);
        });
    });

    window.addEventListener("resize", () => {
        positionIndicator(menu.querySelector(".active-List"));
    });
}
