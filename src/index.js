import "./styles.css";
import { homePage } from "./home.js";
import { aboutPage } from "./about.js";

const homeButton = document.querySelector(".home-page");
const aboutButton = document.querySelector(".about-page");
const content = document.querySelector("#content");

function deletePage() {
    let contentChild = content.querySelectorAll("*");
    contentChild.forEach(child => {
        child.remove();
    });
};

homeButton.addEventListener("click", () => {
    deletePage();
    homePage();
});
 
aboutButton.addEventListener("click", () => {
    deletePage();
    aboutPage();
})