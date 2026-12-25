/* =========================================
   SUBHAM KAR - DEVELOPER PORTFOLIO
   JAVASCRIPT
   VERSION: 2.2
========================================= */


/* =========================================
   1. DYNAMIC COPYRIGHT YEAR
========================================= */

const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* =========================================
   2. BIDIRECTIONAL SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(
    ".hero-label, " +
    ".hero-description, " +
    ".hero-actions > *, " +
    ".section-heading, " +
    ".about-description, " +
    ".about-details, " +
    ".skill-card, " +
    ".project-card, " +
    ".education-card, " +
    ".achievement-card, " +
    ".contact-intro, " +
    ".contact-link"
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (!prefersReducedMotion && "IntersectionObserver" in window) {

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                } else {
                    entry.target.classList.remove("is-visible");
                }

            });

        },

        {
            threshold: 0.05,
            rootMargin: "-10% 0px -10% 0px"
        }

    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

}


/* =========================================
   3. ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a");


if ("IntersectionObserver" in window) {

    const navigationObserver = new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const currentSection = entry.target.id;

                    navLinks.forEach(link => {

                        const linkTarget = link.getAttribute("href");

                        if (linkTarget === `#${currentSection}`) {
                            link.classList.add("active");
                        } else {
                            link.classList.remove("active");
                        }

                    });

                }

            });

        },

        {
            rootMargin: "-30% 0px -60% 0px"
        }

    );

    sections.forEach(section => {
        navigationObserver.observe(section);
    });

}


/* =========================================
   4. BACK TO TOP BUTTON
========================================= */

const backToTopButton = document.getElementById("back-to-top");

if (backToTopButton) {

    function toggleBackToTop() {

        if (window.scrollY > 400) {
            backToTopButton.classList.add("visible");
        } else {
            backToTopButton.classList.remove("visible");
        }

    }

    window.addEventListener(
        "scroll",
        toggleBackToTop,
        { passive: true }
    );

    backToTopButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });

    });

    toggleBackToTop();

}


/* =========================================
   5. SCROLL PROGRESS BAR
========================================= */

const scrollProgress = document.createElement("div");

scrollProgress.id = "scroll-progress";

document.body.appendChild(scrollProgress);


function updateScrollProgress() {

    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const scrollPercentage =
        scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

    scrollProgress.style.width = `${scrollPercentage}%`;

}


window.addEventListener(
    "scroll",
    updateScrollProgress,
    { passive: true }
);

window.addEventListener(
    "resize",
    updateScrollProgress
);

updateScrollProgress();


/* =========================================
   6. INTERACTIVE DEVELOPER TERMINAL
========================================= */

const terminalTrigger = document.getElementById("terminal-trigger");
const developerTerminal = document.getElementById("developer-terminal");
const terminalClose = document.getElementById("terminal-close");
const terminalOutput = document.getElementById("terminal-output");
const terminalForm = document.getElementById("terminal-form");
const terminalInput = document.getElementById("terminal-input");

const terminalHistory = [];
let historyIndex = -1;


/* TERMINAL AVAILABILITY */

