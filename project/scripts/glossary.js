const medicalTerms = [
    {
        id: 1,
        english: "Shortness of breath",
        spanish: "Falta de aire",
        specialty: "Cardiology",
        description: "A condition where a person feels they cannot get enough air into their lungs."
    },
    {
        id: 2,
        english: "Chest pain",
        spanish: "Dolor en el pecho",
        specialty: "Cardiology",
        description: "Discomfort or pain that a person feels in the chest area, which can be a symptom of various conditions."
    },
    {
        id: 3,
        english: "Arrhythmia",
        spanish: "Arritmia",
        specialty: "Cardiology",
        description: "An irregular heartbeat that can be too fast, too slow, or unpredictable."
    },
    {
        id: 4,
        english: "Heart attack",
        spanish: "Ataque cardíaco",
        specialty: "Cardiology",
        description: "A condition that occurs when the flow of blood to the heart is blocked, usually by a blood clot."
    },
    {
        id: 5,
        english: "breast pump",
        spanish: "extractor de leche",
        specialty: "Pediatrics",
        description: "A device used to extract milk from the breasts of nursing mothers."
    },
    {
        id: 6,
        english: "breastfeeding",
        spanish: "lactancia materna",
        specialty: "Pediatrics",
        description: "The act of feeding a baby with milk directly from the mother's breast."
    },
    {
        id: 7,
        english: "bottle feeding",
        spanish: "alimentación con biberón",
        specialty: "Pediatrics",
        description: "The act of feeding a baby with milk from a bottle."
    },
    {
        id: 8,
        english: "colic",
        spanish: "cólico",
        specialty: "Pediatrics",
        description: "A condition in infants characterized by frequent, prolonged, and intense crying or fussiness."
    },
    {
        id: 9,
        english: "heavy bleeding",
        spanish: "sangrado abundante",
        specialty: "OBGYN",
        description: "Excessive bleeding, often referring to menstrual bleeding that is heavier than normal."
    },
    {
        id: 10,
        english: "Due date",
        spanish: "Fecha de parto",
        specialty: "OBGYN",
        description: "The estimated date when a pregnant woman is expected to give birth."
    },
    {
        id: 11,
        english: "Miscarriage",
        spanish: "Aborto espontáneo",
        specialty: "OBGYN",
        description: "The spontaneous loss of a pregnancy before the fetus can survive outside the womb."   
    },
    {
        id: 12,
        english: "Pap smear",
        spanish: "Prueba de Papanicolaou",
        specialty: "OBGYN",
        description: "A screening procedure for cervical cancer that involves collecting cells from the cervix."
    },
    {
        id: 13,
        english: "Loss of consciousness",
        spanish: "Pérdida de conciencia",
        specialty: "Emergency",
        description: "A temporary loss of awareness and responsiveness to the environment."
    },
    {
        id: 14,
        english: "Severe bleeding",
        spanish: "Sangrado severo",
        specialty: "Emergency",
        description: "Excessive bleeding that can be life-threatening and requires immediate medical attention."
    },
    {
        id: 15,
        english: "Fracture",
        spanish: "Fractura",
        specialty: "Emergency",
        description: "A break in the continuity of a bone, which can be caused by trauma or medical conditions."
    },
    {
        id: 16,
        english: "Burn",
        spanish: "Quemadura",
        specialty: "Emergency",
        description: "An injury to the skin or other tissues caused by heat, chemicals, electricity, or radiation."
    }
];

function displayTerms(termsArray) {
    const glossaryContainer = document.querySelector("#glossary-list");
    if (!glossaryContainer) return;

    if (termsArray.length === 0) {
        glossaryContainer.innerHTML = `<p>No terms found.</p>`;
        return;
    }

    const cardsHTML = termsArray.map((term) => `
        <article class="term-card">
            <span class="specialty-badge">${term.specialty}</span>
            <h3>${term.english}</h3>
            <p class="spanish-term"><strong>Spanish:</strong> ${term.spanish}</p>
            <p class="context-note"><strong>Description:</strong> ${term.description}</p>
        </article>
    `).join("");

    glossaryContainer.innerHTML = cardsHTML;
}

function filterTermsBySpecialty(specialty) {
    if (specialty === "All") {
        displayTerms(medicalTerms);
    } else {
        const filteredTerms = medicalTerms.filter(term => term.specialty === specialty);
        displayTerms(filteredTerms);
    }
}

function setupGlossaryFilters() {
    const filterButtons = document.querySelectorAll(".filter-button");
    const searchInput = document.querySelector("#search-term");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            const selectedSpecialty = button.dataset.specialty;
            filterTermsBySpecialty(selectedSpecialty);
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            const query = searchInput.value.trim().toLowerCase();
            if (query === "") {
                displayTerms(medicalTerms);
            } else {
                const matches = medicalTerms.filter(term =>
                    term.english.toLowerCase().includes(query) ||
                    term.spanish.toLowerCase().includes(query) ||
                    term.specialty.toLowerCase().includes(query) ||
                    term.description.toLowerCase().includes(query)
                );
                displayTerms(matches);
            }
        });
    }
}

displayTerms(medicalTerms);
setupGlossaryFilters();