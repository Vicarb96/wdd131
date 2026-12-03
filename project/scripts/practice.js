const practiceScenarios = [
    {
        id: 1,
        specialty: "Cardiology",
        situation: "Patient reports chest tightness while walking up stairs.",
        promptEn: "Does the pain radiate to your arm, jaw, or back, and how long does it last?",
        promptEs: "¿El dolor se irradia hacia el brazo, la mandíbula o la espalda, y cuánto dura?",
        tip: "Keep the question concise and ask for exact onset and duration without adding clinical advice."
    },
    {
        id: 2,
        specialty: "Pediatrics",
        situation: "Parent brings an infant with fever and fussiness.",
        promptEn: "How many wet diapers has the baby had in the last 12 hours, and is the baby taking fluids?",
        promptEs: "¿Cuántos pañales mojados ha tenido el bebé en las últimas 12 horas y está tolerando líquidos?",
        tip: "Clarify exact time frames (like 12 or 24 hours) so the provider gets accurate hydration details."
    },
    {
        id: 3,
        specialty: "Emergency",
        situation: "Triage intake after a sudden fainting episode.",
        promptEn: "Did you feel dizzy before passing out, and did anyone witness you fall?",
        promptEs: "¿Sintió mareos antes de desmayarse y alguien presenció la caída?",
        tip: "Use clear, direct language and confirm whether there was any head impact or loss of awareness."
    },
    {
        id: 4,
        specialty: "OBGYN",
        situation: "Pregnant patient calling about abdominal cramping.",
        promptEn: "Are the contractions coming at regular intervals, and have you had any bleeding or fluid leakage?",
        promptEs: "¿Las contracciones vienen a intervalos regulares y ha tenido sangrado o salida de líquido?",
        tip: "Ask one clear question at a time so the patient can answer both parts accurately."
    }
];

function displayScenarios(list) {
    const container = document.querySelector("#practice-list");
    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = `<p>No scenarios available for this specialty.</p>`;
        return;
    }

    const html = list.map((item) => `
        <article class="scenario-card">
            <span class="specialty-badge">${item.specialty}</span>
            <h2>${item.situation}</h2>
            <p class="phrase-en"><strong>EN:</strong> ${item.promptEn}</p>
            <p class="phrase-es"><strong>ES:</strong> ${item.promptEs}</p>
            <button type="button" class="toggle-tip-btn" aria-expanded="false">Show Interpreter Tip</button>
            <p class="interpreter-tip hidden"><strong>Tip:</strong> ${item.tip}</p>
        </article>
    `).join("");

    container.innerHTML = html;

    const tipButtons = container.querySelectorAll(".toggle-tip-btn");
    tipButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const tipPara = btn.nextElementSibling;
            if (!tipPara) return;

            const isHidden = tipPara.classList.toggle("hidden");
            const expanded = !isHidden;
            btn.setAttribute("aria-expanded", `${expanded}`);
            btn.textContent = expanded ? "Hide Interpreter Tip" : "Show Interpreter Tip";
        });
    });
}

function setupPracticePage() {
    const buttons = document.querySelectorAll(".filter-button");
    displayScenarios(practiceScenarios);

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const selected = (btn.dataset.specialty || "all").trim().toLowerCase();
            if (selected === "all") {
                displayScenarios(practiceScenarios);
            } else {
                const filtered = practiceScenarios.filter(
                    (s) => s.specialty.trim().toLowerCase() === selected
                );
                displayScenarios(filtered);
            }
        });
    });
}

document.addEventListener("DOMContentLoaded", setupPracticePage);