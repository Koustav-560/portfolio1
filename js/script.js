/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuButton =
    document.getElementById("menuButton");

const navigation =
    document.getElementById("navigation");


menuButton.addEventListener("click", () => {

    navigation.classList.toggle("open");

});


/* Close mobile menu when link clicked */

document
    .querySelectorAll(".nav-link")
    .forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");

        });

    });



/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections =
    document.querySelectorAll("section[id]");

const navLinks =
    document.querySelectorAll(".nav-link");


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
                sectionTop + sectionHeight
        ) {

            current =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});



/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});



/* =========================================
   PROJECT HOVER EFFECT
========================================= */

const projectCards =
    document.querySelectorAll(".project-card");


projectCards.forEach(card => {

    card.addEventListener(
        "mousemove",
        event => {

            const rect =
                card.getBoundingClientRect();

            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;

            const centerX =
                rect.width / 2;

            const centerY =
                rect.height / 2;

            const rotateX =
                ((y - centerY) / centerY) * -2;

            const rotateY =
                ((x - centerX) / centerX) * 2;

            card.style.transform =
                `translateY(-8px)
                 perspective(800px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)`;

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform = "";

        }
    );

});



/* =========================================
   BACK TO TOP
========================================= */

const backTop =
    document.getElementById("backTop");


window.addEventListener("scroll", () => {

    if (window.scrollY > 600) {

        backTop.classList.add("show");

    } else {

        backTop.classList.remove("show");

    }

});


backTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});



/* =========================================
   CURRENT YEAR
========================================= */

const year =
    document.getElementById("year");

year.textContent =
    new Date().getFullYear();



/* =========================================
   PROJECT BUTTONS
========================================= */

/* =========================================
   PROJECT IMAGE LIGHTBOX / GALLERY
========================================= */

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const lightboxTitle =
    document.getElementById("lightboxTitle");

const lightboxCategory =
    document.getElementById("lightboxCategory");

const lightboxNumber =
    document.getElementById("lightboxNumber");

const lightboxClose =
    document.getElementById("lightboxClose");

const lightboxPrev =
    document.getElementById("lightboxPrev");

const lightboxNext =
    document.getElementById("lightboxNext");


/* Get all project cards */

const galleryCards =
    Array.from(
        document.querySelectorAll(".project-card")
    );


let currentProject = 0;


/* =========================================
   OPEN PROJECT
========================================= */

function openProject(index) {

    currentProject = index;

    const card =
        galleryCards[currentProject];

    const image =
        card.querySelector(".project-image img");

    const title =
        card.querySelector("h3");

    const category =
        card.querySelector(".project-name span");

    const number =
        card.querySelector(".project-number");


    if (!image) return;


    lightboxImage.src =
        image.src;

    lightboxImage.alt =
        image.alt;

    lightboxTitle.textContent =
        title
            ? title.textContent
            : "Project";

    lightboxCategory.textContent =
        category
            ? category.textContent
            : "Design";

    lightboxNumber.textContent =
        number
            ? number.textContent
            : String(index + 1).padStart(2, "0");


    lightbox.classList.add("active");


    /* Prevent background scrolling */

    document.body.style.overflow =
        "hidden";

}


/* =========================================
   CLOSE PROJECT
========================================= */

function closeProject() {

    lightbox.classList.remove("active");

    document.body.style.overflow =
        "";

}


/* =========================================
   NEXT PROJECT
========================================= */

function showNextProject() {

    currentProject++;

    if (
        currentProject >=
        galleryCards.length
    ) {

        currentProject = 0;

    }

    openProject(currentProject);

}


/* =========================================
   PREVIOUS PROJECT
========================================= */

function showPreviousProject() {

    currentProject--;

    if (currentProject < 0) {

        currentProject =
            galleryCards.length - 1;

    }

    openProject(currentProject);

}


/* =========================================
   CLICK PROJECT IMAGE
========================================= */

galleryCards.forEach(
    (card, index) => {

        const projectImage =
            card.querySelector(
                ".project-image"
            );


        projectImage.addEventListener(
            "click",
            () => {

                openProject(index);

            }
        );


        /* Also make arrow open image */

        const arrow =
            card.querySelector(
                ".project-arrow"
            );


        if (arrow) {

            arrow.addEventListener(
                "click",
                event => {

                    event.stopPropagation();

                    openProject(index);

                }
            );

        }

    }
);


/* =========================================
   LIGHTBOX CONTROLS
========================================= */

lightboxClose.addEventListener(
    "click",
    closeProject
);


lightboxNext.addEventListener(
    "click",
    showNextProject
);


lightboxPrev.addEventListener(
    "click",
    showPreviousProject
);


/* =========================================
   CLICK OUTSIDE IMAGE TO CLOSE
========================================= */

lightbox.addEventListener(
    "click",
    event => {

        if (
            event.target === lightbox
        ) {

            closeProject();

        }

    }
);


/* =========================================
   KEYBOARD CONTROLS
========================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            !lightbox.classList.contains(
                "active"
            )
        ) {
            return;
        }


        if (event.key === "Escape") {

            closeProject();

        }


        if (event.key === "ArrowRight") {

            showNextProject();

        }


        if (event.key === "ArrowLeft") {

            showPreviousProject();

        }

    }
);


/* =========================================
   IMAGE FALLBACK
========================================= */

document
    .querySelectorAll(".project-image img")
    .forEach(image => {

        image.addEventListener(
            "error",
            () => {

                image.style.display = "none";

            }
        );

    });



/* =========================================
   HERO PARALLAX
========================================= */

const heroVisual =
    document.querySelector(".hero-visual");


window.addEventListener("mousemove", event => {

    if (
        window.innerWidth <= 750 ||
        !heroVisual
    ) {
        return;
    }

    const x =
        (event.clientX /
            window.innerWidth - .5) * 10;

    const y =
        (event.clientY /
            window.innerHeight - .5) * 10;

    heroVisual.style.transform =
        `translate(${x}px, ${y}px)`;

});