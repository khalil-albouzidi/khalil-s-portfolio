// Afficher l'annee actuelle dans le pied de page.
let yearElements = document.getElementsByClassName("year");
for (let i = 0; i < yearElements.length; i++) {
    yearElements[i].textContent = new Date().getFullYear();
}

// Menu deroulant : il fonctionne uniquement sur les petits ecrans.
let menuButton = document.getElementById("menu-button");
let mainMenu = document.getElementById("main-menu");

if (menuButton != null && mainMenu != null) {
    menuButton.addEventListener("click", function () {
        mainMenu.classList.toggle("show");

        if (mainMenu.classList.contains("show")) {
            menuButton.setAttribute("aria-expanded", "true");
        } else {
            menuButton.setAttribute("aria-expanded", "false");
        }
    });

    let menuLinks = mainMenu.getElementsByTagName("a");
    for (let i = 0; i < menuLinks.length; i++) {
        menuLinks[i].addEventListener("click", function () {
            mainMenu.classList.remove("show");
            menuButton.setAttribute("aria-expanded", "false");
        });
    }
}

let themeButton = document.getElementById("theme-button");

function updateThemeButton() {
    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀ Light mode";
        themeButton.setAttribute("aria-label", "Activer le mode clair");
    } else {
        themeButton.textContent = "☾ Dark mode";
        themeButton.setAttribute("aria-label", "Activer le mode sombre");
    }
}

if (localStorage.getItem("portfolio-theme") == "dark") {
    document.body.classList.add("dark-mode");
}

if (themeButton != null) {
    updateThemeButton();

    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("portfolio-theme", "dark");
        } else {
            localStorage.setItem("portfolio-theme", "light");
        }

        updateThemeButton();
    });
}

// Accordéon du parcours : une seule description ouverte à la fois.
let timelineButtons = document.getElementsByClassName("timeline-button");
for (let i = 0; i < timelineButtons.length; i++) {
    timelineButtons[i].addEventListener("click", function () {
        let descriptions = document.getElementsByClassName("timeline-description");
        let description = this.nextElementSibling;
        let wasOpen = description.hidden == false;

        for (let j = 0; j < descriptions.length; j++) {
            descriptions[j].hidden = true;
            timelineButtons[j].getElementsByTagName("span")[0].textContent = "+";
        }

        if (wasOpen == false) {
            description.hidden = false;
            this.getElementsByTagName("span")[0].textContent = "−";
        }
    });
}

let form = document.getElementById("contact-form");
if (form != null) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let nom = document.getElementById("nom").value.trim();
        let prenom = document.getElementById("prenom").value.trim();
        let email = document.getElementById("email").value.trim();
        let objet = document.getElementById("objet").value;
        let message = document.getElementById("message").value.trim();

        document.getElementById("nom-error").textContent = "";
        document.getElementById("prenom-error").textContent = "";
        document.getElementById("email-error").textContent = "";
        document.getElementById("objet-error").textContent = "";
        document.getElementById("message-error").textContent = "";
        document.getElementById("success-message").textContent = "";

        let formIsValid = true;

        if (nom == "") {
            document.getElementById("nom-error").textContent = "Veuillez saisir votre nom.";
            formIsValid = false;
        }
        if (prenom == "") {
            document.getElementById("prenom-error").textContent = "Veuillez saisir votre prénom.";
            formIsValid = false;
        }
        if (email == "") {
            document.getElementById("email-error").textContent = "Veuillez saisir votre email.";
            formIsValid = false;
        } else {
            let positionA = email.indexOf("@");
            let positionPoint = email.lastIndexOf(".");
            if (positionA < 1 || positionPoint < positionA + 2 || positionPoint == email.length - 1) {
                document.getElementById("email-error").textContent = "Veuillez saisir un email valide.";
                formIsValid = false;
            }
        }
        if (objet == "") {
            document.getElementById("objet-error").textContent = "Veuillez choisir un objet.";
            formIsValid = false;
        }
        if (message == "") {
            document.getElementById("message-error").textContent = "Veuillez saisir votre message.";
            formIsValid = false;
        } else if (message.length < 20) {
            document.getElementById("message-error").textContent = "Le message doit contenir au moins 20 caractères.";
            formIsValid = false;
        }

        if (formIsValid == true) {
            document.getElementById("success-message").textContent = "Votre formulaire a été validé avec succès !";
            form.reset();
        }
    });
}
