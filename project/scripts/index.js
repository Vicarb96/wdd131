document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.querySelector("#menu-button");
    const primaryNav = document.querySelector("#primary-nav");

    if (menuButton && primaryNav) {
        menuButton.addEventListener("click", () => {
            primaryNav.classList.toggle("open");
            const isExpanded = primaryNav.classList.contains("open");
            menuButton.setAttribute("aria-expanded", isExpanded);
            menuButton.innerHTML = isExpanded ? "&times;" : "&#9776;";
        });
    }

    const currentYearSpan = document.querySelector("#currentyear");
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    const lastModifiedPara = document.querySelector("#lastModified");
    if (lastModifiedPara) {
        lastModifiedPara.textContent = `Last Modification: ${document.lastModified}`;
    }
});

const STORAGE_KEY = "medinterpret_saved_terms";

function getSaveTerm() {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (!savedData) {
        return [];
    }
    return JSON.parse(savedData);
}

function saveTermsToStore(termsList) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(termsList));
}

function renderSavedTerms(termsList) {
    const listContainer = document.querySelector("#saved-terms-list");
    const countSpan = document.querySelector("#saved-count");

    if (countSpan) {
        countSpan.textContent = `${termsList.length}`;
    }

    if (!listContainer) return;

    if (termsList.length === 0) {
        listContainer.innerHTML = `<p class="empty-saved">No custom terms saved yet.</p>`;
        return;
    }

    const itemsHTML = termsList.map((item) => `
        <article class="saved-term-item">
            <span class="saved-specialty">${item.specialty}</span>
            <h4>${item.term} - <span>${item.spanish}</span></h4>
            ${item.definitions ? `<p class="saved-definitions"><strong>Definition:</strong> ${item.definitions}</p>` : ""}
        </article>
    `).join("");

    listContainer.innerHTML = itemsHTML;
}

const form = document.querySelector("#term-form");
const feedback = document.querySelector("#form-feedback");

renderSavedTerms(getSaveTerm());

if (form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const englishInput = document.querySelector("#english-term");
        const spanishInput = document.querySelector("#spanish-term");
        const specialtySelect = document.querySelector("#specialty");
        const definitionsInput = document.querySelector("#definition");

        const english = englishInput.value.trim();
        const spanish = spanishInput.value.trim();
        const specialty = specialtySelect.value;
        const definitions = definitionsInput.value.trim();

        if (!english || !spanish || !specialty) {
            if (feedback) {
                feedback.innerHTML = `<p class="error">Please fill in all required fields.</p>`;
            }
            return;
        }

        const newTerm = { term: english, spanish, specialty, definitions };
        const currentTerms = getSaveTerm();
        currentTerms.unshift(newTerm);
        saveTermsToStore(currentTerms);
        renderSavedTerms(currentTerms);
        form.reset();

        if (feedback) {
            feedback.innerHTML = `<p class="feedback-success">Saved "<strong>${english}</strong>" (${specialty}) to local storage.</p>`;
        }
    });
}