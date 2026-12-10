
const mycologyQuestions = [

    {
        question: "Which structural component is present in the fungal cell wall?",
        options: ["Peptidoglycan", "Chitin", "Lipopolysaccharide", "Mycolic acid"],
        answer: 1,
        explanation: "Fungal cell walls contain chitin, glucans and mannoproteins. Chitin provides structural strength."
    },

    {
        question: "Which sterol is the major component of the fungal cell membrane?",
        options: ["Cholesterol", "Ergosterol", "Lanosterol only", "Coprostanol"],
        answer: 1,
        explanation: "Ergosterol is the principal sterol in fungal cell membranes and is an important antifungal drug target."
    },

    {
        question: "Which fungal form consists of elongated branching filaments?",
        options: ["Yeast", "Hyphae", "Conidia", "Spherules"],
        answer: 1,
        explanation: "Hyphae are elongated fungal filaments that collectively form a network called mycelium."
    },

    {
        question: "Which term describes fungi that exist as moulds at 25°C and yeasts at 37°C?",
        options: ["Dermatophytes", "Dimorphic fungi", "Opportunistic fungi", "Dermatophyte-like fungi"],
        answer: 1,
        explanation: "Many medically important dimorphic fungi grow as moulds in the environment and convert to yeast or another tissue form in the host."
    },

    {
        question: "Which of the following is a unicellular fungus?",
        options: ["Aspergillus", "Rhizopus", "Candida", "Mucor"],
        answer: 2,
        explanation: "Candida is a yeast, a unicellular fungus that can reproduce by budding."
    },

    {
        question: "What is the term for the network of fungal hyphae?",
        options: ["Mycelium", "Capsule", "Sporangium", "Conidium"],
        answer: 0,
        explanation: "Mycelium is the mass or network of branching hyphae that forms the vegetative body of a mould."
    },

    {
        question: "Which fungal structure produces asexual spores in many moulds?",
        options: ["Ribosome", "Conidiophore", "Capsule", "Pseudomembrane"],
        answer: 1,
        explanation: "A conidiophore is a specialized hypha that bears asexual spores called conidia."
    },

    {
        question: "Which of the following is a characteristic of fungi?",
        options: ["They are prokaryotic", "They lack a nucleus", "They are eukaryotic", "They contain peptidoglycan"],
        answer: 2,
        explanation: "Fungi are eukaryotic organisms with a true nucleus and membrane-bound organelles."
    },

    {
        question: "Which stain is commonly used to demonstrate fungi in tissue sections?",
        options: ["Ziehl-Neelsen stain", "Gomori methenamine silver stain", "Albert stain", "Wright stain"],
        answer: 1,
        explanation: "Gomori methenamine silver (GMS) stain highlights fungal cell walls in tissue sections."
    },

    {
        question: "Which laboratory medium is commonly used for fungal culture?",
        options: ["MacConkey agar", "Sabouraud dextrose agar", "Lowenstein-Jensen medium", "Thayer-Martin agar"],
        answer: 1,
        explanation: "Sabouraud dextrose agar is commonly used for fungal isolation because its acidic pH supports fungal growth and inhibits many bacteria."
    },
    {
        question: "Which species of Candida is classically associated with pseudohyphae and germ tube formation?",
        options: ["Candida glabrata", "Candida albicans", "Candida krusei", "Candida auris"],
        answer: 1,
        explanation: "Candida albicans typically forms germ tubes when incubated in serum at 37°C and can produce pseudohyphae."
    },

    {
        question: "Which test is commonly used for the presumptive identification of Candida albicans?",
        options: ["Coagulase test", "Germ tube test", "Catalase test", "Oxidase test"],
        answer: 1,
        explanation: "The germ tube test is a rapid presumptive identification test for Candida albicans, although some other Candida species may also be germ-tube positive."
    },

    {
        question: "Which fungal pathogen is associated with meningitis, particularly in immunocompromised patients?",
        options: ["Cryptococcus neoformans", "Trichophyton rubrum", "Microsporum canis", "Malassezia furfur"],
        answer: 0,
        explanation: "Cryptococcus neoformans is an encapsulated yeast that can cause subacute meningitis, especially in immunocompromised individuals."
    },

    {
        question: "Which stain can demonstrate the capsule of Cryptococcus neoformans in cerebrospinal fluid?",
        options: ["India ink", "Albert stain", "Ziehl-Neelsen stain", "Wright stain"],
        answer: 0,
        explanation: "India ink is a negative stain that demonstrates the prominent capsule of Cryptococcus neoformans as a clear halo around the yeast."
    },

    {
        question: "Which antigen test is particularly useful in diagnosing cryptococcal meningitis?",
        options: ["Cryptococcal antigen test", "Widal test", "Weil-Felix test", "ASO titre"],
        answer: 0,
        explanation: "Cryptococcal antigen testing in serum or CSF is highly useful for diagnosing cryptococcal infection."
    },

    {
        question: "Which fungal genus produces septate hyphae with acute-angle branching?",
        options: ["Mucor", "Rhizopus", "Aspergillus", "Candida"],
        answer: 2,
        explanation: "Aspergillus typically shows narrow, septate hyphae with dichotomous branching at acute angles."
    },

    {
        question: "Which Aspergillus species is a common cause of invasive aspergillosis?",
        options: ["Aspergillus fumigatus", "Aspergillus niger", "Aspergillus terreus", "Aspergillus flavus"],
        answer: 0,
        explanation: "Aspergillus fumigatus is the most common cause of invasive aspergillosis, particularly in patients with severe immunosuppression."
    },

    {
        question: "Which condition is classically associated with an aspergilloma?",
        options: ["A fungal ball in a pre-existing lung cavity", "Fungal infection of the nail", "Meningitis", "Superficial skin infection"],
        answer: 0,
        explanation: "An aspergilloma is a mass of fungal hyphae, mucus and cellular debris that develops in a pre-existing pulmonary cavity."
    },

    {
        question: "Which fungal organisms commonly cause mucormycosis?",
        options: ["Cryptococcus and Candida", "Rhizopus and Mucor", "Trichophyton and Microsporum", "Histoplasma and Blastomyces"],
        answer: 1,
        explanation: "Mucormycosis is caused by fungi in the order Mucorales, including Rhizopus and Mucor species."
    },

    {
        question: "Which microscopic feature is characteristic of Mucorales in tissue specimens?",
        options: ["Narrow septate hyphae with acute-angle branching", "Broad ribbon-like pauciseptate hyphae with irregular branching", "Budding encapsulated yeast cells", "Pseudohyphae with blastoconidia"],
        answer: 1,
        explanation: "Mucorales typically produce broad, ribbon-like, pauciseptate hyphae with irregular, often wide-angle branching."
    },

    {
        question: "Which group of fungi is responsible for dermatophytosis?",
        options: ["Dermatophytes", "Candida species", "Cryptococcus species", "Aspergillus species"],
        answer: 0,
        explanation: "Dermatophytes are fungi that infect keratinized tissues such as skin, hair and nails."
    },

    {
        question: "Which of the following genera contains dermatophytes?",
        options: ["Trichophyton", "Cryptococcus", "Rhizopus", "Histoplasma"],
        answer: 0,
        explanation: "Trichophyton is one of the major dermatophyte genera, alongside Microsporum and Epidermophyton."
    },

    {
        question: "Which dermatophyte genus commonly infects skin, hair and nails?",
        options: ["Epidermophyton", "Trichophyton", "Microsporum", "None of the above"],
        answer: 1,
        explanation: "Trichophyton species can infect skin, hair and nails. Epidermophyton infects skin and nails, while Microsporum infects skin and hair."
    },

    {
        question: "Which dermatophyte is classically associated with tinea capitis?",
        options: ["Microsporum canis", "Candida albicans", "Cryptococcus neoformans", "Aspergillus fumigatus"],
        answer: 0,
        explanation: "Microsporum canis is an important cause of tinea capitis, particularly in children."
    },

    {
        question: "What is tinea pedis commonly known as?",
        options: ["Ringworm of the scalp", "Athlete's foot", "Ringworm of the groin", "Fungal nail infection"],
        answer: 1,
        explanation: "Tinea pedis is a dermatophyte infection of the feet, commonly called athlete's foot."
    },

    {
        question: "Which fungus is classically associated with sporotrichosis?",
        options: ["Sporothrix schenckii", "Candida albicans", "Aspergillus flavus", "Cryptococcus gattii"],
        answer: 0,
        explanation: "Sporothrix schenckii causes sporotrichosis, often following traumatic inoculation from contaminated plant material."
    },

    {
        question: "Which clinical pattern is characteristic of lymphocutaneous sporotrichosis?",
        options: ["Multiple nodules spreading along lymphatic channels", "Diffuse oral white plaques", "Meningitis with encapsulated yeast", "Black lesions confined to the palms"],
        answer: 0,
        explanation: "Lymphocutaneous sporotrichosis produces nodules that may ulcerate and spread along lymphatic channels."
    },

    {
        question: "Which fungus is associated with Histoplasmosis and is commonly acquired by inhalation of spores from contaminated soil?",
        options: ["Histoplasma capsulatum", "Trichophyton rubrum", "Malassezia furfur", "Epidermophyton floccosum"],
        answer: 0,
        explanation: "Histoplasma capsulatum is a dimorphic fungus associated with soil contaminated by bird or bat droppings. Infection usually follows inhalation."
    },

    {
        question: "Which microscopic finding is characteristic of Histoplasma capsulatum in tissue?",
        options: ["Large extracellular spherules containing endospores", "Small intracellular yeasts within macrophages", "Broad nonseptate hyphae", "Encapsulated budding yeasts"],
        answer: 1,
        explanation: "Histoplasma capsulatum typically appears as small intracellular yeasts within macrophages in tissue specimens."
    },

    {
        question: "Which fungus causes coccidioidomycosis?",
        options: ["Coccidioides immitis", "Blastomyces dermatitidis", "Histoplasma capsulatum", "Sporothrix schenckii"],
        answer: 0,
        explanation: "Coccidioides immitis and Coccidioides posadasii cause coccidioidomycosis, also known as Valley fever."
    },

    {
        question: "Which microscopic feature is characteristic of Blastomyces dermatitidis?",
        options: ["Broad-based budding yeast", "Encapsulated budding yeast", "Germ tubes", "Spherules containing endospores"],
        answer: 0,
        explanation: "Blastomyces dermatitidis characteristically produces thick-walled yeast cells with broad-based budding."
    },

    {
        question: "Which fungus is associated with pulmonary and disseminated blastomycosis?",
        options: ["Blastomyces dermatitidis", "Candida albicans", "Microsporum canis", "Malassezia furfur"],
        answer: 0,
        explanation: "Blastomyces dermatitidis causes blastomycosis, which commonly begins as a pulmonary infection and may disseminate to the skin and bones."
    },

    {
        question: "Which tissue form is characteristic of Coccidioides species?",
        options: ["Budding yeast", "Spherules containing endospores", "Pseudohyphae", "Broad-based budding cells"],
        answer: 1,
        explanation: "In tissue, Coccidioides forms large spherules containing endospores rather than the typical budding yeast form."
    },

    {
        question: "Which geographical region is classically associated with coccidioidomycosis?",
        options: ["Southwestern United States", "Northern Europe", "Southeast Asia only", "Central Africa only"],
        answer: 0,
        explanation: "Coccidioides is endemic in arid regions of the southwestern United States and parts of Latin America."
    },

    {
        question: "Which fungal pathogen commonly causes pneumonia in severely immunocompromised patients?",
        options: ["Pneumocystis jirovecii", "Trichophyton rubrum", "Epidermophyton floccosum", "Sporothrix schenckii"],
        answer: 0,
        explanation: "Pneumocystis jirovecii causes Pneumocystis pneumonia, particularly in patients with impaired cellular immunity."
    },

    {
        question: "Which stain is commonly used to demonstrate Pneumocystis jirovecii cyst forms in respiratory specimens?",
        options: ["Gomori methenamine silver stain", "Albert stain", "Gram stain only", "India ink"],
        answer: 0,
        explanation: "Gomori methenamine silver stain highlights the cyst walls of Pneumocystis jirovecii in respiratory specimens."
    },

    {
        question: "Which fungus is associated with pityriasis versicolor?",
        options: ["Malassezia species", "Cryptococcus species", "Rhizopus species", "Blastomyces species"],
        answer: 0,
        explanation: "Malassezia species are lipid-dependent yeasts associated with pityriasis versicolor, which produces hypo- or hyperpigmented scaly patches."
    },

    {
        question: "What is the characteristic microscopic appearance of Malassezia in skin scrapings?",
        options: ["Spaghetti and meatballs appearance", "Broad-based budding", "Acute-angle branching hyphae", "Intracellular budding yeasts"],
        answer: 0,
        explanation: "Malassezia produces short curved hyphae and clusters of yeast cells, giving the classic spaghetti and meatballs appearance."
    },

    {
        question: "Which specimen is most appropriate for laboratory diagnosis of tinea corporis?",
        options: ["Skin scrapings from the active edge of the lesion", "Blood culture", "Cerebrospinal fluid", "Urine sample"],
        answer: 0,
        explanation: "Skin scrapings collected from the active advancing edge of the lesion are examined microscopically and cultured when necessary."
    },

    {
        question: "Which chemical preparation is commonly used for direct microscopic examination of skin scrapings for fungal elements?",
        options: ["10–20% potassium hydroxide", "Normal saline only", "Carbol fuchsin", "Methylene blue only"],
        answer: 0,
        explanation: "Potassium hydroxide dissolves keratin and cellular debris, making fungal hyphae and yeast cells easier to observe microscopically."
    },

    {
        question: "Which antifungal drug binds to ergosterol and forms pores in the fungal cell membrane?",
        options: ["Fluconazole", "Amphotericin B", "Terbinafine", "Griseofulvin"],
        answer: 1,
        explanation: "Amphotericin B binds to ergosterol in the fungal cell membrane, creating pores that cause leakage of intracellular contents."
    },

    {
        question: "Which antifungal drug inhibits the synthesis of ergosterol by blocking fungal 14-alpha-demethylase?",
        options: ["Fluconazole", "Nystatin", "Caspofungin", "Flucytosine"],
        answer: 0,
        explanation: "Fluconazole is an azole antifungal that inhibits fungal lanosterol 14-alpha-demethylase, reducing ergosterol synthesis."
    },

    {
        question: "Which antifungal drug inhibits beta-1,3-D-glucan synthesis in the fungal cell wall?",
        options: ["Amphotericin B", "Caspofungin", "Fluconazole", "Terbinafine"],
        answer: 1,
        explanation: "Caspofungin is an echinocandin that inhibits beta-1,3-D-glucan synthase, disrupting fungal cell wall formation."
    },

    {
        question: "Which antifungal drug inhibits squalene epoxidase?",
        options: ["Terbinafine", "Fluconazole", "Amphotericin B", "Nystatin"],
        answer: 0,
        explanation: "Terbinafine inhibits squalene epoxidase, disrupting ergosterol synthesis and causing toxic squalene accumulation."
    },

    {
        question: "Which antifungal drug is commonly used in the treatment of dermatophyte infections of the nails?",
        options: ["Terbinafine", "Caspofungin", "Flucytosine", "Amphotericin B"],
        answer: 0,
        explanation: "Oral terbinafine is commonly used to treat dermatophyte onychomycosis because it accumulates in keratinized tissues."
    },

    {
        question: "Which antifungal drug interferes with fungal mitosis by disrupting microtubule function?",
        options: ["Griseofulvin", "Fluconazole", "Nystatin", "Caspofungin"],
        answer: 0,
        explanation: "Griseofulvin binds to fungal microtubules and disrupts the mitotic spindle, inhibiting fungal cell division."
    },

    {
        question: "Which antifungal agent is converted inside fungal cells into metabolites that interfere with DNA and RNA synthesis?",
        options: ["Flucytosine", "Amphotericin B", "Terbinafine", "Griseofulvin"],
        answer: 0,
        explanation: "Flucytosine is converted by fungal enzymes into 5-fluorouracil metabolites that interfere with DNA and RNA synthesis."
    },

    {
        question: "Which antifungal drug is associated with nephrotoxicity and infusion-related reactions?",
        options: ["Amphotericin B", "Fluconazole", "Griseofulvin", "Terbinafine"],
        answer: 0,
        explanation: "Amphotericin B can cause significant nephrotoxicity and infusion-related reactions, requiring careful monitoring."
    },

    {
        question: "Which antifungal drug class inhibits ergosterol synthesis?",
        options: ["Azoles", "Echinocandins", "Polyenes", "Allylamines do not affect sterol synthesis"],
        answer: 0,
        explanation: "Azoles inhibit lanosterol 14-alpha-demethylase, an enzyme involved in ergosterol synthesis."
    },

    {
        question: "Which mechanism is commonly responsible for azole resistance in Candida species?",
        options: ["Alteration or overexpression of the azole target enzyme", "Production of peptidoglycan", "Loss of the fungal nucleus", "Formation of bacterial endospores"],
        answer: 0,
        explanation: "Azole resistance may result from changes or overexpression of the target enzyme, increased drug efflux, or other alterations in sterol pathways."
    },

    {
        question: "Which form of candidiasis commonly presents as white plaques on the oral mucosa?",
        options: ["Oral thrush", "Tinea corporis", "Pityriasis versicolor", "Sporotrichosis"],
        answer: 0,
        explanation: "Oral candidiasis, commonly called thrush, presents as white plaques that may be scraped off, leaving an erythematous surface."
    },

    {
        question: "Which Candida species is particularly associated with bloodstream infections in healthcare settings and can show reduced antifungal susceptibility?",
        options: ["Candida auris", "Candida kefyr", "Candida parapsilosis", "Candida dubliniensis"],
        answer: 0,
        explanation: "Candida auris is an emerging healthcare-associated pathogen notable for its ability to cause invasive infections and its frequent antifungal resistance."
    },

    {
        question: "Which clinical feature is commonly associated with disseminated cryptococcosis?",
        options: ["Meningoencephalitis", "Athlete's foot", "Ringworm of the scalp", "Pityriasis versicolor"],
        answer: 0,
        explanation: "Cryptococcus neoformans can disseminate from the lungs to the central nervous system, causing meningoencephalitis."
    },

    {
        question: "Which laboratory marker is commonly elevated in invasive aspergillosis?",
        options: ["Galactomannan antigen", "Hepatitis B surface antigen", "Streptolysin O", "Rheumatoid factor"],
        answer: 0,
        explanation: "Galactomannan is a component of the Aspergillus cell wall and can be detected in serum or bronchoalveolar lavage fluid."
    },

    {
        question: "Which host factor is a major risk for invasive aspergillosis?",
        options: ["Prolonged neutropenia", "Iron deficiency alone", "Mild dehydration", "Uncomplicated hypertension"],
        answer: 0,
        explanation: "Prolonged neutropenia, particularly in patients receiving chemotherapy or stem cell transplantation, is a major risk factor for invasive aspergillosis."
    },

    {
        question: "Which underlying condition is strongly associated with rhino-orbital-cerebral mucormycosis?",
        options: ["Diabetic ketoacidosis", "Iron deficiency anaemia", "Asthma", "Hypothyroidism"],
        answer: 0,
        explanation: "Diabetic ketoacidosis is an important risk factor for mucormycosis because acidosis and altered iron availability favour fungal invasion."
    },

    {
        question: "Which tissue feature is characteristic of invasive mucormycosis?",
        options: ["Angioinvasion with tissue necrosis", "Formation of germ tubes", "Encapsulated budding yeasts", "Superficial infection of keratin only"],
        answer: 0,
        explanation: "Mucorales invade blood vessels, causing thrombosis, tissue infarction and necrosis."
    },

    {
        question: "Which immune cell type is particularly important in defence against invasive fungal infections?",
        options: ["Neutrophils", "Red blood cells", "Platelets", "Erythrocytes"],
        answer: 0,
        explanation: "Neutrophils are essential for controlling many invasive fungal infections, particularly Aspergillus and Candida infections."
    },

    {
        question: "Which patient population is at greatest risk of Pneumocystis jirovecii pneumonia?",
        options: ["Patients with severe CD4 T-cell depletion", "Healthy adults with normal immunity", "Patients with isolated iron deficiency", "Patients with uncomplicated hypertension"],
        answer: 0,
        explanation: "Pneumocystis jirovecii pneumonia is particularly associated with impaired cellular immunity, including advanced HIV infection with low CD4 counts."
    },

    {
        question: "Which drug combination is commonly used for treatment of Pneumocystis jirovecii pneumonia?",
        options: ["Trimethoprim-sulfamethoxazole", "Amoxicillin-clavulanate", "Isoniazid-rifampicin", "Penicillin-gentamicin"],
        answer: 0,
        explanation: "Trimethoprim-sulfamethoxazole is the preferred first-line treatment for Pneumocystis jirovecii pneumonia."
    },

    {
        question: "Which specimen is most appropriate for diagnosing suspected cryptococcal meningitis?",
        options: ["Cerebrospinal fluid", "Skin scraping", "Nail clipping", "Stool sample"],
        answer: 0,
        explanation: "Cerebrospinal fluid is examined for cryptococcal antigen, microscopy findings and fungal culture in suspected cryptococcal meningitis."
    },

    {
        question: "Which fungal culture medium commonly contains chloramphenicol to suppress bacterial growth?",
        options: ["Sabouraud dextrose agar", "MacConkey agar", "Blood agar", "Chocolate agar"],
        answer: 0,
        explanation: "Sabouraud dextrose agar may contain antibiotics such as chloramphenicol to inhibit bacterial contaminants during fungal isolation."
    },

    {
        question: "Which method is useful for identifying fungal species based on their DNA sequences?",
        options: ["PCR and DNA sequencing", "Widal agglutination", "Coagulase testing", "Oxidase testing"],
        answer: 0,
        explanation: "Molecular methods such as PCR and sequencing of fungal genetic targets can support accurate species identification."
    },

    {
        question: "Which fungal structure is typically observed in Candida albicans during tissue invasion?",
        options: ["Pseudohyphae and true hyphae", "Spherules with endospores", "Broad nonseptate hyphae only", "Acid-fast bacilli"],
        answer: 0,
        explanation: "Candida albicans can form budding yeast cells, pseudohyphae and true hyphae, which contribute to tissue invasion."
    },

    {
        question: "Which disease is caused by Talaromyces marneffei, formerly known as Penicillium marneffei?",
        options: ["Talaromycosis", "Candidiasis", "Cryptococcosis", "Mucormycosis"],
        answer: 0,
        explanation: "Talaromyces marneffei causes talaromycosis, an important opportunistic systemic fungal infection, particularly in parts of Southeast Asia."
    },

    {
        question: "Which fungal infection is classically associated with bat guano in caves?",
        options: ["Histoplasmosis", "Candidiasis", "Dermatophytosis", "Pityriasis versicolor"],
        answer: 0,
        explanation: "Histoplasma capsulatum can grow in soil enriched with bird or bat droppings. Disturbance of contaminated material can release infectious spores."
    },

    {
        question: "Which of the following is a common route of acquisition of systemic dimorphic fungal infections?",
        options: ["Inhalation of environmental fungal propagules", "Ingestion of contaminated blood", "Mosquito bites", "Sexual transmission"],
        answer: 0,
        explanation: "Many systemic dimorphic fungi enter the body through inhalation of spores or other infectious propagules from the environment."
    },

    {
        question: "Which fungal infection primarily affects the outermost layer of the skin and hair shafts?",
        options: ["Superficial mycosis", "Systemic mycosis", "Deep organ mycosis", "Invasive candidiasis"],
        answer: 0,
        explanation: "Superficial mycoses affect the outermost keratinized layers of skin or hair shafts and generally cause limited tissue invasion."
    },

    {
        question: "Which measure is important in preventing healthcare-associated invasive fungal infections?",
        options: ["Appropriate infection prevention and control practices", "Routine use of antibiotics for everyone", "Avoiding hand hygiene", "Sharing personal medical equipment"],
        answer: 0,
        explanation: "Hand hygiene, environmental controls, appropriate device care and other infection prevention practices help reduce healthcare-associated fungal infections."
    },

    {
        question: "Which statement best describes opportunistic fungal infections?",
        options: ["They mainly affect individuals with impaired host immunity", "They exclusively affect healthy children", "They are always transmitted by insects", "They are caused only by dermatophytes"],
        answer: 0,
        explanation: "Opportunistic fungal infections are more likely to cause severe disease when host immune defences are impaired."
    }






];