if (
    terminalTrigger &&
    developerTerminal &&
    terminalClose &&
    terminalOutput &&
    terminalForm &&
    terminalInput
) {

    /* OPEN TERMINAL */

    function openTerminal() {

        developerTerminal.hidden = false;

        terminalTrigger.setAttribute("aria-expanded", "true");

        terminalInput.focus();

    }


    /* CLOSE TERMINAL */

    function closeTerminal() {

        developerTerminal.hidden = true;

        terminalTrigger.setAttribute("aria-expanded", "false");

        terminalTrigger.focus();

    }


    /* TOGGLE TERMINAL */

    terminalTrigger.addEventListener("click", () => {

        if (developerTerminal.hidden) {
            openTerminal();
        } else {
            closeTerminal();
        }

    });


    terminalClose.addEventListener("click", closeTerminal);


    /* ESCAPE KEY */

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            !developerTerminal.hidden
        ) {
            closeTerminal();
        }

    });


    /* ADD OUTPUT */

    function addTerminalLine(text, type = "") {

        const line = document.createElement("div");

        line.classList.add("terminal-line");

        if (type) {
            line.classList.add(type);
        }

        line.textContent = text;

        terminalOutput.appendChild(line);

        terminalOutput.scrollTop = terminalOutput.scrollHeight;

    }


    /* ADD CLICKABLE LINK */

    function addTerminalLink(text, url) {

        const line = document.createElement("div");

        line.classList.add("terminal-line");

        const link = document.createElement("a");

        link.textContent = text;
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        link.style.color = "#C6FF4D";
        link.style.textDecoration = "underline";

        line.appendChild(link);

        terminalOutput.appendChild(line);

        terminalOutput.scrollTop = terminalOutput.scrollHeight;

    }


    /* COMMAND LIST */

    function showHelp() {

        addTerminalLine("AVAILABLE COMMANDS:", "terminal-green");

        addTerminalLine("help       - Show available commands");
        addTerminalLine("about      - About the developer");
        addTerminalLine("skills     - Technical skills");
        addTerminalLine("projects   - View projects");
        addTerminalLine("github     - GitHub profile");
        addTerminalLine("leetcode   - LeetCode profile");
        addTerminalLine("codechef   - CodeChef profile");
        addTerminalLine("hackerrank - HackerRank profile");
        addTerminalLine("roadmap    - Engineering direction");
        addTerminalLine("contact    - Contact information");
        addTerminalLine("date       - Current date");
        addTerminalLine("history    - Previous commands");
        addTerminalLine("clear      - Clear terminal");

    }


    /* ABOUT COMMAND */

    function showAbout() {

        addTerminalLine("ABOUT ME", "terminal-green");

        addTerminalLine("Name: Subham Kar");
        addTerminalLine("Education: BCA Student at SOA University (ITER)");
        addTerminalLine("Career direction: Software Development Engineer | Full-Stack Engineering");
        addTerminalLine("Long-term direction: secure applied AI integration");
        addTerminalLine("Goal: Build complete, reliable software products");
        addTerminalLine("Philosophy: Learn. Build. Break. Understand.");

    }


    /* SKILLS COMMAND */

    function showSkills() {

        addTerminalLine("TECHNICAL SKILLS", "terminal-green");

        addTerminalLine("Languages: Java, C, SQL");
        addTerminalLine("Backend: Java, Spring Boot, JDBC, MySQL, REST API foundations");
        addTerminalLine("Full-stack foundations: HTML, CSS, JavaScript, Thymeleaf");
        addTerminalLine("Tools: Git, GitHub, Maven, IntelliJ IDEA, VS Code");
        addTerminalLine("Next on roadmap: React, Docker, secure AI API integration", "terminal-muted");

    }


    /* PROJECTS COMMAND */

    function showProjects() {

        addTerminalLine("PROJECTS", "terminal-green");

        addTerminalLine("1. Students Assembly");

        addTerminalLink(
            "View Live Project",
            "https://students-assembly.onrender.com"
        );

        addTerminalLink(
            "View Source Code",
            "https://github.com/subhamkar-codes/student-management-system"
        );

        addTerminalLine("More projects coming soon.", "terminal-muted");

    }


    /* ROADMAP COMMAND */

    function showRoadmap() {

        addTerminalLine("ENGINEERING DIRECTION", "terminal-green");
        addTerminalLine("1. Foundation: programming, DSA, OOP, SQL, web and software engineering fundamentals.");
        addTerminalLine("2. Full-stack: Java/Spring backend, frontend foundations, React and complete applications.");
        addTerminalLine("3. Applied AI: secure LLM APIs, embeddings, retrieval, RAG and evaluation.");
        addTerminalLine("Roadmap items are learning targets, not claimed current skills.", "terminal-muted");

    }


    /* CONTACT COMMAND */

    function showContact() {

        addTerminalLine("CONTACT INFORMATION", "terminal-green");

        addTerminalLink(
            "Email: karsubham669@gmail.com",
            "mailto:karsubham669@gmail.com"
        );

        addTerminalLink(
            "LinkedIn Profile",
            "https://www.linkedin.com/in/subham-kar-learns2007/"
        );

        addTerminalLink(
            "Instagram",
            "https://www.instagram.com/subham.code/"
        );

    }


    /* HISTORY COMMAND */

    function showHistory() {

        if (terminalHistory.length === 0) {
            addTerminalLine("No command history yet.", "terminal-muted");
            return;
        }

        terminalHistory.forEach((command, index) => {

            addTerminalLine(`${index + 1}. ${command}`);

        });

    }


    /* COMMAND PROCESSOR */

    function executeCommand(command) {

        const normalizedCommand = command.trim().toLowerCase();

        if (!normalizedCommand) {
            return;
        }

        addTerminalLine(
            `visitor@subham:~$ ${command}`,
            "terminal-green"
        );

        switch (normalizedCommand) {

            case "help":
                showHelp();
                break;

            case "about":
                showAbout();
                break;

            case "skills":
                showSkills();
                break;

            case "projects":
                showProjects();
                break;

            case "github":

                addTerminalLine("Opening GitHub profile...");

                addTerminalLink(
                    "GitHub - subhamkar-codes",
                    "https://github.com/subhamkar-codes"
                );

                break;

            case "leetcode":

                addTerminalLine("Opening LeetCode profile...");

                addTerminalLink(
                    "LeetCode - subhamkar-codes",
                    "https://leetcode.com/u/subhamkar-codes/"
                );

                break;

            case "codechef":

                addTerminalLine("Opening CodeChef profile...");

                addTerminalLink(
                    "CodeChef - subham_learns",
                    "https://www.codechef.com/users/subham_learns"
                );

                break;

            case "hackerrank":

                addTerminalLine("Opening HackerRank profile...");

                addTerminalLink(
                    "HackerRank - karsubham669",
                    "https://www.hackerrank.com/profile/karsubham669"
                );

                break;

            case "roadmap":
                showRoadmap();
                break;

            case "contact":
                showContact();
                break;

            case "date":

                addTerminalLine(
                    new Date().toLocaleDateString("en-IN", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric"
                    })
                );

                break;

            case "history":
                showHistory();
                break;

            case "clear":

                terminalOutput.innerHTML = "";

                addTerminalLine(
                    "Terminal cleared.",
                    "terminal-muted"
                );

                break;

            default:

                addTerminalLine(
                    `Command not found: ${command}`,
                    "terminal-error"
                );

                addTerminalLine(
                    "Type 'help' to see available commands.",
                    "terminal-muted"
                );

        }

    }


    /* FORM SUBMISSION */

    terminalForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const command = terminalInput.value.trim();

        if (!command) {
            return;
        }

        terminalHistory.push(command);

        historyIndex = -1;

        executeCommand(command);

        terminalInput.value = "";

    });


    /* COMMAND HISTORY: ARROW UP / DOWN */

    terminalInput.addEventListener("keydown", (event) => {

        if (event.key === "ArrowUp") {

            event.preventDefault();

            if (terminalHistory.length === 0) {
                return;
            }

            if (historyIndex === -1) {
                historyIndex = terminalHistory.length - 1;
            } else if (historyIndex > 0) {
                historyIndex--;
            }

            terminalInput.value = terminalHistory[historyIndex];

        }


        if (event.key === "ArrowDown") {

            event.preventDefault();

            if (historyIndex < 0) {
                return;
            }

            if (historyIndex < terminalHistory.length - 1) {

                historyIndex++;

                terminalInput.value = terminalHistory[historyIndex];

            } else {

                historyIndex = -1;

                terminalInput.value = "";

            }

        }

    });

}
/* =========================================
   7. CUSTOM CURSOR
========================================= */

