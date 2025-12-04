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
<<<<<<< HEAD
=======

  // History Questions (1-25)
  { subject: "History", text: "The Non-Cooperation Movement was launched in which year?", options: ["1919", "1920", "1922", "1930"], answer: 1 },
  { subject: "History", text: "Who wrote Hind Swaraj?", options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Subhash Bose", "Bal Gangadhar Tilak"], answer: 0 },
  { subject: "History", text: "The Rowlatt Act aimed to __________.", options: ["Introduce reforms", "Detain political prisoners without trial", "Provide self-rule", "Reduce taxes"], answer: 1 },
  { subject: "History", text: "Jallianwala Bagh massacre took place in:", options: ["Amritsar", "Lahore", "Delhi", "Lucknow"], answer: 0 },
  { subject: "History", text: "The Khilafat Movement was started to support which country?", options: ["Iran", "Iraq", "Turkey", "Egypt"], answer: 2 },
  { subject: "History", text: "The Civil Disobedience Movement began with the:", options: ["Quit India call", "Swadeshi movement", "Dandi March", "Lucknow Pact"], answer: 2 },
  { subject: "History", text: "The Salt March covered a distance of approximately:", options: ["240 miles", "390 km", "200 miles", "Both a & b"], answer: 3 },
  { subject: "History", text: "The Simon Commission was boycotted because:", options: ["It did not include Indians", "It increased taxes", "It arrested leaders", "None"], answer: 0 },
  { subject: "History", text: "Who led the industrial workers' movement in Bombay during Non-Cooperation?", options: ["J. L. Nehru", "C. R. Das", "B. P. Wadia", "Abdul Ghaffar Khan"], answer: 2 },
  { subject: "History", text: "Gandhi called off the Non-Cooperation Movement due to:", options: ["Chauri Chaura incident", "Simon boycott", "Communal riots", "Jallianwala Bagh"], answer: 0 },
  { subject: "History", text: "Which of the following was a reason for the Great Depression?", options: ["Low agricultural production", "Overproduction", "High industrialization", "None"], answer: 1 },
  { subject: "History", text: "Indentured labour was mainly employed in:", options: ["Europe", "China", "Plantations in colonies", "American industries"], answer: 2 },
  { subject: "History", text: "The first world war led to:", options: ["Growth of local industries in India", "Decline of nationalism", "Expansion of British rule", "None"], answer: 0 },
  { subject: "History", text: "Who described indentured labour as \"a new system of slavery\"?", options: ["Gandhi", "Nehru", "Naoroji", "Gokhale"], answer: 0 },
  { subject: "History", text: "The Bretton Woods system was introduced in:", options: ["1919", "1944", "1950", "1960"], answer: 1 },
  { subject: "History", text: "The IMF was set up to:", options: ["Finance wars", "Regulate international currency", "Provide employment", "Control global trade"], answer: 1 },
  { subject: "History", text: "The Dandi March was from Sabarmati Ashram to:", options: ["Surat", "Dandi", "Porbandar", "Mumbai"], answer: 1 },
  { subject: "History", text: "The idea of Satyagraha emphasized:", options: ["Violent resistance", "Passive resistance", "Truth and non-violence", "Military protest"], answer: 2 },
  { subject: "History", text: "Which class joined CDM first?", options: ["Industrialists", "Peasants", "Students", "Workers"], answer: 1 },
  { subject: "History", text: "Which region participated in CDM due to forest laws?", options: ["Andhra", "Odisha", "Madras", "Central Provinces"], answer: 3 },
  { subject: "History", text: "The All India Congress session that approved CDM was held at:", options: ["Lahore", "Karachi", "Nagpur", "Calcutta"], answer: 1 },
  { subject: "History", text: "During the First World War, which country became a creditor nation?", options: ["Britain", "USA", "Germany", "France"], answer: 1 },
  { subject: "History", text: "The invention which boosted trade in the 19th century:", options: ["Steam engine", "Computer", "Airplane", "Internet"], answer: 0 },
  { subject: "History", text: "Before colonization, which country was a major textile exporter?", options: ["Japan", "India", "USA", "Germany"], answer: 1 },
  { subject: "History", text: "Which movement marked the first mass participation of women?", options: ["NCM", "CDM", "Quit India", "Swadeshi"], answer: 1 },

  // Geography Questions (26-50)
  { subject: "Geography", text: "Resources that can be renewed are called:", options: ["Abiotic", "Non-renewable", "Renewable", "Stock"], answer: 2 },
  { subject: "Geography", text: "Soil formed by rivers is called:", options: ["Black soil", "Alluvial soil", "Red soil", "Laterite soil"], answer: 1 },
  { subject: "Geography", text: "Which soil is suitable for cotton?", options: ["Black soil", "Red soil", "Alluvial", "Arid"], answer: 0 },
  { subject: "Geography", text: "Laterite soil forms in:", options: ["Dry areas", "Heavy rainfall areas", "Snow areas", "River basins"], answer: 1 },
  { subject: "Geography", text: "The largest producer of manganese in India:", options: ["Odisha", "MP", "Karnataka", "Jharkhand"], answer: 0 },
  { subject: "Geography", text: "Petroleum is found mainly in:", options: ["Assam", "Gujarat", "Mumbai High", "All"], answer: 3 },
  { subject: "Geography", text: "The cleanest fuel is:", options: ["Coal", "Diesel", "LPG", "Kerosene"], answer: 2 },
  { subject: "Geography", text: "A non-metallic mineral:", options: ["Gold", "Coal", "Iron", "Copper"], answer: 1 },
  { subject: "Geography", text: "The automobile industry is a:", options: ["Cottage industry", "Basic industry", "Footloose industry", "Large-scale industry"], answer: 3 },
  { subject: "Geography", text: "The first modern cotton mill was set up in:", options: ["Kolkata", "Mumbai", "Ahmedabad", "Surat"], answer: 1 },
  { subject: "Geography", text: "The Chotanagpur plateau is famous for:", options: ["Agriculture", "Minerals", "Fishing", "Tourism"], answer: 1 },
  { subject: "Geography", text: "Aluminum is extracted from:", options: ["Hematite", "Bauxite", "Magnetite", "Chalcopyrite"], answer: 1 },
  { subject: "Geography", text: "Main raw material for iron & steel industry:", options: ["Coal", "Limestone", "Iron ore", "All"], answer: 3 },
  { subject: "Geography", text: "Which industry is called \"sunrise industry\"?", options: ["IT industry", "Textile", "Jute", "Iron and steel"], answer: 0 },
  { subject: "Geography", text: "National Highway 44 connects:", options: ["Kashmir–Kanyakumari", "Delhi–Kolkata", "Jaipur–Agra", "Mumbai–Bengaluru"], answer: 0 },
  { subject: "Geography", text: "The busiest port in India:", options: ["Chennai", "Mumbai", "Kolkata", "Kandla"], answer: 1 },
  { subject: "Geography", text: "The oldest artificial port in India is:", options: ["Tuticorin", "Mumbai", "Chennai", "Visakhapatnam"], answer: 2 },
  { subject: "Geography", text: "The lifeline of India's economy:", options: ["Industries", "Transport system", "Agriculture", "Minerals"], answer: 1 },
  { subject: "Geography", text: "Which energy resource is exhaustible?", options: ["Solar", "Wind", "Natural gas", "Water"], answer: 2 },
  { subject: "Geography", text: "The largest producer of wind energy:", options: ["Rajasthan", "Gujarat", "Tamil Nadu", "Maharashtra"], answer: 2 },
  { subject: "Geography", text: "Iron ore with highest iron content:", options: ["Magnetite", "Hematite", "Limonite", "Siderite"], answer: 0 },
  { subject: "Geography", text: "Red soil is rich in:", options: ["Iron", "Humus", "Lime", "Phosphorus"], answer: 0 },
  { subject: "Geography", text: "The Golden Quadrilateral does NOT connect:", options: ["Delhi", "Kolkata", "Bengaluru", "Chennai"], answer: 2 },
  { subject: "Geography", text: "Airways are important because:", options: ["Cheapest", "Fastest", "Good for heavy goods", "None"], answer: 1 },
  { subject: "Geography", text: "Jute mills are concentrated in:", options: ["Tamil Nadu", "Gujarat", "West Bengal", "Odisha"], answer: 2 },
  // Economics Questions (76-100)
  { subject: "Economics", text: "Per capita income =", options: ["Total income × Population", "Total income ÷ Population", "Population ÷ Income", "None"], answer: 1 },
  { subject: "Economics", text: "HDI stands for:", options: ["Human Development Index", "Human Data Indicator", "High Development Institute", "None"], answer: 0 },
  { subject: "Economics", text: "Money is accepted because:", options: ["It has no value", "No guarantee", "It is authorized by govt", "People fear it"], answer: 2 },
  { subject: "Economics", text: "Which is NOT a component of HDI?", options: ["Health", "Education", "Per capita income", "Military strength"], answer: 3 },
  { subject: "Economics", text: "Credit refers to:", options: ["Depositing money", "Giving or receiving loans", "Paying taxes", "Investment only"], answer: 1 },
  { subject: "Economics", text: "The main source of credit for rural households is:", options: ["Banks", "Moneylenders", "Cooperatives", "SHGs"], answer: 1 },
  { subject: "Economics", text: "Which is a formal source of credit?", options: ["Traders", "Banks", "Relatives", "Moneylenders"], answer: 1 },
  { subject: "Economics", text: "Informal lenders charge:", options: ["High interest", "Low interest", "No interest", "Subsidy"], answer: 0 },
  { subject: "Economics", text: "Development is:", options: ["Same for all", "Different for different people", "Only income-based", "Only economic"], answer: 1 },
  { subject: "Economics", text: "Literacy rate indicates:", options: ["Economic progress", "Educational level", "Industrial growth", "Military strength"], answer: 1 },
  { subject: "Economics", text: "A characteristic of money:", options: ["Perishable", "Medium of exchange", "Difficult to carry", "Useless"], answer: 1 },
  { subject: "Economics", text: "Collateral is:", options: ["Profit", "Deposit requirement", "Security against loan", "Interest"], answer: 2 },
  { subject: "Economics", text: "Higher income means:", options: ["Higher development", "Always higher happiness", "Only economic growth", "Not necessarily development"], answer: 3 },
  { subject: "Economics", text: "SHGs mainly help:", options: ["Industrialists", "Farmers", "Women", "Teachers"], answer: 2 },
  { subject: "Economics", text: "Bank loans require:", options: ["No documents", "Collateral", "High interest", "None"], answer: 1 },
  { subject: "Economics", text: "Sustainable development means:", options: ["Using all resources now", "Saving resources for future", "Ignoring pollution", "Reducing income"], answer: 1 },
  { subject: "Economics", text: "The basic unit of comparison of development:", options: ["GDP", "PCI (Per Capita Income)", "Total population", "Imports"], answer: 1 },
  { subject: "Economics", text: "Barter system failed because:", options: ["Double coincidence needed", "Too much money", "Govt banned", "Industrial revolution"], answer: 0 },
  { subject: "Economics", text: "Formal sector interest rates are:", options: ["Lower", "Higher", "Same as informal", "None"], answer: 0 },
  { subject: "Economics", text: "Which state has highest HDI (as per general CBSE data)?", options: ["Kerala", "Bihar", "Rajasthan", "UP"], answer: 0 },
  { subject: "Economics", text: "Money reduces:", options: ["Trade", "Economic activities", "Need for double coincidence", "Inflation"], answer: 2 },
  { subject: "Economics", text: "Which indicator best shows quality of life?", options: ["Income", "Health & education", "Tax", "None"], answer: 1 },
  { subject: "Economics", text: "A loan that causes a farmer to lose his land is called:", options: ["Productive credit", "Debt-trap", "Investment", "Subsidy"], answer: 1 },
  { subject: "Economics", text: "Credit is helpful when:", options: ["Used for productive purposes", "Used for celebrations", "Used for consumption", "Not repaid"], answer: 0 },
  { subject: "Economics", text: "Money includes:", options: ["Currency notes", "Deposits", "Both a & b", "None"], answer: 2 },
  // Political Science Questions (51-75)
  { subject: "Political Science", text: "The term patriarchy refers to:", options: ["Rule by priests", "Rule by men", "Rule by women", "Rule by caste"], answer: 1 },
  { subject: "Political Science", text: "Communalism means:", options: ["Considering religion superior", "Considering caste superior", "Gender equality", "Cultural harmony"], answer: 0 },
  { subject: "Political Science", text: "The Constitution prohibits discrimination on:", options: ["Caste", "Religion", "Gender", "All"], answer: 3 },
  { subject: "Political Science", text: "Equal wages for men and women is ensured by:", options: ["Right to equality", "Right to freedom", "Right against exploitation", "DPSP"], answer: 0 },
  { subject: "Political Science", text: "Caste hierarchy means:", options: ["Equal status for all", "Social stratification", "No discrimination", "Democracy"], answer: 1 },
  { subject: "Political Science", text: "Secularism means:", options: ["Favoring one religion", "Making religion compulsory", "Treating all religions equally", "Abolishing religion"], answer: 2 },
  { subject: "Political Science", text: "Women's political representation in India is about:", options: ["50%", "1%", "14%", "25%"], answer: 2 },
  { subject: "Political Science", text: "Democracy is based on:", options: ["Equality", "Inequality", "Dictatorship", "Military rule"], answer: 0 },
  { subject: "Political Science", text: "Democracy ensures:", options: ["Economic growth only", "Political equality", "Monarchy", "None"], answer: 1 },
  { subject: "Political Science", text: "One major outcome of democracy is:", options: ["Social divisions", "Higher income always", "Responsive government", "Instability"], answer: 2 },
  { subject: "Political Science", text: "A democracy must provide:", options: ["Free competition", "Free and fair elections", "Monarchy", "Military rule"], answer: 1 },
  { subject: "Political Science", text: "Democracy is better because it:", options: ["Guarantees majoritarianism", "Protects rights", "Always provides economic growth", "Removes inequality"], answer: 1 },
  { subject: "Political Science", text: "Which is NOT an outcome of democracy?:", options: ["Accountable govt", "Reduction of conflict", "Perfect equality", "Transparency"], answer: 2 },
  { subject: "Political Science", text: "Caste inequalities have reduced due to:", options: ["Urbanization", "Education", "Economic development", "All"], answer: 3 },
  { subject: "Political Science", text: "Communal politics is based on:", options: ["Tolerance", "Religious prejudice", "Secularism", "Equality"], answer: 1 },
  { subject: "Political Science", text: "Democracy improves:", options: ["Quality of decision making", "Dictatorship", "Secrecy", "War"], answer: 0 },
  { subject: "Political Science", text: "Which is NOT a feature of democracy?", options: ["Free elections", "Rule of law", "One-party rule", "Accountability"], answer: 2 },
  { subject: "Political Science", text: "Gender division is based on:", options: ["Biological differences", "Social expectations", "Religious beliefs", "All"], answer: 1 },
  { subject: "Political Science", text: "Religious differences become communal when:", options: ["Expressed peacefully", "Used politically", "Celebrated culturally", "Practiced personally"], answer: 1 },
  { subject: "Political Science", text: "Democracy allows people to:", options: ["Choose rulers", "Have no freedom", "Depend on kings", "Have censorship"], answer: 0 },
  { subject: "Political Science", text: "A good democracy must:", options: ["Reduce poverty immediately", "Strengthen dignity of citizens", "Increase inequality", "Promote war"], answer: 1 },
  { subject: "Political Science", text: "Which system discriminates the least?", options: ["Caste system", "Patriarchy", "Democracy", "Communalism"], answer: 2 },
  { subject: "Political Science", text: "Equal representation in Panchayats for women is:", options: ["10%", "20%", "33%", "50%"], answer: 2 },
  { subject: "Political Science", text: "Democracy resolves conflicts through:", options: ["Military action", "Negotiation", "Dictatorship", "Coercion"], answer: 1 },
  { subject: "Political Science", text: "The success of democracy depends on:", options: ["Active citizens", "Monarchs", "Armies", "Single-party rule"], answer: 0 },
>>>>>>> 4215df3 (updated)
];

