// Science MCQ Test App

const questions = [
  // Chemistry
  { subject: "Chemistry", text: "Which element shows catenation most effectively?", options: ["Silicon", "Carbon", "Sulphur", "Nitrogen"], answer: 1 },
  { subject: "Chemistry", text: "The general formula of alkanes is:", options: ["CnH2n", "CnH2n+2", "CnH2n–2", "CnH2n+1"], answer: 1 },
  { subject: "Chemistry", text: "Carbon forms strong covalent bonds due to:", options: ["Small size & high electronegativity", "Large size & low electronegativity", "Small size & strong intermolecular forces", "High metallic character"], answer: 0 },
  { subject: "Chemistry", text: "Which is the correct IUPAC name of CH3–CH2–CH2–CH3?", options: ["Propane", "Methane", "Butane", "Pentane"], answer: 2 },
  { subject: "Chemistry", text: "Which statement best explains the tetravalency of carbon?", options: ["Carbon loses 4 electrons easily", "Carbon gains 4 electrons easily", "Carbon shares 4 electrons to attain stability", "Carbon has 4 neutrons"], answer: 2 },
  { subject: "Chemistry", text: "Which is an isomeric pair?", options: ["Ethanol & Methanol", "Butane & Isobutane", "Acetic acid & Ethanoic acid", "Ethane & Ethyne"], answer: 1 },
  { subject: "Chemistry", text: "The compound with formula C2H5OH is classified as:", options: ["Aldehyde", "Alcohol", "Alkene", "Ketone"], answer: 1 },
  { subject: "Chemistry", text: "A saturated hydrocarbon contains:", options: ["Only single bonds", "At least one double bond", "At least one triple bond", "A benzene ring"], answer: 0 },
  { subject: "Chemistry", text: "Unsaturated hydrocarbons undergo:", options: ["Substitution reactions", "Addition reactions", "Neutralization", "Redox reactions"], answer: 1 },
  { subject: "Chemistry", text: "Which compound decolourises bromine water?", options: ["Ethane", "Ethene", "Methane", "Propane"], answer: 1 },
  { subject: "Chemistry", text: "The functional group –COOH represents:", options: ["Alcohol", "Carboxylic acid", "Ketone", "Aldehyde"], answer: 1 },
  { subject: "Chemistry", text: "Which property enables carbon to form millions of compounds?", options: ["Isotopy", "Catenation", "Hydrogen bonding", "Radioactivity"], answer: 1 },
  { subject: "Chemistry", text: "Which gas is evolved when sodium reacts with ethanol?", options: ["CO₂", "H₂", "O₂", "CH₄"], answer: 1 },
  { subject: "Chemistry", text: "Ethanoic acid reacts with ethanol to form ester in presence of:", options: ["NaOH", "Conc. H₂SO₄", "Conc. HCl", "NH₃"], answer: 1 },
  { subject: "Chemistry", text: "Which statement is true for micelles?", options: ["Soap molecules dissolve completely", "Soap molecules form clusters with hydrophobic tails inward", "They increase hardness of water", "They are formed in non-polar solvents"], answer: 1 },
  { subject: "Chemistry", text: "The compound responsible for vinegar smell is:", options: ["Ethanol", "Ethanal", "Ethanoic acid", "Ester"], answer: 2 },
  { subject: "Chemistry", text: "Which compound will have the highest boiling point?", options: ["CH₄", "C₂H₆", "C₄H₁₀", "C₁₀H₂₂"], answer: 3 },
  { subject: "Chemistry", text: "Which is an unsaturated hydrocarbon?", options: ["C₃H₈", "C₂H₆", "C₄H₁₀", "C₂H₄"], answer: 3 },
  { subject: "Chemistry", text: "Which is a correct example of homologous series?", options: ["CH₄, C₂H₆, C₂H₂", "C₂H₅OH, CH₃COOH", "CH₃OH, C₂H₅OH, C₃H₇OH", "CH₄, CO₂, H₂O"], answer: 2 },
  { subject: "Chemistry", text: "In hard water, soap forms:", options: ["Micelles", "Scum", "Foam", "Acid"], answer: 1 },

  // Biology
  { subject: "Biology", text: "The functional unit of the kidney is:", options: ["Neuron", "Nephron", "Alveoli", "Villi"], answer: 1 },
  { subject: "Biology", text: "Xylem transports:", options: ["Food", "Water & minerals", "Hormones", "Oxygen"], answer: 1 },
  { subject: "Biology", text: "Which component of blood helps in clotting?", options: ["RBCs", "WBCs", "Platelets", "Plasma"], answer: 2 },
  { subject: "Biology", text: "Which structure prevents backflow of blood?", options: ["Capillaries", "Valves", "Auricles", "Ventricles"], answer: 1 },
  { subject: "Biology", text: "Transpiration pull is responsible for:", options: ["Food transport", "Water ascent in tall plants", "Respiration in leaves", "Nitrogen fixation"], answer: 1 },
  { subject: "Biology", text: "Which process converts nitrogen into usable forms in soil?", options: ["Decomposition", "Nitrification", "Transpiration", "Excretion"], answer: 1 },
  { subject: "Biology", text: "Which waste product is excreted by lungs?", options: ["Urea", "CO₂", "Ammonia", "Salts"], answer: 1 },
  { subject: "Biology", text: "Which part of a plant transports prepared food?", options: ["Xylem", "Phloem", "Stomata", "Cortex"], answer: 1 },
  { subject: "Biology", text: "Ultrafiltration occurs in:", options: ["Loop of Henle", "Bowman’s capsule", "Ureter", "Urethra"], answer: 1 },
  { subject: "Biology", text: "Which organism is at the top of most food chains?", options: ["Producers", "Herbivores", "Carnivores", "Decomposers"], answer: 2 },
  { subject: "Biology", text: "Biological magnification refers to:", options: ["Increase in population", "Increase in pollutant concentration in higher trophic levels", "Faster reproduction", "Greater photosynthesis"], answer: 1 },
  { subject: "Biology", text: "Which part of nephron reabsorbs water?", options: ["Collecting duct", "Glomerulus", "Bowman’s capsule", "Renal artery"], answer: 0 },
  { subject: "Biology", text: "Arteries carry blood:", options: ["Always deoxygenated", "Always toward heart", "Always away from heart", "Only in lungs"], answer: 2 },
  { subject: "Biology", text: "Which waste product is most toxic?", options: ["Urea", "Uric acid", "Ammonia", "CO₂"], answer: 2 },
  { subject: "Biology", text: "Ecological pyramids are always upright for:", options: ["Numbers", "Biomass", "Energy", "All of these"], answer: 2 },
  { subject: "Biology", text: "Stomata help in:", options: ["Respiration only", "Transpiration only", "Gas exchange & transpiration", "Food conduction"], answer: 2 },
  { subject: "Biology", text: "Dialysis is needed when:", options: ["Lungs fail", "Heart weakens", "Kidneys fail to filter waste", "Liver infection"], answer: 2 },
  { subject: "Biology", text: "Which organism decomposes dead organisms?", options: ["Fungi & bacteria", "Viruses", "Algae", "Plants"], answer: 0 },
  { subject: "Biology", text: "Which statement is correct about food chains?", options: ["Start with consumers", "Always two steps", "Begin with producers", "End with herbivores"], answer: 2 },
  { subject: "Biology", text: "Water is pulled upward in plants mainly because of:", options: ["Root pressure", "Capillary action", "Transpiration pull", "Diffusion"], answer: 2 },

  // Physics
  { subject: "Physics", text: "The mirror that converges light is:", options: ["Convex mirror", "Plane mirror", "Concave mirror", "Cylindrical mirror"], answer: 2 },
  { subject: "Physics", text: "The speed of light is maximum in:", options: ["Glass", "Air", "Water", "Diamond"], answer: 1 },
  { subject: "Physics", text: "A real inverted image is formed when an object is placed between C and F of a concave mirror. The image forms:", options: ["Behind mirror", "At focus", "Between F and C", "Beyond C"], answer: 3 },
  { subject: "Physics", text: "The refractive index of a medium is ratio of:", options: ["Speed of light in medium / speed in air", "Speed in vacuum / speed in medium", "Speed in medium / speed in vacuum", "Frequency / wavelength"], answer: 1 },
  { subject: "Physics", text: "In refraction, which quantity remains unchanged?", options: ["Speed", "Wavelength", "Frequency", "Direction"], answer: 2 },
  { subject: "Physics", text: "Which lens can correct myopia?", options: ["Convex lens", "Concave lens", "Cylindrical lens", "Bifocal lens"], answer: 1 },
  { subject: "Physics", text: "The focal length of a concave mirror is 20 cm. Its radius of curvature is:", options: ["10 cm", "20 cm", "30 cm", "40 cm"], answer: 3 },
  { subject: "Physics", text: "A ray passing through the centre of curvature of a concave mirror:", options: ["Reflects back along same path", "Passes through focus", "Emerges parallel", "Diverges"], answer: 0 },
  { subject: "Physics", text: "Mirage occurs due to:", options: ["Reflection", "Refraction through layers of air", "Scattering", "Diffraction"], answer: 1 },
  { subject: "Physics", text: "Convex mirror forms images that are always:", options: ["Real & inverted", "Real & erect", "Virtual & erect", "Virtual & inverted"], answer: 2 },
  { subject: "Physics", text: "If refractive index increases, the speed of light:", options: ["Increases", "Decreases", "Becomes zero", "Unchanged"], answer: 1 },
  { subject: "Physics", text: "A diverging lens is:", options: ["Concave lens", "Convex mirror", "Convex lens", "Plane mirror"], answer: 0 },
  { subject: "Physics", text: "Which ray diagram rule is incorrect for convex lens?", options: ["Ray parallel → passes through F", "Ray through F → emerges parallel", "Ray through centre → bends sharply", "Ray through centre → undeviated"], answer: 2 },
  { subject: "Physics", text: "The power of a lens depends on:", options: ["Colour of lens", "Focal length", "Shape of object", "Medium only"], answer: 1 },
  { subject: "Physics", text: "If image distance is +30 cm and object distance is –15 cm, the lens is:", options: ["Concave", "Convex", "Plane", "None"], answer: 1 },
  { subject: "Physics", text: "Total internal reflection occurs when:", options: ["Light goes from denser to rarer medium at angle > critical angle", "Light goes from rarer to denser", "At 0° incidence", "When frequency changes"], answer: 0 },
  { subject: "Physics", text: "The magnification of a mirror is +1. It means the image is:", options: ["Real & inverted", "Virtual & reduced", "Virtual & same size", "Real & enlarged"], answer: 2 },
  { subject: "Physics", text: "Lens formula is:", options: ["1/f = 1/u + 1/v", "1/f = 1/u – 1/v", "f = u + v", "f = uv"], answer: 0 },
  { subject: "Physics", text: "Concave mirror is used in:", options: ["Rear-view mirrors", "Street lights", "Solar cookers", "Spectacles"], answer: 2 },
  { subject: "Physics", text: "When light travels from denser to rarer medium:", options: ["Bends towards normal", "Bends away from normal", "No bending", "Speed decreases"], answer: 1 },
];