const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

const hasFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

let mouseX = 0;
let mouseY = 0;

let outlineX = 0;
let outlineY = 0;

let cursorAnimationFrame = null;


if (
    hasFinePointer &&
    !prefersReducedMotion &&
    cursorDot &&
    cursorOutline
) {

    document.body.classList.add("has-custom-cursor");


    /* MOUSE MOVEMENT */

    document.addEventListener("mousemove", (event) => {

        mouseX = event.clientX;
        mouseY = event.clientY;

        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;

        if (!cursorAnimationFrame) {
            cursorAnimationFrame = requestAnimationFrame(
                animateCursor
            );
        }

    });


    /* SMOOTH OUTER RING */

    function animateCursor() {

        outlineX += (mouseX - outlineX) * 0.18;
        outlineY += (mouseY - outlineY) * 0.18;

        cursorOutline.style.left = `${outlineX}px`;
        cursorOutline.style.top = `${outlineY}px`;

        if (
            Math.abs(mouseX - outlineX) > 0.1 ||
            Math.abs(mouseY - outlineY) > 0.1
        ) {

            cursorAnimationFrame = requestAnimationFrame(
                animateCursor
            );

        } else {

            cursorAnimationFrame = null;

        }

    }


    /* HOVER EFFECT */

    const interactiveElements = document.querySelectorAll(
        "a, button, input, textarea, select, .skill-card, " +
        ".project-card, .achievement-card, .education-card"
    );


    interactiveElements.forEach(element => {

        element.addEventListener("mouseenter", () => {

            cursorOutline.classList.add("cursor-hover");

        });

        element.addEventListener("mouseleave", () => {

            cursorOutline.classList.remove("cursor-hover");

        });

    });


    /* CLICK EFFECT */

    document.addEventListener("mousedown", () => {

        cursorOutline.classList.add("cursor-click");

    });

    document.addEventListener("mouseup", () => {

        cursorOutline.classList.remove("cursor-click");

    });


    /* HIDE CURSOR OUTSIDE WINDOW */

    document.addEventListener("mouseleave", () => {

        cursorDot.style.opacity = "0";
        cursorOutline.style.opacity = "0";

    });

    document.addEventListener("mouseenter", () => {

        cursorDot.style.opacity = "1";
        cursorOutline.style.opacity = "1";

    });

}