let userName = "";
let userAnswers = [];
let current = 0;
<<<<<<< HEAD

const app = document.getElementById("app");

function renderNameForm() {
  app.innerHTML = `
    <h1>Science MCQ Test</h1>
    <form id="nameForm">
      <label for="name">Enter your name:</label><br>
      <input type="text" id="name" name="name" required style="padding:8px; margin:16px 0; width:80%"><br>
=======
let currentSubject = "";

// --- Tab Switching / Warning Variables ---
let warningCount = 0;
let testActive = false;
const MAX_WARNINGS = 3;

const app = document.getElementById("app");

// --- Tab Switching Detection Logic ---
function handleVisibilityChange() {
  if (document.hidden && testActive) {
    warningCount++;
    
    if (warningCount >= MAX_WARNINGS) {
      testActive = false;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      alert(`TEST TERMINATED: You switched tabs ${warningCount} times. Your test has been auto-submitted.`);
      renderResults(); // Immediately end the test
    } else {
      alert(`WARNING (${warningCount}/${MAX_WARNINGS}): Do not switch tabs or minimize the window! The test will be terminated if you do this again.`);
    }
  }
}

function renderNameForm() {
  app.innerHTML = `
    <h1>MCQ Test</h1>
    <form id="nameForm">
      <label for="name">Enter your name:</label><br>
      <input type="text" id="name" name="name" required style="padding:8px; margin:16px 0; width:80%"><br>
      
      <label for="subject">Select Subject:</label><br>
      <select id="subject" name="subject" required style="padding:8px; margin:10px 0 20px; width:80%">
        <option value="">-- Select a subject --</option>
        <option value="Chemistry">Chemistry</option>
        <option value="Biology">Biology</option>
        <option value="Physics">Physics</option>
        <option value="History">History</option>
        <option value="Geography">Geography</option>
        <option value="Political Science">Political Science</option>
        <option value="Economics">Economics</option>
      </select><br>
      
>>>>>>> 4215df3 (updated)
      <button type="submit">Start Test</button>
    </form>
  `;
  document.getElementById("nameForm").onsubmit = function(e) {
    e.preventDefault();
    userName = document.getElementById("name").value.trim();
<<<<<<< HEAD
    if (userName) {
      current = 0;
      userAnswers = [];
=======
    const selectedSubject = document.getElementById("subject").value;
    if (userName && selectedSubject) {
      current = 0;
      userAnswers = [];
      currentSubject = selectedSubject;

      // --- Start Test & Protection ---
      warningCount = 0;
      testActive = true;
      document.addEventListener("visibilitychange", handleVisibilityChange);
      
>>>>>>> 4215df3 (updated)
      renderQuestion();
    }
  };
}

function renderQuestion() {
<<<<<<< HEAD
  const q = questions[current];
  app.innerHTML = `
    <h2>Question ${current + 1} of ${questions.length}</h2>
    <h3>${q.subject}</h3>
=======
  const subjectQuestions = questions.filter(q => q.subject === currentSubject);
  if (current >= subjectQuestions.length) {
    renderResults();
    return;
  }
  
  const q = subjectQuestions[current];
  app.innerHTML = `
    <h2>${currentSubject} - Question ${current + 1} of ${subjectQuestions.length}</h2>
>>>>>>> 4215df3 (updated)
    <div style="margin: 12px 0 24px 0; font-size:1.1rem;">${q.text}</div>
    <div class="options">
      ${q.options.map((opt, i) => `
        <label class="option${userAnswers[current] === i ? ' selected' : ''}">
          <input type="radio" name="option" value="${i}" ${userAnswers[current] === i ? 'checked' : ''}>
          ${opt}
        </label>
      `).join('')}
    </div>
<<<<<<< HEAD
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
=======
    <div style="margin-top:20px;">
      ${current > 0 ? '<button id="prevBtn" style="margin-right:10px;">Previous</button>' : ''}
      <button id="nextBtn" ${typeof userAnswers[current] === 'undefined' ? 'disabled' : ''}>
        ${current === subjectQuestions.length - 1 ? 'Finish' : 'Next'}
      </button>
    </div>
  `;
  
  document.querySelectorAll('input[name="option"]').forEach(input => {
    input.onchange = function() {
      userAnswers[current] = parseInt(this.value);
      document.getElementById("nextBtn").disabled = false;
    };
  });
  
  document.getElementById("nextBtn").onclick = function() {
    if (current < subjectQuestions.length - 1) {
      current++;
      renderQuestion();
    } else {
      renderResults();
    }
  };
  
  if (current > 0) {
    document.getElementById("prevBtn").onclick = function() {
      current--;
      renderQuestion();
    };
  }
}