let userName = "";
let userAnswers = [];
let current = 0;

const app = document.getElementById("app");

function renderNameForm() {
  app.innerHTML = `
    <h1>Science MCQ Test</h1>
    <form id="nameForm">
      <label for="name">Enter your name:</label><br>
      <input type="text" id="name" name="name" required style="padding:8px; margin:16px 0; width:80%"><br>
      <button type="submit">Start Test</button>
    </form>
  `;
  document.getElementById("nameForm").onsubmit = function(e) {
    e.preventDefault();
    userName = document.getElementById("name").value.trim();
    if (userName) {
      current = 0;
      userAnswers = [];
      renderQuestion();
    }
  };
}

function renderQuestion() {
  const q = questions[current];
  app.innerHTML = `
    <h2>Question ${current + 1} of ${questions.length}</h2>
    <h3>${q.subject}</h3>
    <div style="margin: 12px 0 24px 0; font-size:1.1rem;">${q.text}</div>
    <div class="options">
      ${q.options.map((opt, i) => `
        <label class="option${userAnswers[current] === i ? ' selected' : ''}">
          <input type="radio" name="option" value="${i}" ${userAnswers[current] === i ? 'checked' : ''}>
          ${opt}
        </label>
      `).join('')}
    </div>
    <button id="nextBtn" ${typeof userAnswers[current] === 'undefined' ? 'disabled' : ''}>${current === questions.length - 1 ? 'Finish' : 'Next'}</button>
  `;
  document.querySelectorAll('input[name="option"]').forEach(input => {
    input.onchange = function() {
      userAnswers[current] = parseInt(this.value);
      renderQuestion();
    };
  });
  document.getElementById("nextBtn").onclick = function() {
    if (typeof userAnswers[current] !== 'undefined') {
      if (current < questions.length - 1) {
        current++;
        renderQuestion();
      } else {
        renderResults();
      }
    }
  };
}

