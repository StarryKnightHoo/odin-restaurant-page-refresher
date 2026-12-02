import steak from "../images/marcelo-de-la-torre-BuWKiCGY33w-unsplash.jpg"

export function loadHome() {
    let contentDiv = document.querySelector("#content");
    const steakImage = document.createElement("img");
    steakImage.setAttribute("src", steak);
    steakImage.setAttribute("alt", "steak");
    steakImage.classList.add("home-image");
    let quoteDiv = document.createElement("div");
    quoteDiv.classList.add("quote");
    let quotePartOne = document.createElement("div");
    quotePartOne.textContent = "\"Finally, some damn good steak.\"";
    let quotePartTwo = document.createElement("div");
    quotePartTwo.textContent = "- some famous guy probably";

    contentDiv.appendChild(steakImage);
    contentDiv.appendChild(quoteDiv);
    quoteDiv.appendChild(quotePartOne);
    quoteDiv.appendChild(quotePartTwo);
};