/* =========================================
   8. MAGNETIC HOVER EFFECT
========================================= */

if (hasFinePointer && !prefersReducedMotion) {

    const magneticElements = document.querySelectorAll(
        ".btn-primary, " +
        ".btn-secondary, " +
        ".nav-github, " +
        ".project-links a, " +
        ".achievement-card a, " +
        ".contact-link, " +
        "#terminal-trigger, " +
        "#back-to-top"
    );


    magneticElements.forEach(element => {

        element.classList.add("magnetic");


        element.addEventListener("mousemove", (event) => {

            const rect = element.getBoundingClientRect();

            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const offsetX = event.clientX - centerX;
            const offsetY = event.clientY - centerY;

            const strength = 0.10;

            element.style.setProperty(
                "--magnetic-x",
                `${offsetX * strength}px`
            );

            element.style.setProperty(
                "--magnetic-y",
                `${offsetY * strength}px`
            );

        });


        element.addEventListener("mouseleave", () => {

            element.style.setProperty("--magnetic-x", "0px");
            element.style.setProperty("--magnetic-y", "0px");

        });

    });

}
/* =========================================
   9. COMMAND PALETTE
========================================= */

const commandPalette = document.getElementById("command-palette");
const commandSearch = document.getElementById("command-search");
const commandList = document.getElementById("command-list");

const commandItems = commandList
    ? Array.from(commandList.querySelectorAll(".command-item"))
    : [];

let selectedCommandIndex = 0;


/* OPEN PALETTE */

function openCommandPalette() {

    if (!commandPalette || !commandSearch) return;

    commandPalette.hidden = false;

    commandSearch.value = "";

    filterCommands("");

    selectedCommandIndex = 0;

    updateSelectedCommand();

    commandSearch.focus();

}


/* CLOSE PALETTE */

function closeCommandPalette() {

    if (!commandPalette) return;

    commandPalette.hidden = true;

}


/* FILTER COMMANDS */

function filterCommands(query) {

    const normalizedQuery = query.toLowerCase().trim();

    let visibleCount = 0;

    commandItems.forEach(item => {

        const matches = item.textContent
            .toLowerCase()
            .includes(normalizedQuery);

        item.hidden = !matches;

        if (matches) visibleCount++;

    });

    selectedCommandIndex = 0;

    updateSelectedCommand();

    return visibleCount;

}


/* GET VISIBLE COMMANDS */

function getVisibleCommands() {

    return commandItems.filter(item => !item.hidden);

}


/* UPDATE SELECTED COMMAND */

function updateSelectedCommand() {

    const visibleCommands = getVisibleCommands();

    commandItems.forEach(item => {
        item.classList.remove("selected");
    });

    if (visibleCommands.length === 0) return;

    if (selectedCommandIndex >= visibleCommands.length) {
        selectedCommandIndex = 0;
    }

    if (selectedCommandIndex < 0) {
        selectedCommandIndex = visibleCommands.length - 1;
    }

    const selectedItem = visibleCommands[selectedCommandIndex];

    selectedItem.classList.add("selected");

    selectedItem.scrollIntoView({
        block: "nearest"
    });

}


