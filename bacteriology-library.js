/* ==========================================
   MEDMICRO - MBBS BACTERIOLOGY MCQ LIBRARY
========================================== */

const bacteriologyQuestions = [

    {
        question: "Which bacterial structure is primarily responsible for maintaining cell shape?",
        options: [
            "Cell wall",
            "Ribosome",
            "Plasmid",
            "Flagellum"
        ],
        answer: 0,
        explanation: "The bacterial cell wall, mainly composed of peptidoglycan, provides structural support and maintains cell shape."
    },

    {
        question: "Which stain is routinely used to differentiate Gram-positive from Gram-negative bacteria?",
        options: [
            "Ziehl-Neelsen stain",
            "Gram stain",
            "India ink",
            "Albert stain"
        ],
        answer: 1,
        explanation: "Gram staining differentiates bacteria according to cell wall properties. Gram-positive bacteria retain the crystal violet-iodine complex, while Gram-negative bacteria are counterstained."
    },

    {
        question: "Which organism is classically associated with pseudomembranous colitis following antibiotic use?",
        options: [
            "Clostridium tetani",
            "Clostridioides difficile",
            "Staphylococcus epidermidis",
            "Neisseria meningitidis"
        ],
        answer: 1,
        explanation: "Clostridioides difficile produces toxins that can cause antibiotic-associated diarrhoea and pseudomembranous colitis."
    },

    {
        question: "Which bacterial enzyme is responsible for converting fibrinogen to fibrin?",
        options: [
            "Coagulase",
            "Catalase",
            "Oxidase",
            "Urease"
        ],
        answer: 0,
        explanation: "Coagulase converts fibrinogen to fibrin and is an important virulence-associated enzyme of Staphylococcus aureus."
    },

    {
        question: "Which organism is the most common cause of uncomplicated community-acquired urinary tract infection?",
        options: [
            "Escherichia coli",
            "Vibrio cholerae",
            "Bordetella pertussis",
            "Clostridium botulinum"
        ],
        answer: 0,
        explanation: "Escherichia coli is the leading cause of uncomplicated community-acquired urinary tract infections."
    },

    {
        question: "Which enzyme is commonly used to differentiate Staphylococcus species from Streptococcus species?",
        options: [
            "Catalase",
            "Coagulase",
            "Urease",
            "Oxidase"
        ],
        answer: 0,
        explanation: "Staphylococci are generally catalase-positive, whereas streptococci are catalase-negative. The catalase test helps distinguish these two groups."
    },

    {
        question: "Which organism is classically associated with a positive coagulase test?",
        options: [
            "Staphylococcus epidermidis",
            "Staphylococcus aureus",
            "Streptococcus pyogenes",
            "Enterococcus faecalis"
        ],
        answer: 1,
        explanation: "Staphylococcus aureus is typically coagulase-positive, a feature used to distinguish it from most other staphylococci."
    },

    {
        question: "Which bacterial structure is primarily responsible for resistance to phagocytosis?",
        options: [
            "Capsule",
            "Ribosome",
            "Flagellum",
            "Pilus"
        ],
        answer: 0,
        explanation: "The bacterial capsule is an important antiphagocytic virulence factor. It helps organisms such as Streptococcus pneumoniae evade immune clearance."
    },

    {
        question: "Which organism is classically identified by its acid-fast staining properties?",
        options: [
            "Mycobacterium tuberculosis",
            "Escherichia coli",
            "Staphylococcus aureus",
            "Neisseria gonorrhoeae"
        ],
        answer: 0,
        explanation: "Mycobacterium tuberculosis contains mycolic acids in its cell wall, allowing it to retain carbol fuchsin during acid-fast staining."
    },

    {
        question: "Which culture medium is commonly used for the isolation of Mycobacterium tuberculosis?",
        options: [
            "MacConkey agar",
            "Lowenstein-Jensen medium",
            "Blood agar",
            "Sabouraud dextrose agar"
        ],
        answer: 1,
        explanation: "Lowenstein-Jensen medium is an egg-based selective medium used for cultivating Mycobacterium tuberculosis."
    },

    {
        question: "Which organism is associated with a characteristic greenish discoloration of infected wounds due to pigment production?",
        options: [
            "Pseudomonas aeruginosa",
            "Klebsiella pneumoniae",
            "Proteus mirabilis",
            "Salmonella Typhi"
        ],
        answer: 0,
        explanation: "Pseudomonas aeruginosa produces pigments including pyocyanin, which gives characteristic blue-green coloration."
    },

    {
        question: "Which bacterial organism is classically associated with rice-water stools?",
        options: [
            "Shigella dysenteriae",
            "Vibrio cholerae",
            "Salmonella Typhi",
            "Campylobacter jejuni"
        ],
        answer: 1,
        explanation: "Vibrio cholerae produces cholera toxin, causing profuse watery diarrhoea that may have a rice-water appearance."
    },

    {
        question: "Which organism causes whooping cough?",
        options: [
            "Bordetella pertussis",
            "Corynebacterium diphtheriae",
            "Haemophilus influenzae",
            "Legionella pneumophila"
        ],
        answer: 0,
        explanation: "Bordetella pertussis causes pertussis, a respiratory infection characterized by prolonged coughing episodes and inspiratory whoop."
    },

    {
        question: "Which organism is classically associated with a metachromatic granule and club-shaped appearance?",
        options: [
            "Corynebacterium diphtheriae",
            "Bacillus anthracis",
            "Clostridium tetani",
            "Listeria monocytogenes"
        ],
        answer: 0,
        explanation: "Corynebacterium diphtheriae has characteristic club-shaped cells arranged in palisades and contains metachromatic granules."
    },

    {
        question: "A patient develops rapidly progressive flaccid paralysis after a contaminated wound. Which organism is the most likely cause?",
        options: [
            "Clostridium botulinum",
            "Clostridium tetani",
            "Clostridioides difficile",
            "Bacillus cereus"
        ],
        answer: 0,
        explanation: "Clostridium botulinum produces botulinum neurotoxin, which blocks acetylcholine release at neuromuscular junctions and causes flaccid paralysis."
    },

    {
        question: "A 25-year-old patient presents with fever, night sweats, weight loss and a persistent cough. Sputum examination reveals acid-fast bacilli. Which organism is the most likely cause?",
        options: [
            "Mycobacterium tuberculosis",
            "Streptococcus pneumoniae",
            "Klebsiella pneumoniae",
            "Haemophilus influenzae"
        ],
        answer: 0,
        explanation: "Mycobacterium tuberculosis causes pulmonary tuberculosis. Typical features include chronic cough, weight loss, fever and night sweats. Acid-fast staining can help identify the organism."
    },

    {
        question: "A patient develops prolonged fever, abdominal discomfort and rose spots after consuming contaminated food and water. Which organism is most likely responsible?",
        options: [
            "Salmonella Typhi",
            "Shigella dysenteriae",
            "Vibrio cholerae",
            "Escherichia coli"
        ],
        answer: 0,
        explanation: "Salmonella enterica serovar Typhi causes typhoid fever, which may present with prolonged fever, abdominal symptoms and rose spots."
    },

    {
        question: "A 4-year-old child presents with fever, neck stiffness and a bulging fontanelle. Which organism is an important cause of bacterial meningitis in this age group, particularly in unvaccinated children?",
        options: [
            "Haemophilus influenzae type b",
            "Vibrio cholerae",
            "Clostridium tetani",
            "Helicobacter pylori"
        ],
        answer: 0,
        explanation: "Haemophilus influenzae type b can cause invasive disease, including meningitis, particularly in unvaccinated young children."
    },

    {
        question: "A patient develops lobar pneumonia with rusty-coloured sputum. Gram-positive, lancet-shaped diplococci are seen in the sputum. Which organism is most likely?",
        options: [
            "Streptococcus pneumoniae",
            "Staphylococcus aureus",
            "Pseudomonas aeruginosa",
            "Neisseria meningitidis"
        ],
        answer: 0,
        explanation: "Streptococcus pneumoniae is a major cause of community-acquired pneumonia and appears as Gram-positive, lancet-shaped diplococci."
    },

    {
        question: "A woman presents with dysuria, urinary frequency and suprapubic discomfort. Urine culture grows lactose-fermenting Gram-negative bacilli. Which organism is the most likely cause?",
        options: [
            "Escherichia coli",
            "Neisseria gonorrhoeae",
            "Streptococcus pyogenes",
            "Clostridium perfringens"
        ],
        answer: 0,
        explanation: "Escherichia coli is the leading cause of uncomplicated community-acquired urinary tract infections. It is a lactose-fermenting Gram-negative bacillus."
    },

    {
        question: "A sexually active young adult presents with urethral discharge. Gram staining reveals intracellular Gram-negative diplococci in neutrophils. Which organism is most likely?",
        options: [
            "Neisseria gonorrhoeae",
            "Treponema pallidum",
            "Chlamydia trachomatis",
            "Haemophilus ducreyi"
        ],
        answer: 0,
        explanation: "Neisseria gonorrhoeae causes gonorrhoea. Intracellular Gram-negative diplococci in neutrophils are a characteristic finding in symptomatic male urethral infection."
    },

    {
        question: "A patient develops fever and a painful swollen surgical wound several days after an operation. Culture reveals Gram-positive cocci in clusters that are coagulase-positive. Which organism is responsible?",
        options: [
            "Staphylococcus aureus",
            "Staphylococcus epidermidis",
            "Streptococcus agalactiae",
            "Enterococcus faecalis"
        ],
        answer: 0,
        explanation: "Staphylococcus aureus is a common cause of surgical wound infections. It is a Gram-positive coccus that forms clusters and is typically coagulase-positive."
    },

    {
        question: "A hospitalized patient develops pneumonia after prolonged mechanical ventilation. Culture yields a non-lactose-fermenting, oxidase-positive Gram-negative bacillus. Which organism is most likely?",
        options: [
            "Pseudomonas aeruginosa",
            "Escherichia coli",
            "Klebsiella pneumoniae",
            "Enterobacter cloacae"
        ],
        answer: 0,
        explanation: "Pseudomonas aeruginosa is an important cause of hospital-acquired and ventilator-associated pneumonia. It is typically oxidase-positive and does not ferment lactose."
    },

    {
        question: "A pregnant woman develops fever and flu-like symptoms after eating contaminated soft cheese. Which organism is particularly associated with foodborne infection during pregnancy and neonatal sepsis?",
        options: [
            "Listeria monocytogenes",
            "Bacillus subtilis",
            "Vibrio parahaemolyticus",
            "Shigella sonnei"
        ],
        answer: 0,
        explanation: "Listeria monocytogenes is transmitted through contaminated foods, including unpasteurized dairy products and some soft cheeses. Pregnancy increases the risk of fetal and neonatal infection."
    },

    {
        question: "A patient develops severe pain, swelling and rapidly progressive tissue destruction following a deep contaminated wound. Microscopy reveals large Gram-positive, spore-forming bacilli. Which organism is classically associated with gas gangrene?",
        options: [
            "Clostridium perfringens",
            "Clostridium difficile",
            "Bacillus cereus",
            "Corynebacterium diphtheriae"
        ],
        answer: 0,
        explanation: "Clostridium perfringens is a major cause of clostridial myonecrosis (gas gangrene). Its alpha toxin contributes to tissue destruction and haemolysis."
    },

    {
        question: "Which component of Gram-negative bacterial cell walls is responsible for endotoxin activity?",
        options: [
            "Lipid A",
            "Peptidoglycan",
            "Teichoic acid",
            "Capsular polysaccharide"
        ],
        answer: 0,
        explanation: "Lipid A is the toxic component of lipopolysaccharide (LPS). It can trigger inflammation, fever, hypotension and septic shock."
    },

    {
        question: "Which toxin produced by Corynebacterium diphtheriae inhibits protein synthesis by inactivating elongation factor 2?",
        options: [
            "Diphtheria toxin",
            "Cholera toxin",
            "Shiga toxin",
            "Tetanospasmin"
        ],
        answer: 0,
        explanation: "Diphtheria toxin ADP-ribosylates elongation factor 2 (EF-2), thereby inhibiting protein synthesis."
    },

    {
        question: "Cholera toxin causes profuse watery diarrhoea through which mechanism?",
        options: [
            "Increased intracellular cyclic AMP",
            "Inhibition of acetylcholine release",
            "Destruction of intestinal villi",
            "Inhibition of protein synthesis"
        ],
        answer: 0,
        explanation: "Cholera toxin activates Gs alpha, persistently stimulating adenylate cyclase and increasing intracellular cAMP. This promotes chloride and water secretion into the intestinal lumen."
    },

    {
        question: "Which toxin is responsible for the spastic paralysis seen in tetanus?",
        options: [
            "Tetanospasmin",
            "Botulinum toxin",
            "Alpha toxin",
            "Exfoliative toxin"
        ],
        answer: 0,
        explanation: "Tetanospasmin blocks the release of inhibitory neurotransmitters, particularly GABA and glycine, causing sustained muscle contraction and spastic paralysis."
    },

    {
        question: "Which bacterial toxin prevents acetylcholine release at the neuromuscular junction?",
        options: [
            "Botulinum toxin",
            "Tetanospasmin",
            "Diphtheria toxin",
            "Pertussis toxin"
        ],
        answer: 0,
        explanation: "Botulinum toxin cleaves SNARE proteins and prevents acetylcholine release, resulting in flaccid paralysis."
    },

    {
        question: "Which virulence factor enables Streptococcus pyogenes to resist phagocytosis?",
        options: [
            "M protein",
            "Protein A",
            "Coagulase",
            "Urease"
        ],
        answer: 0,
        explanation: "M protein is a major antiphagocytic virulence factor of Streptococcus pyogenes. It interferes with complement-mediated opsonization."
    },

    {
        question: "Methicillin-resistant Staphylococcus aureus (MRSA) commonly develops resistance through which mechanism?",
        options: [
            "Production of an altered penicillin-binding protein",
            "Production of increased folic acid",
            "Loss of its bacterial capsule",
            "Inhibition of ribosomal RNA synthesis"
        ],
        answer: 0,
        explanation: "MRSA commonly carries the mecA gene, which encodes PBP2a, an altered penicillin-binding protein with reduced affinity for many beta-lactam antibiotics."
    },

    {
        question: "Which enzyme produced by some bacteria destroys the beta-lactam ring of penicillin?",
        options: [
            "Beta-lactamase",
            "DNA gyrase",
            "RNA polymerase",
            "Transpeptidase"
        ],
        answer: 0,
        explanation: "Beta-lactamases hydrolyse the beta-lactam ring, inactivating susceptible antibiotics such as penicillins and some cephalosporins."
    },

    {
        question: "Which bacterial mechanism involves the transfer of genetic material through direct cell-to-cell contact using a conjugative pilus?",
        options: [
            "Conjugation",
            "Transformation",
            "Transduction",
            "Binary fission"
        ],
        answer: 0,
        explanation: "Conjugation involves direct transfer of genetic material between bacterial cells, commonly mediated by plasmids and cell-to-cell contact."
    },

    {
        question: "A bacterial strain produces an extended-spectrum beta-lactamase (ESBL). Which group of antibiotics is particularly affected by this resistance mechanism?",
        options: [
            "Extended-spectrum penicillins and cephalosporins",
            "Glycopeptides only",
            "Macrolides only",
            "Polymyxins only"
        ],
        answer: 0,
        explanation: "ESBLs hydrolyse many penicillins, extended-spectrum cephalosporins and aztreonam. Carbapenems are often active, but treatment must be guided by susceptibility results."
    },

    {
        question: "Which culture medium is commonly used to isolate Gram-negative enteric bacteria and differentiate lactose fermenters from non-lactose fermenters?",
        options: [
            "MacConkey agar",
            "Sabouraud dextrose agar",
            "Lowenstein-Jensen medium",
            "Mannitol salt agar"
        ],
        answer: 0,
        explanation: "MacConkey agar is selective for many Gram-negative bacteria and differentiates lactose fermenters, which form pink colonies, from non-lactose fermenters."
    },

    {
        question: "Which organism typically produces a characteristic metallic green sheen on Eosin Methylene Blue (EMB) agar?",
        options: [
            "Escherichia coli",
            "Salmonella Typhi",
            "Pseudomonas aeruginosa",
            "Proteus mirabilis"
        ],
        answer: 0,
        explanation: "Escherichia coli is a strong lactose fermenter and may produce colonies with a characteristic metallic green sheen on EMB agar."
    },

    {
        question: "Which biochemical test is commonly positive in Escherichia coli but negative in Enterobacter species?",
        options: [
            "Indole test",
            "Urease test",
            "Oxidase test",
            "Coagulase test"
        ],
        answer: 0,
        explanation: "Escherichia coli is typically indole-positive, whereas Enterobacter species are generally indole-negative. This test helps differentiate members of the Enterobacterales."
    },

    {
        question: "A Gram-negative bacillus demonstrates swarming motility on blood agar and produces a strong urease reaction. Which organism is most likely?",
        options: [
            "Proteus mirabilis",
            "Escherichia coli",
            "Shigella dysenteriae",
            "Klebsiella pneumoniae"
        ],
        answer: 0,
        explanation: "Proteus mirabilis is characteristically urease-positive and exhibits swarming motility on suitable agar media."
    },

    {
        question: "Which test is used to identify bacteria that possess cytochrome c oxidase?",
        options: [
            "Oxidase test",
            "Catalase test",
            "Coagulase test",
            "Indole test"
        ],
        answer: 0,
        explanation: "The oxidase test detects cytochrome c oxidase. It is useful in identifying organisms such as Pseudomonas aeruginosa and Neisseria species."
    },

    {
        question: "Which test helps distinguish Streptococcus pneumoniae from viridans streptococci?",
        options: [
            "Optochin sensitivity test",
            "Coagulase test",
            "Urease test",
            "Oxidase test"
        ],
        answer: 0,
        explanation: "Streptococcus pneumoniae is typically optochin-sensitive, whereas viridans streptococci are generally optochin-resistant."
    },

    {
        question: "Which organism is classically associated with a positive CAMP test?",
        options: [
            "Streptococcus agalactiae",
            "Streptococcus pyogenes",
            "Streptococcus pneumoniae",
            "Enterococcus faecalis"
        ],
        answer: 0,
        explanation: "Streptococcus agalactiae (Group B Streptococcus) produces a CAMP factor that enhances haemolysis in the presence of Staphylococcus aureus."
    },

    {
        question: "Which culture medium is particularly useful for identifying Streptococcus pneumoniae based on alpha-haemolysis and optochin sensitivity?",
        options: [
            "Blood agar",
            "MacConkey agar",
            "Sabouraud agar",
            "Thayer-Martin agar"
        ],
        answer: 0,
        explanation: "Streptococcus pneumoniae grows on blood agar and typically produces alpha-haemolytic colonies. Optochin sensitivity can help distinguish it from viridans streptococci."
    },

    {
        question: "Which molecular diagnostic technique is commonly used to detect bacterial DNA directly from clinical specimens?",
        options: [
            "Polymerase chain reaction (PCR)",
            "Gram staining",
            "Coagulase testing",
            "Catalase testing"
        ],
        answer: 0,
        explanation: "PCR amplifies specific DNA sequences, allowing detection of bacterial genetic material directly from clinical specimens."
    },

    {
        question: "A bacterial isolate produces black colonies on bile esculin agar. Which group of organisms is commonly associated with this reaction?",
        options: [
            "Enterococci and other Group D streptococci",
            "Neisseria species",
            "Staphylococcus aureus",
            "Mycobacterium species"
        ],
        answer: 0,
        explanation: "Enterococci and some other Group D streptococci hydrolyse esculin in the presence of bile, producing a dark brown or black reaction in the medium."
    },
    
{
    question: "Which bacterial structure is primarily responsible for bacterial motility?",
    options: [
        "Capsule",
        "Flagella",
        "Ribosomes",
        "Cell wall"
    ],
    answer: 1,
    explanation: "Flagella are locomotory structures that enable many bacteria to move through liquid environments."
},

{
    question: "Which bacterial component is responsible for the endotoxin activity of Gram-negative bacteria?",
    options: [
        "Peptidoglycan",
        "Lipopolysaccharide",
        "Teichoic acid",
        "Flagellin"
    ],
    answer: 1,
    explanation: "The lipid A component of lipopolysaccharide (LPS) is responsible for endotoxin activity and can trigger fever, inflammation and septic shock."
},

{
    question: "Which organism is classically associated with pseudomembranous colitis following antibiotic use?",
    options: [
        "Clostridioides difficile",
        "Escherichia coli",
        "Salmonella Typhi",
        "Neisseria gonorrhoeae"
    ],
    answer: 0,
    explanation: "Clostridioides difficile produces toxins that damage the colonic mucosa, causing antibiotic-associated diarrhoea and pseudomembranous colitis."
},

{
    question: "Which bacterium is the most common cause of uncomplicated community-acquired urinary tract infections?",
    options: [
        "Escherichia coli",
        "Vibrio cholerae",
        "Clostridium tetani",
        "Bordetella pertussis"
    ],
    answer: 0,
    explanation: "Uropathogenic Escherichia coli is the leading cause of uncomplicated urinary tract infections."
},

{
    question: "Which organism causes whooping cough?",
    options: [
        "Bordetella pertussis",
        "Corynebacterium diphtheriae",
        "Haemophilus influenzae",
        "Streptococcus pneumoniae"
    ],
    answer: 0,
    explanation: "Bordetella pertussis causes pertussis, a respiratory infection characterized by severe coughing episodes and inspiratory whoop."
},

{
    question: "Which bacterium produces a characteristic greenish discoloration on blood agar due to alpha-haemolysis?",
    options: [
        "Streptococcus pneumoniae",
        "Streptococcus pyogenes",
        "Staphylococcus aureus",
        "Neisseria meningitidis"
    ],
    answer: 0,
    explanation: "Streptococcus pneumoniae typically produces alpha-haemolysis, resulting in a greenish discoloration around colonies on blood agar."
},

{
    question: "Which bacterial organism is oxidase-positive and grows on Thayer-Martin medium?",
    options: [
        "Neisseria gonorrhoeae",
        "Escherichia coli",
        "Staphylococcus epidermidis",
        "Enterococcus faecalis"
    ],
    answer: 0,
    explanation: "Neisseria gonorrhoeae is an oxidase-positive Gram-negative diplococcus. Thayer-Martin medium is a selective medium used for its isolation."
},

{
    question: "Which bacterium is strongly associated with peptic ulcer disease?",
    options: [
        "Helicobacter pylori",
        "Salmonella Typhi",
        "Vibrio cholerae",
        "Shigella dysenteriae"
    ],
    answer: 0,
    explanation: "Helicobacter pylori colonizes the gastric mucosa and is strongly associated with chronic gastritis and peptic ulcer disease."
},

{
    question: "Which staining technique is routinely used to identify Mycobacterium tuberculosis?",
    options: [
        "Albert stain",
        "Ziehl-Neelsen stain",
        "India ink stain",
        "Lactophenol cotton blue"
    ],
    answer: 1,
    explanation: "The Ziehl-Neelsen stain demonstrates acid-fast bacilli because mycobacteria have a lipid-rich cell wall containing mycolic acids."
},

{
    question: "Which bacterium causes syphilis?",
    options: [
        "Treponema pallidum",
        "Borrelia burgdorferi",
        "Leptospira interrogans",
        "Haemophilus ducreyi"
    ],
    answer: 0,
    explanation: "Treponema pallidum is a spirochaete that causes syphilis, a sexually transmitted infection."
},

{
    question: "Which bacterium is responsible for causing cholera?",
    options: [
        "Vibrio cholerae",
        "Salmonella Typhi",
        "Shigella sonnei",
        "Campylobacter jejuni"
    ],
    answer: 0,
    explanation: "Vibrio cholerae produces cholera toxin, which causes profuse watery diarrhoea and severe dehydration."
},

{
    question: "Which organism causes typhoid fever?",
    options: [
        "Salmonella Typhi",
        "Escherichia coli",
        "Vibrio cholerae",
        "Proteus mirabilis"
    ],
    answer: 0,
    explanation: "Salmonella enterica serovar Typhi causes typhoid fever and is transmitted through contaminated food and water."
},

{
    question: "Which bacterial species is classically associated with gas gangrene?",
    options: [
        "Clostridium perfringens",
        "Clostridium tetani",
        "Bacillus anthracis",
        "Listeria monocytogenes"
    ],
    answer: 0,
    explanation: "Clostridium perfringens produces toxins, including alpha toxin, that cause tissue destruction and gas gangrene."
},

{
    question: "Which organism causes tetanus?",
    options: [
        "Clostridium tetani",
        "Clostridium botulinum",
        "Clostridioides difficile",
        "Bacillus cereus"
    ],
    answer: 0,
    explanation: "Clostridium tetani produces tetanospasmin, a neurotoxin that blocks inhibitory neurotransmitter release, causing muscle rigidity and spasms."
},

{
    question: "Which bacterial pathogen is associated with food poisoning after consumption of reheated rice?",
    options: [
        "Bacillus cereus",
        "Streptococcus pyogenes",
        "Neisseria meningitidis",
        "Mycobacterium leprae"
    ],
    answer: 0,
    explanation: "Bacillus cereus can produce an emetic toxin called cereulide in improperly stored cooked rice, causing vomiting."
},

{
    question: "Which organism is the principal cause of bacterial meningitis in neonates alongside Group B streptococci?",
    options: [
        "Escherichia coli",
        "Vibrio cholerae",
        "Helicobacter pylori",
        "Neisseria gonorrhoeae"
    ],
    answer: 0,
    explanation: "Escherichia coli, particularly strains with the K1 capsule, is an important cause of neonatal meningitis."
},

{
    question: "Which organism causes diphtheria?",
    options: [
        "Corynebacterium diphtheriae",
        "Bordetella pertussis",
        "Staphylococcus aureus",
        "Streptococcus pneumoniae"
    ],
    answer: 0,
    explanation: "Corynebacterium diphtheriae produces diphtheria toxin, which inhibits protein synthesis and may cause a pharyngeal pseudomembrane."
},

{
    question: "Which bacterium is commonly associated with atypical pneumonia and lacks a cell wall?",
    options: [
        "Mycoplasma pneumoniae",
        "Streptococcus pneumoniae",
        "Klebsiella pneumoniae",
        "Haemophilus influenzae"
    ],
    answer: 0,
    explanation: "Mycoplasma pneumoniae lacks a peptidoglycan cell wall and commonly causes atypical community-acquired pneumonia."
},

{
    question: "Which organism is commonly associated with pneumonia in patients with cystic fibrosis?",
    options: [
        "Pseudomonas aeruginosa",
        "Treponema pallidum",
        "Neisseria gonorrhoeae",
        "Clostridium tetani"
    ],
    answer: 0,
    explanation: "Pseudomonas aeruginosa is an important opportunistic pathogen in cystic fibrosis and can cause chronic respiratory infections."
},

{
    question: "Which bacterium is classically associated with a positive CAMP test?",
    options: [
        "Streptococcus agalactiae",
        "Streptococcus pyogenes",
        "Streptococcus pneumoniae",
        "Enterococcus faecium"
    ],
    answer: 0,
    explanation: "Streptococcus agalactiae (Group B streptococcus) produces an enhanced zone of haemolysis in the CAMP test."
},

{
    question: "Which bacterium is responsible for causing plague?",
    options: [
        "Yersinia pestis",
        "Francisella tularensis",
        "Brucella melitensis",
        "Pasteurella multocida"
    ],
    answer: 0,
    explanation: "Yersinia pestis is a Gram-negative coccobacillus transmitted mainly by infected fleas and is the causative agent of plague."
},

{
    question: "Which organism causes Lyme disease?",
    options: [
        "Borrelia burgdorferi",
        "Treponema pallidum",
        "Leptospira interrogans",
        "Rickettsia rickettsii"
    ],
    answer: 0,
    explanation: "Borrelia burgdorferi is a spirochaete transmitted by Ixodes ticks and causes Lyme disease."
},

{
    question: "Which bacterium is commonly associated with pseudomonas folliculitis after exposure to contaminated swimming pools?",
    options: [
        "Pseudomonas aeruginosa",
        "Staphylococcus epidermidis",
        "Streptococcus pneumoniae",
        "Escherichia coli"
    ],
    answer: 0,
    explanation: "Pseudomonas aeruginosa can cause folliculitis after exposure to contaminated swimming pools and hot tubs."
},

{
    question: "Which organism is a common cause of neonatal conjunctivitis acquired during passage through an infected birth canal?",
    options: [
        "Chlamydia trachomatis",
        "Clostridium tetani",
        "Bacillus anthracis",
        "Salmonella Typhi"
    ],
    answer: 0,
    explanation: "Chlamydia trachomatis can cause neonatal conjunctivitis, usually presenting several days after birth."
},

{
    question: "Which bacterial genus is characterized by branching filamentous Gram-positive organisms that may be partially acid-fast?",
    options: [
        "Nocardia",
        "Neisseria",
        "Vibrio",
        "Shigella"
    ],
    answer: 0,
    explanation: "Nocardia species are branching filamentous Gram-positive bacteria that are weakly or partially acid-fast."
}



];