function renderResults() {
  // Calculate score by subject
  const subjects = {};
  let totalScore = 0;
  questions.forEach((q, i) => {
    if (!subjects[q.subject]) subjects[q.subject] = { total: 0, correct: 0, details: [] };
    subjects[q.subject].total++;
    const correct = userAnswers[i] === q.answer;
    if (correct) totalScore++;
    if (correct) subjects[q.subject].correct++;
    subjects[q.subject].details.push({
      question: q.text,
      user: typeof userAnswers[i] === 'number' ? q.options[userAnswers[i]] : 'No answer',
      correct: q.options[q.answer],
      isCorrect: correct
    });
  });
  app.innerHTML = `
    <h2>Results for ${userName}</h2>
    <div class="score">Total Score: ${totalScore} / ${questions.length}</div>
    ${Object.keys(subjects).map(subj => `
      <h3>${subj}</h3>
      <div>Score: ${subjects[subj].correct} / ${subjects[subj].total}</div>
      <table class="result-table">
        <tr><th>Question</th><th>Your Answer</th><th>Correct Answer</th><th>Result</th></tr>
        ${subjects[subj].details.map(d => `
          <tr>
            <td>${d.question}</td>
            <td>${d.user}</td>
            <td>${d.correct}</td>
            <td>${d.isCorrect ? '✔️' : '❌'}</td>
          </tr>
        `).join('')}
      </table>
    `).join('')}
    <button onclick="location.reload()">Restart</button>
  `;
}

// Start the app
renderNameForm();