/* EXECUTE COMMAND */

function executePaletteCommand(item) {

    if (!item) return;

    const action = item.dataset.action;

    const target = item.dataset.target;

    closeCommandPalette();

    switch (action) {

        case "section": {

            const section = document.getElementById(target);

            if (section) {

                section.scrollIntoView({
                    behavior: prefersReducedMotion ? "auto" : "smooth"
                });

            }

            break;

        }


        case "terminal":

            if (terminalTrigger && developerTerminal) {

                if (developerTerminal.hidden) {
                    terminalTrigger.click();
                }

            }

            break;


        case "resume": {

            const resumeLink = document.createElement("a");

            resumeLink.href = "assets/documents/Subham_Kar_Resume.pdf";
            resumeLink.download = "Subham_Kar_Resume.pdf";

            document.body.appendChild(resumeLink);

            resumeLink.click();

            resumeLink.remove();

            break;

        }


        case "github":

            window.open(
                "https://github.com/subhamkar-codes",
                "_blank",
                "noopener,noreferrer"
            );

            break;


        case "linkedin":

            window.open(
                "https://www.linkedin.com/in/subham-kar-learns2007/",
                "_blank",
                "noopener,noreferrer"
            );

            break;


        case "leetcode":

            window.open(
                "https://leetcode.com/u/subhamkar-codes/",
                "_blank",
                "noopener,noreferrer"
            );

            break;


        case "codechef":

            window.open(
                "https://www.codechef.com/users/subham_learns",
                "_blank",
                "noopener,noreferrer"
            );

            break;


        case "hackerrank":

            window.open(
                "https://www.hackerrank.com/profile/karsubham669",
                "_blank",
                "noopener,noreferrer"
            );

            break;

    }

}


/* SEARCH INPUT */

if (commandSearch) {

    commandSearch.addEventListener("input", () => {

        filterCommands(commandSearch.value);

    });

}


/* KEYBOARD NAVIGATION */

if (commandPalette) {

    commandPalette.addEventListener("keydown", (event) => {

        const visibleCommands = getVisibleCommands();

        if (event.key === "ArrowDown") {

            event.preventDefault();

            selectedCommandIndex++;

            updateSelectedCommand();

        }


        if (event.key === "ArrowUp") {

            event.preventDefault();

            selectedCommandIndex--;

            updateSelectedCommand();

        }


        if (event.key === "Enter") {

            event.preventDefault();

            executePaletteCommand(
                visibleCommands[selectedCommandIndex]
            );

        }


        if (event.key === "Escape") {

            event.preventDefault();

            closeCommandPalette();

        }

    });


    /* CLICK COMMAND */

    commandItems.forEach(item => {

        item.addEventListener("click", () => {

            executePaletteCommand(item);

        });

    });


    /* CLICK OUTSIDE */

    commandPalette.addEventListener("click", (event) => {

        if (event.target === commandPalette) {
            closeCommandPalette();
        }

    });

}


/* GLOBAL SHORTCUT: CTRL + K */

document.addEventListener("keydown", (event) => {

    if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
    ) {

        event.preventDefault();

        if (commandPalette && commandPalette.hidden) {
            openCommandPalette();
        } else {
            closeCommandPalette();
        }

    }

});


/* =========================================
   COMMAND PALETTE COMPLETE
========================================= */


/* =========================================
   10. COPY EMAIL TO CLIPBOARD
========================================= */

const copyEmailButton = document.getElementById("copy-email");

function showToast(message) {

    let toast = document.getElementById("copy-toast");

    if (!toast) {

        toast = document.createElement("div");
        toast.id = "copy-toast";
        toast.className = "copy-toast";

        document.body.appendChild(toast);

    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimeout);

    window.toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);

}

if (copyEmailButton) {

    copyEmailButton.addEventListener("click", async () => {

        const email = "karsubham669@gmail.com";

        try {

            await navigator.clipboard.writeText(email);

            showToast("✓ EMAIL COPIED TO CLIPBOARD");

        } catch (error) {

            showToast("✕ UNABLE TO COPY EMAIL");

        }

    });

}


/* =========================================
   END OF SCRIPT
========================================= */

console.log(
    "SUBHAM PORTFOLIO | JavaScript Loaded Successfully."
);