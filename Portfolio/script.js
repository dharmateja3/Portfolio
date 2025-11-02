function sendMail(event) {
    event.preventDefault();
    alert("This form is just a template. Implement backend mailing functionality separately.");
}

// Optional: Smooth scrolling between pages
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function(e) {
        document.body.classList.add('fade-out');
    });
});

window.addEventListener('pageshow', () => {
    document.body.classList.remove('fade-out');
});


// Page navigation arrows logic
const pages = [
    "index.html",
    "experience.html",
    "education.html",
    "skills.html",
    "projects.html",
    "certifications.html",
    "contact.html"
];

const currentPage = window.location.pathname.split("/").pop();
const currentIndex = pages.indexOf(currentPage);

const prevPage = document.getElementById("prevPage");
const nextPage = document.getElementById("nextPage");
const pageNav = document.querySelector(".page-nav");

// Default: show both arrows
prevPage.style.display = "inline-block";
nextPage.style.display = "inline-block";

// If first page, hide left arrow and align right arrow to the right
if (currentIndex === 0) {
    prevPage.style.display = "none";
    pageNav.style.justifyContent = "flex-end";
}

// If last page, hide right arrow and align left arrow to the left
if (currentIndex === pages.length - 1) {
    nextPage.style.display = "none";
    pageNav.style.justifyContent = "flex-start";
}

// Set the hrefs
if (currentIndex > 0) {
    prevPage.href = pages[currentIndex - 1];
}
if (currentIndex < pages.length - 1) {
    nextPage.href = pages[currentIndex + 1];
}
