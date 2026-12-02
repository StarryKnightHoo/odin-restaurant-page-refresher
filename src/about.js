import chef from "../images/jason-leung--eKZLpj7U0E-unsplash.jpg"

export function aboutPage() {
    const contentDiv = document.querySelector("#content");
    let aboutDiv = document.createElement("div");
    aboutDiv.classList.add("about");

    let containerDiv = document.createElement("div");

    contentDiv.appendChild(aboutDiv);
    aboutDiv.appendChild(containerDiv);

    let philosophySection = document.createElement("div");
    let philosophyQuoteOne = document.createElement("div");
    philosophyQuoteOne.classList.add("section");
    philosophyQuoteOne.textContent = "Our Philosophy";
    let philosophyQuoteTwo = document.createElement("div");
    philosophyQuoteTwo.textContent = "We believe great food starts with great ingredients. That's why we emphasize quality sourcing, traditional cooking techniques, and a dedication to getting the little things right. Whether it's the rich flavour of a slow-roasted prime rib or the smoky char of a flame-grilled ribeye, we want every bite to be worth remembering.";

    containerDiv.appendChild(philosophySection);
    philosophySection.appendChild(philosophyQuoteOne);
    philosophySection.appendChild(philosophyQuoteTwo);

    let moreAboutSection = document.createElement("div");
    moreAboutSection.classList.add("second-about-section");
    containerDiv.appendChild(moreAboutSection);
    let moreAboutQuoteOne = document.createElement("div");
    moreAboutQuoteOne.classList.add("section");
    moreAboutQuoteOne.textContent = "More Than Just a Steakhouse";
    let moreAboutQuoteTwo = document.createElement("div");
    moreAboutQuoteTwo.textContent = "Ember & Oak is a place for every occasion. Whether you're celebrating a special milestone, enjoying a night out with friends, or simply treating yourself to a satisfying meal, our doors are always open.";
    moreAboutSection.appendChild(moreAboutQuoteOne);
    moreAboutSection.appendChild(moreAboutQuoteTwo);

    let timesSection = document.createElement("div");
    timesSection.classList.add("times");
    containerDiv.appendChild(timesSection);
    let timesHeader = document.createElement("div");
    timesHeader.textContent = "Times of Operation";
    timesHeader.classList.add("section");
    timesSection.appendChild(timesHeader);
    let times = document.createElement("div");
    timesSection.appendChild(times);
    let sunday = document.createElement("div");
    sunday.textContent = "Sunday: 5-10pm";
    times.appendChild(sunday);
    let monday = document.createElement("div");
    monday.textContent = "Monday: 4-11pm";
    times.appendChild(monday);
    let tuesday = document.createElement("div");
    tuesday.textContent = "Tuesday: 4-11pm";
    times.appendChild(tuesday);
    let wednesday = document.createElement("div");
    wednesday.textContent = "Wednesday: 3-11pm";
    times.appendChild(wednesday);
    let thursday = document.createElement("div");
    thursday.textContent = "Thursday: 4-11pm";
    times.appendChild(thursday);
    let friday = document.createElement("div");
    friday.textContent = "Friday: 4-11pm";
    times.appendChild(friday);
    let saturday = document.createElement("div");
    saturday.textContent = "Saturday: 5-10pm";
    times.appendChild(saturday);

    let image = document.createElement("img");
    image.setAttribute("src", chef);
    image.setAttribute("alt", "chef");
    image.classList.add("about-image");

    aboutDiv.appendChild(image);
};