function renderResults() {
  // --- Stop Protection ---
  testActive = false;
  document.removeEventListener("visibilitychange", handleVisibilityChange);

  const subjectQuestions = questions.filter(q => q.subject === currentSubject);
  
  // Only consider answers for the current subject
  const subjectAnswers = userAnswers.slice(0, subjectQuestions.length);
  
  const results = subjectQuestions.map((q, i) => {
    // Check if the answer exists (if auto-submitted due to cheating, some might be undefined)
    const answerIndex = subjectAnswers[i];
    const isCorrect = answerIndex === q.answer;
    
    return {
      question: q.text,
      userAnswer: answerIndex !== undefined ? q.options[answerIndex] : "Not answered",
      correctAnswer: q.options[q.answer],
      isCorrect: isCorrect
    };
  });

  const correctCount = results.filter(r => r.isCorrect).length;
  const score = Math.round((correctCount / subjectQuestions.length) * 100);

  app.innerHTML = `
    <h2>Results for ${userName} - ${currentSubject}</h2>
    <div class="score">Score: ${correctCount} out of ${subjectQuestions.length} (${score}%)</div>
    
    <div class="results">
      ${results.map((r, i) => `
        <div class="result-item ${r.isCorrect ? 'correct' : 'incorrect'}">
          <div class="question">Q${i + 1}. ${r.question}</div>
          <div>Your answer: ${r.userAnswer}</div>
          ${!r.isCorrect ? `<div>Correct answer: ${r.correctAnswer}</div>` : ''}
        </div>
      `).join('')}
    </div>
    
    <button onclick="location.reload()">Take Another Test</button>
>>>>>>> 4215df3 (updated)
  `;
}

// Start the app
<<<<<<< HEAD
renderNameForm();
=======
renderNameForm();
>>>>>>> 4215df3 (updated)
