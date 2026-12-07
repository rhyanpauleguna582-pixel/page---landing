const backgrounds = document.querySelectorAll("#bgs .bg");

const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const dotsContainer = document.getElementById("dots");

let currentSlide = 0;

backgrounds.forEach((background, index) => {
    const dot = document.createElement("button");

    dot.classList.add("dot");

    if (index === 0) {
        dot.classList.add("active");
    }

    dot.setAttribute("aria-label", "Show image " + (index + 1));

    dot.addEventListener("click", () => {
        showSlide(index);
    });

    dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll(".dot");

function showSlide(index) {

    backgrounds.forEach((background) => {
        background.classList.remove("active");
    });

    dots.forEach((dot) => {
        dot.classList.remove("active");
    });

    currentSlide = index;

    backgrounds[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}

nextButton.addEventListener("click", () => {

    currentSlide++;

    if (currentSlide >= backgrounds.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);
});

prevButton.addEventListener("click", () => {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = backgrounds.length - 1;
    }

    showSlide(currentSlide);
});


const skills = document.querySelectorAll(".skill");

function animateSkills() {

    skills.forEach((skill) => {

        const level = skill.getAttribute("data-level");
        const bar = skill.querySelector(".bar i");

        bar.style.width = level + "%";

    });

}
window.addEventListener("load", animateSkills);


const projectForm = document.getElementById("projectForm");
const projectNameInput = document.getElementById("projectName");
const projectDescriptionInput = document.getElementById("projectDescription");
const projectImageInput = document.getElementById("projectImage");
const projectDisplay = document.getElementById("projectDisplay");
const projectDotsContainer = document.getElementById("projectDots");
const projectPrev = document.getElementById("projectPrev");
const projectNext = document.getElementById("projectNext");

const projectItems = [];
let currentProject = 0;

function showProject(index) {
    if (!projectItems.length) return;
    currentProject = (index + projectItems.length) % projectItems.length;
    const item = projectItems[currentProject];
    projectDisplay.innerHTML = "";
    const card = document.createElement("article");
    card.className = "project-card";
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.name + " project image";
    const title = document.createElement("h4");
    title.textContent = item.name;
    const description = document.createElement("p");
    description.textContent = item.description;
    card.append(image, title, description);
    projectDisplay.appendChild(card);
    projectDotsContainer.innerHTML = "";
    projectItems.forEach((project, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "project-dot" + (i === currentProject ? " active" : "");
        dot.setAttribute("aria-label", "Show project " + (i + 1));
        dot.addEventListener("click", () => showProject(i));
        projectDotsContainer.appendChild(dot);
    });
}

projectForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const file = projectImageInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        projectItems.push({
            name: projectNameInput.value.trim(),
            description: projectDescriptionInput.value.trim(),
            image: reader.result
        });
        showProject(projectItems.length - 1);
        projectForm.reset();
    };
    reader.readAsDataURL(file);
});

projectNext.addEventListener("click", () => showProject(currentProject + 1));
projectPrev.addEventListener("click", () => showProject(currentProject - 1));
