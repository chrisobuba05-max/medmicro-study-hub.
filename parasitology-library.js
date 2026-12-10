
const parasitologyQuestions = [
    {
        question: "Which of the following best defines a parasite?",
        options: [
            "An organism that benefits another organism without affecting itself",
            "An organism that lives in or on another organism and derives nourishment at its expense",
            "An organism that produces its own food through photosynthesis",
            "An organism that lives independently without requiring a host"
        ],
        answer: 1,
        explanation: "A parasite is an organism that lives in or on another organism (the host), obtaining nourishment or other benefits while causing varying degrees of harm to the host."
    },
    {
        question: "Which of the following is the definitive host of Plasmodium species?",
        options: [
            "Human",
            "Female Anopheles mosquito",
            "Male Anopheles mosquito",
            "Freshwater snail"
        ],
        answer: 1,
        explanation: "The female Anopheles mosquito is the definitive host because sexual reproduction of Plasmodium occurs in the mosquito. Humans are intermediate hosts, where asexual multiplication occurs."
    },
    {
        question: "The infective stage of Entamoeba histolytica to humans is the:",
        options: [
            "Trophozoite",
            "Immature cyst",
            "Mature quadrinucleate cyst",
            "Precystic stage"
        ],
        answer: 2,
        explanation: "The mature quadrinucleate cyst is the infective stage of Entamoeba histolytica. It is acquired through ingestion of contaminated food or water. Excystation occurs in the small intestine."
    },
    {
        question: "Which parasite is classically associated with a flask-shaped ulcer in the intestinal mucosa?",
        options: [
            "Giardia lamblia",
            "Entamoeba histolytica",
            "Balantidium coli",
            "Cryptosporidium parvum"
        ],
        answer: 1,
        explanation: "Entamoeba histolytica invades the colonic mucosa, producing characteristic flask-shaped ulcers. The narrow neck extends through the mucosa while the base spreads laterally in the submucosa."
    },
    {
        question: "Which of the following is the characteristic diagnostic feature of Giardia lamblia trophozoites?",
        options: [
            "Four pairs of flagella and two nuclei",
            "A single large kidney-shaped nucleus",
            "Cilia covering the entire body",
            "An undulating membrane with no flagella"
        ],
        answer: 0,
        explanation: "Giardia lamblia trophozoites are pear-shaped and bilaterally symmetrical, with two nuclei, a ventral adhesive disc and four pairs of flagella. They have a characteristic falling-leaf motility."
    },
    {
        question: "Which parasite is transmitted through the bite of an infected female Anopheles mosquito?",
        options: [
            "Trypanosoma cruzi",
            "Leishmania donovani",
            "Plasmodium species",
            "Toxoplasma gondii"
        ],
        answer: 2,
        explanation: "Malaria is transmitted when an infected female Anopheles mosquito injects Plasmodium sporozoites into a human during a blood meal."
    },
    {
        question: "The infective stage of Ascaris lumbricoides to humans is the:",
        options: [
            "Adult worm",
            "Unembryonated egg",
            "Embryonated egg containing a larva",
            "Rhabditiform larva"
        ],
        answer: 2,
        explanation: "Humans acquire Ascaris lumbricoides infection by ingesting embryonated eggs containing infective larvae. The larvae hatch in the intestine, migrate through the liver and lungs, ascend the respiratory tract and are swallowed before developing into adults in the small intestine."
    },
    {
        question: "Which parasite is commonly associated with intense perianal itching, particularly at night?",
        options: [
            "Trichuris trichiura",
            "Enterobius vermicularis",
            "Ancylostoma duodenale",
            "Strongyloides stercoralis"
        ],
        answer: 1,
        explanation: "Enterobius vermicularis (pinworm) causes nocturnal perianal itching because gravid female worms migrate to the perianal region at night to deposit eggs. The adhesive tape test is commonly used for diagnosis."
    },
    {
        question: "Which of the following parasites has a ciliated trophozoite stage?",
        options: [
            "Giardia lamblia",
            "Balantidium coli",
            "Entamoeba coli",
            "Trichomonas vaginalis"
        ],
        answer: 1,
        explanation: "Balantidium coli is the largest protozoan parasite infecting humans and is the only major human intestinal protozoan characterized by a ciliated trophozoite. Pigs are an important reservoir host."
    },
    {
        question: "Which parasite causes African sleeping sickness?",
        options: [
            "Trypanosoma cruzi",
            "Trypanosoma brucei",
            "Leishmania tropica",
            "Babesia microti"
        ],
        answer: 1,
        explanation: "African trypanosomiasis (sleeping sickness) is caused by Trypanosoma brucei gambiense and Trypanosoma brucei rhodesiense. It is transmitted by the tsetse fly (Glossina species) and can progress to central nervous system involvement."
    },

    {
        question: "Which parasite is responsible for visceral leishmaniasis (kala-azar)?",
        options: [
            "Leishmania tropica",
            "Leishmania donovani",
            "Leishmania major",
            "Leishmania braziliensis"
        ],
        answer: 1,
        explanation: "Leishmania donovani is a major cause of visceral leishmaniasis. The disease affects the reticuloendothelial system, particularly the spleen, liver and bone marrow, causing fever, hepatosplenomegaly, pancytopenia and weight loss."
    },
    {
        question: "The vector responsible for transmitting Leishmania parasites is the:",
        options: [
            "Tsetse fly",
            "Female Anopheles mosquito",
            "Sandfly",
            "Blackfly"
        ],
        answer: 2,
        explanation: "Leishmania is transmitted by the bite of infected female phlebotomine sandflies. The infective metacyclic promastigotes are inoculated into the skin during feeding."
    },
    {
        question: "Which form of Leishmania is found inside human macrophages?",
        options: [
            "Promastigote",
            "Amastigote",
            "Epimastigote",
            "Trypomastigote"
        ],
        answer: 1,
        explanation: "The amastigote is the intracellular form found within macrophages and other mononuclear phagocytic cells. It is also called the Leishman-Donovan body and contains a nucleus and kinetoplast."
    },
    {
        question: "Which parasite causes Chagas disease?",
        options: [
            "Trypanosoma brucei gambiense",
            "Trypanosoma cruzi",
            "Leishmania donovani",
            "Plasmodium vivax"
        ],
        answer: 1,
        explanation: "Trypanosoma cruzi causes American trypanosomiasis (Chagas disease). It is transmitted mainly when infected triatomine bug faeces contaminate the bite wound or mucous membranes."
    },
    {
        question: "Which of the following is a characteristic chronic complication of Chagas disease?",
        options: [
            "Hydrocephalus",
            "Megaesophagus and megacolon",
            "Elephantiasis",
            "Nephrotic syndrome"
        ],
        answer: 1,
        explanation: "Chronic Chagas disease can damage the autonomic nervous system of the gastrointestinal tract, producing megaesophagus and megacolon. Chronic cardiac involvement may also cause cardiomyopathy and arrhythmias."
    },
    {
        question: "Which parasite is associated with the development of hydatid cysts in humans?",
        options: [
            "Taenia saginata",
            "Echinococcus granulosus",
            "Hymenolepis nana",
            "Dipylidium caninum"
        ],
        answer: 1,
        explanation: "Echinococcus granulosus causes cystic echinococcosis (hydatid disease). Humans acquire infection by ingesting eggs shed in dog faeces. Larvae develop into hydatid cysts, commonly in the liver and lungs."
    },
    {
        question: "The intermediate host of Taenia saginata is the:",
        options: [
            "Pig",
            "Cow",
            "Dog",
            "Freshwater fish"
        ],
        answer: 1,
        explanation: "Cattle are the intermediate hosts of Taenia saginata. Cysticerci develop in their muscles, and humans acquire taeniasis by eating inadequately cooked infected beef."
    },
    {
        question: "Which parasite causes cysticercosis in humans?",
        options: [
            "Taenia saginata",
            "Taenia solium",
            "Echinococcus multilocularis",
            "Diphyllobothrium latum"
        ],
        answer: 1,
        explanation: "Cysticercosis results from ingestion of Taenia solium eggs, usually through faecal-oral transmission or autoinfection. Larvae can develop in tissues, including the brain, causing neurocysticercosis. Eating pork containing cysticerci causes intestinal taeniasis, not cysticercosis."
    },
    {
        question: "Which parasite is associated with vitamin B12 deficiency and megaloblastic anaemia?",
        options: [
            "Diphyllobothrium latum",
            "Taenia saginata",
            "Hymenolepis nana",
            "Echinococcus granulosus"
        ],
        answer: 0,
        explanation: "Diphyllobothrium latum, now generally called Dibothriocephalus latus, is the broad fish tapeworm. It competes with the host for vitamin B12, potentially causing vitamin B12 deficiency and megaloblastic anaemia."
    },
    {
        question: "Which parasite is commonly acquired by eating raw or inadequately cooked freshwater fish and causes clonorchiasis?",
        options: [
            "Fasciola hepatica",
            "Clonorchis sinensis",
            "Schistosoma haematobium",
            "Paragonimus westermani"
        ],
        answer: 1,
        explanation: "Clonorchis sinensis is the Chinese liver fluke. Humans acquire infection by eating raw or inadequately cooked freshwater fish containing metacercariae. Chronic infection can cause biliary inflammation and is associated with cholangiocarcinoma."
    },
    
    {
        question: "Which parasite causes urinary schistosomiasis?",
        options: [
            "Schistosoma mansoni",
            "Schistosoma japonicum",
            "Schistosoma haematobium",
            "Schistosoma intercalatum"
        ],
        answer: 2,
        explanation: "Schistosoma haematobium causes urinary schistosomiasis. Adult worms inhabit the vesical venous plexus, and eggs deposited in the bladder wall cause haematuria, fibrosis and possible obstructive uropathy. Chronic infection increases the risk of squamous cell carcinoma of the bladder."
    },
    {
        question: "The infective stage of Schistosoma species to humans is the:",
        options: [
            "Egg",
            "Miracidium",
            "Cercaria",
            "Metacercaria"
        ],
        answer: 2,
        explanation: "The fork-tailed cercaria is the infective stage of Schistosoma. It is released by an infected freshwater snail and penetrates human skin during contact with contaminated freshwater."
    },
    {
        question: "Which of the following is the intermediate host of Schistosoma species?",
        options: [
            "Freshwater snail",
            "Mosquito",
            "Freshwater fish",
            "Crab"
        ],
        answer: 0,
        explanation: "Freshwater snails serve as intermediate hosts for Schistosoma species. Miracidia hatch from eggs in water, penetrate suitable snails and develop through sporocyst stages before cercariae are released."
    },
    {
        question: "Which parasite causes fascioliasis and is commonly acquired by eating raw aquatic plants?",
        options: [
            "Fasciola hepatica",
            "Clonorchis sinensis",
            "Paragonimus westermani",
            "Schistosoma mansoni"
        ],
        answer: 0,
        explanation: "Fasciola hepatica is the common liver fluke. Infection follows ingestion of metacercariae attached to aquatic plants, especially watercress. Immature flukes migrate through the liver before entering the bile ducts."
    },
    {
        question: "Which drug is the treatment of choice for Fasciola hepatica infection?",
        options: [
            "Praziquantel",
            "Albendazole",
            "Triclabendazole",
            "Ivermectin"
        ],
        answer: 2,
        explanation: "Triclabendazole is the treatment of choice for fascioliasis because it is active against both immature and adult Fasciola flukes. Praziquantel is generally ineffective against Fasciola hepatica."
    },
    {
        question: "Which parasite causes paragonimiasis, a disease commonly associated with pulmonary infection?",
        options: [
            "Fasciola hepatica",
            "Paragonimus westermani",
            "Clonorchis sinensis",
            "Schistosoma japonicum"
        ],
        answer: 1,
        explanation: "Paragonimus westermani is a lung fluke acquired by eating raw or inadequately cooked freshwater crabs or crayfish containing metacercariae. Pulmonary disease commonly produces chronic cough, chest pain and haemoptysis."
    },
    {
        question: "Which parasite is commonly associated with iron-deficiency anaemia due to intestinal blood loss?",
        options: [
            "Enterobius vermicularis",
            "Ancylostoma duodenale",
            "Ascaris lumbricoides",
            "Trichuris trichiura"
        ],
        answer: 1,
        explanation: "Ancylostoma duodenale, a hookworm, attaches to the small intestinal mucosa and feeds on blood. Chronic infection can cause significant intestinal blood loss and iron-deficiency anaemia. Necator americanus causes a similar condition."
    },
    {
        question: "Which stage of hookworm is responsible for penetrating human skin?",
        options: [
            "Egg",
            "Rhabditiform larva",
            "Filariform larva",
            "Adult worm"
        ],
        answer: 2,
        explanation: "The infective filariform (third-stage, L3) larva penetrates intact skin, commonly through bare feet. It enters the circulation, migrates through the lungs, ascends the respiratory tract and is swallowed before maturing in the small intestine."
    },
    {
        question: "Which parasite is capable of causing autoinfection, leading to persistent infection for many years?",
        options: [
            "Strongyloides stercoralis",
            "Ascaris lumbricoides",
            "Trichuris trichiura",
            "Ancylostoma duodenale"
        ],
        answer: 0,
        explanation: "Strongyloides stercoralis can undergo internal and external autoinfection. This allows infection to persist for decades. In immunosuppressed individuals, especially those receiving corticosteroids, hyperinfection and disseminated strongyloidiasis may occur."
    },
    {
        question: "Which laboratory finding is particularly associated with intestinal helminth infections, especially tissue-invasive infections?",
        options: [
            "Neutropenia",
            "Eosinophilia",
            "Thrombocytosis",
            "Basophil depletion"
        ],
        answer: 1,
        explanation: "Eosinophilia is commonly associated with tissue-invasive helminth infections because of the immune response to migrating larvae and tissue antigens. It is not universal and may be absent in some infections or in severe immunosuppression."
    },

    {
        question: "Which parasite is responsible for lymphatic filariasis?",
        options: [
            "Onchocerca volvulus",
            "Wuchereria bancrofti",
            "Loa loa",
            "Dracunculus medinensis"
        ],
        answer: 1,
        explanation: "Wuchereria bancrofti is the major cause of lymphatic filariasis. Adult worms inhabit lymphatic vessels and nodes, causing lymphatic inflammation and obstruction that may lead to lymphoedema, hydrocele and elephantiasis."
    },
    {
        question: "Which mosquito genus commonly transmits Wuchereria bancrofti in many endemic regions?",
        options: [
            "Anopheles",
            "Culex",
            "Aedes",
            "Mansonia"
        ],
        answer: 1,
        explanation: "Culex mosquitoes are important vectors of Wuchereria bancrofti in many urban endemic areas. Other mosquito genera, including Anopheles and Aedes, also transmit the parasite in different geographical regions."
    },
    {
        question: "Which parasite causes river blindness?",
        options: [
            "Loa loa",
            "Onchocerca volvulus",
            "Wuchereria bancrofti",
            "Mansonella perstans"
        ],
        answer: 1,
        explanation: "Onchocerca volvulus causes onchocerciasis, commonly called river blindness. It is transmitted by infected female Simulium blackflies, which breed in fast-flowing rivers. Adult worms form subcutaneous nodules, while microfilariae migrate through the skin and eyes."
    },
    {
        question: "Which specimen is most useful for demonstrating Onchocerca volvulus microfilariae?",
        options: [
            "Urine",
            "Skin snip",
            "Sputum",
            "Cerebrospinal fluid"
        ],
        answer: 1,
        explanation: "A skin snip is used to demonstrate Onchocerca volvulus microfilariae. The specimen is incubated in saline, allowing microfilariae to emerge and be detected microscopically. They characteristically lack a sheath."
    },
    {
        question: "Which parasite is known as the African eye worm?",
        options: [
            "Loa loa",
            "Onchocerca volvulus",
            "Wuchereria bancrofti",
            "Brugia malayi"
        ],
        answer: 0,
        explanation: "Loa loa is called the African eye worm because adult worms may migrate across the subconjunctival tissues of the eye. It is transmitted by Chrysops deer flies, and infection may also cause transient localized angioedema known as Calabar swellings."
    },
    {
        question: "Which parasite is commonly transmitted by eating undercooked pork containing encysted larvae?",
        options: [
            "Trichuris trichiura",
            "Trichinella spiralis",
            "Enterobius vermicularis",
            "Strongyloides stercoralis"
        ],
        answer: 1,
        explanation: "Trichinella spiralis is acquired by eating raw or inadequately cooked meat, particularly pork or wild game, containing encysted larvae in striated muscle. Larvae develop into adults in the intestine, and newborn larvae migrate to skeletal muscles."
    },
    {
        question: "Which clinical combination is particularly suggestive of trichinellosis?",
        options: [
            "Haematuria, dysuria and bladder fibrosis",
            "Periorbital oedema, myalgia and eosinophilia",
            "Chronic diarrhoea and steatorrhoea",
            "Hydrocephalus and intracranial calcifications"
        ],
        answer: 1,
        explanation: "Trichinellosis commonly produces fever, myalgia, periorbital or facial oedema and eosinophilia during larval migration into skeletal muscle. Severe infection may cause myocarditis or neurological complications."
    },
    {
        question: "Which protozoan parasite is responsible for trichomoniasis?",
        options: [
            "Giardia lamblia",
            "Trichomonas vaginalis",
            "Entamoeba histolytica",
            "Balantidium coli"
        ],
        answer: 1,
        explanation: "Trichomonas vaginalis causes the sexually transmitted infection trichomoniasis. It exists only as a trophozoite and has no cyst stage. Infection may cause vaginitis, urethritis and an increased risk of adverse reproductive outcomes."
    },
    {
        question: "Which statement about Trichomonas vaginalis is correct?",
        options: [
            "It has a resistant cyst stage",
            "It is transmitted mainly through contaminated drinking water",
            "It exists only as a trophozoite",
            "It is transmitted by mosquitoes"
        ],
        answer: 2,
        explanation: "Trichomonas vaginalis has no cyst stage and exists only as a trophozoite. It is transmitted mainly through sexual contact. Nucleic acid amplification tests (NAATs) are highly sensitive diagnostic methods."
    },
    {
        question: "Which parasite causes toxoplasmosis and has cats as its definitive host?",
        options: [
            "Sarcocystis hominis",
            "Toxoplasma gondii",
            "Cryptosporidium parvum",
            "Babesia microti"
        ],
        answer: 1,
        explanation: "Toxoplasma gondii is an intracellular protozoan parasite. Felids, including domestic cats, are its definitive hosts because sexual reproduction occurs in their intestinal epithelium. Humans acquire infection through ingestion of sporulated oocysts, tissue cysts in undercooked meat or transplacental transmission."
    },

    {
        question: "Which Plasmodium species is most strongly associated with severe and potentially fatal malaria?",
        options: [
            "Plasmodium malariae",
            "Plasmodium ovale",
            "Plasmodium falciparum",
            "Plasmodium vivax"
        ],
        answer: 2,
        explanation: "Plasmodium falciparum causes the most severe form of human malaria. It can produce cerebral malaria, severe anaemia, metabolic acidosis, renal impairment and other life-threatening complications. Its infected erythrocytes adhere to vascular endothelium, contributing to microvascular obstruction."
    },
    {
        question: "Which stage of Plasmodium is injected into humans by an infected female Anopheles mosquito?",
        options: [
            "Merozoite",
            "Sporozoite",
            "Gametocyte",
            "Trophozoite"
        ],
        answer: 1,
        explanation: "Sporozoites are the infective stage injected into humans during the bite of an infected female Anopheles mosquito. They travel to the liver and invade hepatocytes, where they undergo pre-erythrocytic schizogony."
    },
    {
        question: "Which Plasmodium species can cause relapses due to dormant liver forms called hypnozoites?",
        options: [
            "Plasmodium falciparum and Plasmodium malariae",
            "Plasmodium vivax and Plasmodium ovale",
            "Plasmodium falciparum and Plasmodium knowlesi",
            "Plasmodium malariae and Plasmodium knowlesi"
        ],
        answer: 1,
        explanation: "Plasmodium vivax and Plasmodium ovale form dormant hepatic hypnozoites that can reactivate weeks, months or years after the initial infection, causing relapses. Primaquine or tafenoquine can eradicate hypnozoites, but G6PD deficiency must be assessed before treatment."
    },
    {
        question: "Which Plasmodium species is classically associated with quartan malaria, with fever recurring approximately every 72 hours?",
        options: [
            "Plasmodium vivax",
            "Plasmodium falciparum",
            "Plasmodium malariae",
            "Plasmodium ovale"
        ],
        answer: 2,
        explanation: "Plasmodium malariae causes quartan malaria, traditionally characterized by fever spikes at approximately 72-hour intervals. It can persist at low levels in the bloodstream for many years and is associated with quartan malarial nephropathy."
    },
    {
        question: "Which blood film finding is classically associated with Plasmodium falciparum?",
        options: [
            "Enlarged red cells containing Schuffner's dots",
            "Multiple delicate ring forms within one red cell and crescent-shaped gametocytes",
            "Band-form trophozoites in enlarged red cells",
            "Oval red cells with fimbriated edges"
        ],
        answer: 1,
        explanation: "Plasmodium falciparum commonly shows delicate ring forms, sometimes multiple rings in a single erythrocyte, and characteristic crescent- or banana-shaped gametocytes. Infected erythrocytes are usually not enlarged."
    },
    {
        question: "Which parasite causes babesiosis and is transmitted by Ixodes ticks?",
        options: [
            "Plasmodium vivax",
            "Babesia microti",
            "Toxoplasma gondii",
            "Leishmania donovani"
        ],
        answer: 1,
        explanation: "Babesia microti is a major cause of human babesiosis, especially in parts of North America. It is transmitted by Ixodes ticks and infects red blood cells, producing fever and haemolytic anaemia. Severe disease is more likely in asplenic or immunocompromised individuals."
    },
    {
        question: "Which microscopic finding is characteristic of Babesia infection in a peripheral blood smear?",
        options: [
            "Crescent-shaped gametocytes",
            "Maltese cross tetrads within erythrocytes",
            "Intracellular amastigotes in macrophages",
            "Acid-fast oocysts in stool"
        ],
        answer: 1,
        explanation: "Babesia may form tetrads of merozoites arranged as a Maltese cross within erythrocytes. This is a highly characteristic finding, although it is not seen in every infected red cell."
    },
    {
        question: "Which intestinal protozoan produces oocysts that are immediately infectious when passed in human faeces?",
        options: [
            "Cystoisospora belli",
            "Cyclospora cayetanensis",
            "Cryptosporidium species",
            "Entamoeba histolytica"
        ],
        answer: 2,
        explanation: "Cryptosporidium oocysts are fully sporulated and infectious when passed in faeces. This permits direct person-to-person transmission and waterborne outbreaks. Cystoisospora and Cyclospora oocysts generally require environmental sporulation before becoming infectious."
    },
    {
        question: "Which staining method is commonly used to detect Cryptosporidium oocysts in stool specimens?",
        options: [
            "Gram staining",
            "Modified Ziehl-Neelsen staining",
            "India ink staining",
            "Albert staining"
        ],
        answer: 1,
        explanation: "Cryptosporidium oocysts are acid-fast and can be detected using modified Ziehl-Neelsen or modified Kinyoun staining. They appear as small, round, pink-to-red oocysts against a contrasting background."
    },
    {
        question: "Which intestinal coccidian parasite is particularly associated with prolonged watery diarrhoea in patients with advanced HIV infection?",
        options: [
            "Cryptosporidium species",
            "Balantidium coli",
            "Trichomonas vaginalis",
            "Entamoeba coli"
        ],
        answer: 0,
        explanation: "Cryptosporidium causes profuse watery diarrhoea, which may become chronic and life-threatening in patients with advanced HIV infection. Severe immunosuppression can also permit biliary and respiratory involvement. Immune restoration with antiretroviral therapy is central to management in people with HIV."
    },

    {
        question: "Which combination represents the classic congenital toxoplasmosis triad?",
        options: [
            "Microcephaly, cataracts and deafness",
            "Chorioretinitis, hydrocephalus and intracranial calcifications",
            "Hydrocephalus, cleft palate and hepatomegaly",
            "Retinitis, nephritis and cardiomegaly"
        ],
        answer: 1,
        explanation: "The classic triad of congenital toxoplasmosis consists of chorioretinitis, hydrocephalus and intracranial calcifications. Congenital infection may also cause seizures, developmental impairment and other neurological abnormalities."
    },
    {
        question: "Which form of Toxoplasma gondii is responsible for rapid multiplication during acute infection?",
        options: [
            "Bradyzoite",
            "Tachyzoite",
            "Sporozoite",
            "Oocyst"
        ],
        answer: 1,
        explanation: "Tachyzoites are the rapidly multiplying forms of Toxoplasma gondii found during acute infection. They invade and multiply within nucleated cells. Bradyzoites multiply slowly within tissue cysts during chronic infection."
    },
    {
        question: "Which parasite is a major cause of cerebral toxoplasmosis in patients with advanced HIV infection?",
        options: [
            "Cryptosporidium parvum",
            "Toxoplasma gondii",
            "Giardia lamblia",
            "Cyclospora cayetanensis"
        ],
        answer: 1,
        explanation: "Reactivation of latent Toxoplasma gondii infection in severely immunocompromised patients can cause toxoplasmic encephalitis. Patients may develop headache, fever, seizures and focal neurological deficits. Brain imaging commonly reveals multiple ring-enhancing lesions."
    },
    {
        question: "Which stain is commonly used to demonstrate Pneumocystis jirovecii cyst forms in respiratory specimens?",
        options: [
            "India ink",
            "Gomori methenamine silver stain",
            "Albert stain",
            "Modified Ziehl-Neelsen stain"
        ],
        answer: 1,
        explanation: "Gomori methenamine silver (GMS) stain highlights the cyst walls of Pneumocystis jirovecii. Respiratory specimens such as induced sputum or bronchoalveolar lavage fluid are examined. Direct fluorescent antibody staining and PCR are also useful diagnostic methods."
    },
    {
        question: "Pneumocystis jirovecii pneumonia is particularly associated with which clinical setting?",
        options: [
            "Advanced HIV infection with severe CD4 lymphocyte depletion",
            "Iron-deficiency anaemia",
            "Uncomplicated intestinal helminth infection",
            "Acute urinary schistosomiasis"
        ],
        answer: 0,
        explanation: "Pneumocystis jirovecii pneumonia (PJP) is an important opportunistic infection in people with advanced HIV infection, especially when CD4 counts fall below 200 cells/µL. It typically presents with progressive dyspnoea, dry cough, fever and hypoxaemia."
    },
    {
        question: "Which free-living amoeba causes primary amoebic meningoencephalitis after exposure to contaminated warm freshwater?",
        options: [
            "Acanthamoeba castellanii",
            "Naegleria fowleri",
            "Entamoeba coli",
            "Endolimax nana"
        ],
        answer: 1,
        explanation: "Naegleria fowleri causes primary amoebic meningoencephalitis (PAM). Infection occurs when contaminated water enters the nose, allowing the amoeba to migrate along the olfactory nerves into the brain. The disease is rapidly progressive and usually severe."
    },
    {
        question: "Which statement correctly describes the route of infection by Naegleria fowleri?",
        options: [
            "Ingestion of contaminated food",
            "Penetration through intact skin",
            "Entry of contaminated water through the nose",
            "Bite of an infected mosquito"
        ],
        answer: 2,
        explanation: "Naegleria fowleri enters the body when contaminated water is forced into the nasal passages, often during swimming or other freshwater activities. It migrates through the olfactory nerves to the central nervous system. Drinking contaminated water does not ordinarily cause infection."
    },
    {
        question: "Which free-living amoeba is associated with granulomatous amoebic encephalitis and amoebic keratitis?",
        options: [
            "Naegleria fowleri",
            "Acanthamoeba species",
            "Entamoeba histolytica",
            "Giardia lamblia"
        ],
        answer: 1,
        explanation: "Acanthamoeba species can cause granulomatous amoebic encephalitis, particularly in immunocompromised individuals, and amoebic keratitis, especially in contact lens users. Both trophozoites and resistant cysts may be present in infected tissues."
    },
    {
        question: "Which parasite is classically associated with the production of a strawberry-like appearance of the cervix?",
        options: [
            "Giardia lamblia",
            "Trichomonas vaginalis",
            "Entamoeba histolytica",
            "Leishmania donovani"
        ],
        answer: 1,
        explanation: "Trichomonas vaginalis can cause punctate cervical haemorrhages, producing the characteristic strawberry cervix appearance. This finding is suggestive but is not present in every infected woman."
    },
    {
        question: "Which intestinal protozoan is commonly associated with greasy, foul-smelling stools and malabsorption?",
        options: [
            "Giardia lamblia",
            "Balantidium coli",
            "Entamoeba coli",
            "Trichomonas vaginalis"
        ],
        answer: 0,
        explanation: "Giardia lamblia attaches to the duodenal and jejunal mucosa using its ventral adhesive disc. It may interfere with nutrient absorption and cause bloating, flatulence, steatorrhoea and weight loss."
    },

    {
        question: "Which parasite is associated with trophozoites containing ingested red blood cells?",
        options: [
            "Entamoeba coli",
            "Entamoeba histolytica",
            "Endolimax nana",
            "Iodamoeba bütschlii"
        ],
        answer: 1,
        explanation: "Entamoeba histolytica trophozoites may contain ingested erythrocytes, a highly characteristic finding that strongly supports invasive amoebiasis. This feature helps distinguish it from non-invasive intestinal amoebae."
    },
    {
        question: "Which specimen is particularly useful for diagnosing Enterobius vermicularis infection?",
        options: [
            "Early morning perianal adhesive tape specimen",
            "Midstream urine",
            "Sputum",
            "Blood culture"
        ],
        answer: 0,
        explanation: "The perianal adhesive tape test (Graham test) is used to detect Enterobius vermicularis eggs deposited around the anus at night. It should ideally be performed early in the morning before bathing or defecation."
    },
    {
        question: "Which parasite has an egg characterized by bipolar plugs?",
        options: [
            "Ascaris lumbricoides",
            "Trichuris trichiura",
            "Enterobius vermicularis",
            "Ancylostoma duodenale"
        ],
        answer: 1,
        explanation: "Trichuris trichiura eggs are barrel- or lemon-shaped with prominent bipolar mucus plugs. They are passed unembryonated in faeces and become infective after developing in suitable soil conditions."
    },
    {
        question: "Which parasite is associated with the development of rectal prolapse in children with heavy infection?",
        options: [
            "Trichuris trichiura",
            "Enterobius vermicularis",
            "Taenia saginata",
            "Hymenolepis diminuta"
        ],
        answer: 0,
        explanation: "Heavy Trichuris trichiura infection can cause chronic colitis, bloody diarrhoea, anaemia, growth impairment and rectal prolapse, particularly in children."
    },
    {
        question: "Which parasite is commonly acquired by ingesting embryonated eggs from soil contaminated with dog or cat faeces and can cause visceral larva migrans?",
        options: [
            "Toxocara canis",
            "Trichuris trichiura",
            "Ancylostoma duodenale",
            "Taenia solium"
        ],
        answer: 0,
        explanation: "Toxocara canis is a dog roundworm whose eggs may contaminate soil. Humans become accidental hosts after ingesting embryonated eggs. Larvae migrate through tissues, producing visceral, ocular or covert toxocariasis."
    },
    {
        question: "Which parasite is commonly associated with ocular larva migrans?",
        options: [
            "Toxocara canis",
            "Strongyloides stercoralis",
            "Wuchereria bancrofti",
            "Schistosoma haematobium"
        ],
        answer: 0,
        explanation: "Toxocara canis can cause ocular larva migrans when larvae migrate into ocular tissues. It may produce unilateral visual impairment, retinal granuloma and inflammation, sometimes mimicking retinoblastoma."
    },
    {
        question: "Which cestode has a scolex with four suckers and an armed rostellum?",
        options: [
            "Taenia saginata",
            "Taenia solium",
            "Diphyllobothrium latum",
            "Echinococcus granulosus"
        ],
        answer: 1,
        explanation: "Taenia solium has four suckers and an armed rostellum bearing a double row of hooks. Taenia saginata has four suckers but lacks an armed rostellum."
    },
    {
        question: "Which parasite is commonly called the dwarf tapeworm?",
        options: [
            "Hymenolepis diminuta",
            "Hymenolepis nana",
            "Dipylidium caninum",
            "Taenia saginata"
        ],
        answer: 1,
        explanation: "Hymenolepis nana is known as the dwarf tapeworm because of its small adult size. It can complete its life cycle in a single human host and may cause autoinfection, allowing heavy infections to develop."
    },
    {
        question: "Which parasite is commonly transmitted to humans through accidental ingestion of infected fleas?",
        options: [
            "Dipylidium caninum",
            "Taenia solium",
            "Echinococcus granulosus",
            "Hymenolepis nana"
        ],
        answer: 0,
        explanation: "Dipylidium caninum is a dog and cat tapeworm. Humans, especially young children, become infected by accidentally swallowing infected fleas containing cysticercoid larvae. Its characteristic egg packets may be found in faeces."
    },
    {
        question: "Which parasite causes dracunculiasis (Guinea worm disease)?",
        options: [
            "Loa loa",
            "Dracunculus medinensis",
            "Onchocerca volvulus",
            "Wuchereria bancrofti"
        ],
        answer: 1,
        explanation: "Dracunculus medinensis causes Guinea worm disease. Infection follows ingestion of drinking water containing infected copepods (Cyclops). The gravid female worm eventually migrates to the skin, usually of the lower limb, and emerges through a painful blister."
    },

    {
        question: "Which parasite is associated with the production of large, operculated eggs in stool and infection acquired from raw aquatic plants?",
        options: [
            "Fasciola hepatica",
            "Schistosoma haematobium",
            "Enterobius vermicularis",
            "Taenia solium"
        ],
        answer: 0,
        explanation: "Fasciola hepatica produces large, oval, operculated eggs that are passed in faeces. Humans acquire infection by ingesting metacercariae attached to aquatic vegetation, particularly watercress."
    },
    {
        question: "Which parasite is associated with the characteristic lateral spine on its eggs?",
        options: [
            "Schistosoma haematobium",
            "Schistosoma mansoni",
            "Schistosoma japonicum",
            "Fasciola hepatica"
        ],
        answer: 1,
        explanation: "Schistosoma mansoni eggs have a prominent lateral spine. They are commonly detected in stool specimens and are associated with intestinal and hepatosplenic schistosomiasis."
    },
    {
        question: "Which Schistosoma species produces eggs with a prominent terminal spine?",
        options: [
            "Schistosoma mansoni",
            "Schistosoma japonicum",
            "Schistosoma haematobium",
            "Schistosoma mekongi"
        ],
        answer: 2,
        explanation: "Schistosoma haematobium eggs have a characteristic terminal spine and are usually detected in urine, particularly in terminal urine specimens collected around midday. They are associated with urinary schistosomiasis."
    },
    {
        question: "Which parasite is associated with eggs that have a small lateral knob or rudimentary spine?",
        options: [
            "Schistosoma japonicum",
            "Schistosoma haematobium",
            "Schistosoma mansoni",
            "Paragonimus westermani"
        ],
        answer: 0,
        explanation: "Schistosoma japonicum eggs are relatively rounded and have a small lateral knob or rudimentary spine. They are passed in faeces and may cause severe hepatosplenic disease."
    },
    {
        question: "Which parasite is commonly acquired by eating raw or undercooked freshwater crabs or crayfish?",
        options: [
            "Paragonimus westermani",
            "Clonorchis sinensis",
            "Fasciola hepatica",
            "Schistosoma mansoni"
        ],
        answer: 0,
        explanation: "Paragonimus westermani is acquired by ingesting metacercariae in raw or inadequately cooked freshwater crabs or crayfish. The adult flukes typically reside in the lungs and may cause chronic cough and haemoptysis."
    },
    {
        question: "Which parasite is associated with a fish-borne infection of the biliary tract?",
        options: [
            "Clonorchis sinensis",
            "Fasciola hepatica",
            "Paragonimus westermani",
            "Schistosoma haematobium"
        ],
        answer: 0,
        explanation: "Clonorchis sinensis is transmitted through raw or inadequately cooked freshwater fish containing metacercariae. Adult worms inhabit the intrahepatic bile ducts and may cause cholangitis, biliary obstruction and cholangiocarcinoma."
    },
    {
        question: "Which diagnostic method is particularly useful for detecting microfilariae of Wuchereria bancrofti?",
        options: [
            "Nocturnal peripheral blood examination",
            "Morning urine microscopy",
            "Skin snip examination",
            "Sputum microscopy"
        ],
        answer: 0,
        explanation: "In many endemic regions, Wuchereria bancrofti microfilariae show nocturnal periodicity. Peripheral blood is therefore commonly collected at night for microscopic examination. Circulating filarial antigen tests are also useful and are not restricted by this periodicity."
    },
    {
        question: "Which laboratory technique is commonly used to detect Giardia lamblia cysts and trophozoites?",
        options: [
            "Stool microscopy",
            "Blood culture",
            "Urine dipstick",
            "Skin biopsy"
        ],
        answer: 0,
        explanation: "Stool microscopy can demonstrate Giardia cysts and trophozoites. Because parasite shedding may be intermittent, examination of multiple stool specimens improves sensitivity. Stool antigen detection and nucleic acid amplification tests are also useful."
    },
    {
        question: "Which parasite is associated with a diagnostic trophozoite containing a large kidney-shaped macronucleus?",
        options: [
            "Balantidium coli",
            "Entamoeba histolytica",
            "Giardia lamblia",
            "Trichomonas vaginalis"
        ],
        answer: 0,
        explanation: "Balantidium coli trophozoites possess a large kidney-shaped macronucleus, a smaller micronucleus and numerous cilia. The organism is the largest protozoan parasite known to infect humans."
    },
    {
        question: "Which parasite is a common non-pathogenic intestinal amoeba and may be distinguished from Entamoeba histolytica by its mature cyst containing up to eight nuclei?",
        options: [
            "Entamoeba coli",
            "Entamoeba histolytica",
            "Entamoeba gingivalis",
            "Naegleria fowleri"
        ],
        answer: 0,
        explanation: "Entamoeba coli is generally a non-pathogenic intestinal amoeba. Its mature cyst typically contains eight nuclei, compared with the mature quadrinucleate cyst of Entamoeba histolytica. Its presence usually indicates faecal contamination rather than invasive amoebiasis."
    },

    {
        question: "Which intestinal amoeba has a mature cyst containing a large glycogen vacuole that is particularly prominent with iodine staining?",
        options: [
            "Iodamoeba bütschlii",
            "Entamoeba coli",
            "Entamoeba histolytica",
            "Endolimax nana"
        ],
        answer: 0,
        explanation: "Iodamoeba bütschlii has a characteristic large glycogen vacuole in its cyst, which stains deeply with iodine. It is generally regarded as a non-pathogenic intestinal amoeba."
    },
    {
        question: "Which intestinal amoeba is characterized by a mature cyst containing four nuclei and a large blot-like karyosome?",
        options: [
            "Endolimax nana",
            "Entamoeba histolytica",
            "Entamoeba coli",
            "Iodamoeba bütschlii"
        ],
        answer: 0,
        explanation: "Endolimax nana is a small, generally non-pathogenic intestinal amoeba. Its mature cyst typically contains four nuclei with prominent blot-like karyosomes and no peripheral chromatin."
    },
    {
        question: "Which parasite has no cyst stage and is transmitted through sexual contact?",
        options: [
            "Giardia lamblia",
            "Trichomonas vaginalis",
            "Entamoeba histolytica",
            "Balantidium coli"
        ],
        answer: 1,
        explanation: "Trichomonas vaginalis exists only as a trophozoite and has no cyst stage. It is transmitted mainly through sexual contact and commonly infects the genitourinary tract."
    },
    {
        question: "Which parasite has a characteristic ventral adhesive disc that enables attachment to the intestinal mucosa?",
        options: [
            "Giardia lamblia",
            "Entamoeba histolytica",
            "Cryptosporidium parvum",
            "Balantidium coli"
        ],
        answer: 0,
        explanation: "Giardia lamblia possesses a ventral adhesive disc that allows trophozoites to attach to the small intestinal mucosa. This attachment contributes to malabsorption and gastrointestinal symptoms."
    },
    {
        question: "Which stage of Entamoeba histolytica is primarily responsible for tissue invasion?",
        options: [
            "Mature cyst",
            "Trophozoite",
            "Immature cyst",
            "Sporozoite"
        ],
        answer: 1,
        explanation: "The trophozoite is the invasive stage of Entamoeba histolytica. It can penetrate the colonic mucosa and spread through the portal circulation to the liver, causing amoebic liver abscess."
    },
    {
        question: "Which parasite causes amoebic liver abscess, classically described as having anchovy-sauce-like material?",
        options: [
            "Entamoeba coli",
            "Entamoeba histolytica",
            "Giardia lamblia",
            "Balantidium coli"
        ],
        answer: 1,
        explanation: "Entamoeba histolytica can spread from the colon to the liver through the portal circulation, causing an amoebic liver abscess. The aspirated material is classically described as thick, brown, anchovy-sauce-like material, although this appearance is not diagnostic by itself."
    },
    {
        question: "Which parasite is associated with a falling-leaf motility of trophozoites?",
        options: [
            "Trichomonas vaginalis",
            "Giardia lamblia",
            "Balantidium coli",
            "Entamoeba histolytica"
        ],
        answer: 1,
        explanation: "Giardia lamblia trophozoites demonstrate characteristic falling-leaf or tumbling motility when examined in a fresh stool specimen. This is a useful microscopic identification feature."
    },
    {
        question: "Which parasite is transmitted through the bite of an infected tsetse fly?",
        options: [
            "Trypanosoma cruzi",
            "Trypanosoma brucei",
            "Leishmania donovani",
            "Babesia microti"
        ],
        answer: 1,
        explanation: "Trypanosoma brucei species are transmitted by infected tsetse flies of the genus Glossina. They cause African trypanosomiasis, which may progress from haemolymphatic disease to central nervous system involvement."
    },
    {
        question: "Which parasite is transmitted by reduviid (triatomine) bugs?",
        options: [
            "Trypanosoma brucei",
            "Trypanosoma cruzi",
            "Leishmania tropica",
            "Plasmodium falciparum"
        ],
        answer: 1,
        explanation: "Trypanosoma cruzi is transmitted mainly by triatomine (reduviid) bugs. Infection usually occurs when parasite-containing bug faeces contaminate the bite wound or mucous membranes."
    },
    {
        question: "Which form of Trypanosoma cruzi is commonly found inside human tissue cells?",
        options: [
            "Amastigote",
            "Promastigote",
            "Epimastigote",
            "Sporozoite"
        ],
        answer: 0,
        explanation: "Trypanosoma cruzi amastigotes multiply intracellularly in human tissues, including cardiac and smooth muscle cells. They later transform into trypomastigotes, which can enter the bloodstream and infect other cells."
    },

    {
        question: "Which laboratory method is considered the standard microscopic approach for diagnosing malaria?",
        options: [
            "Urine microscopy",
            "Thick and thin peripheral blood films",
            "Stool microscopy",
            "Cerebrospinal fluid culture"
        ],
        answer: 1,
        explanation: "Thick and thin Giemsa-stained blood films are the standard microscopic approach for malaria diagnosis. Thick films are more sensitive for detecting parasites, while thin films help identify the Plasmodium species and estimate parasitaemia."
    },
    {
        question: "Which Plasmodium species characteristically produces enlarged red blood cells containing Schuffner's dots?",
        options: [
            "Plasmodium falciparum",
            "Plasmodium vivax",
            "Plasmodium malariae",
            "Plasmodium knowlesi"
        ],
        answer: 1,
        explanation: "Plasmodium vivax infects reticulocytes and commonly enlarges infected erythrocytes. Schuffner's dots are visible in stained blood films and are a useful morphological clue."
    },
    {
        question: "Which Plasmodium species is capable of producing a 24-hour erythrocytic cycle?",
        options: [
            "Plasmodium falciparum",
            "Plasmodium vivax",
            "Plasmodium knowlesi",
            "Plasmodium malariae"
        ],
        answer: 2,
        explanation: "Plasmodium knowlesi has an approximately 24-hour erythrocytic cycle and can cause rapidly progressive, severe malaria. It is a zoonotic malaria parasite associated with macaques in Southeast Asia."
    },
    {
        question: "Which diagnostic finding is most characteristic of Plasmodium malariae?",
        options: [
            "Banana-shaped gametocytes",
            "Band-form trophozoites in erythrocytes",
            "Multiple delicate ring forms in one erythrocyte",
            "Maltese cross tetrads"
        ],
        answer: 1,
        explanation: "Plasmodium malariae may produce characteristic band-form trophozoites that stretch across erythrocytes. Its infected red cells are usually not enlarged."
    },
    {
        question: "Which tapeworm possesses a scolex with two longitudinal sucking grooves called bothria?",
        options: [
            "Taenia solium",
            "Dibothriocephalus latus",
            "Hymenolepis nana",
            "Echinococcus granulosus"
        ],
        answer: 1,
        explanation: "Dibothriocephalus latus, formerly known as Diphyllobothrium latum, is a pseudophyllidean cestode. Its scolex has two longitudinal bothria rather than the four suckers characteristic of many cyclophyllidean tapeworms."
    },
    {
        question: "Which feature is characteristic of the gravid proglottids of Taenia saginata?",
        options: [
            "Fewer than five lateral uterine branches on each side",
            "Approximately 15–30 lateral uterine branches on each side",
            "A single large lateral spine",
            "Two opercula at opposite ends"
        ],
        answer: 1,
        explanation: "Gravid proglottids of Taenia saginata typically have approximately 15–30 lateral uterine branches on each side of the central uterine stem. Taenia solium generally has fewer branches, commonly 7–13 on each side."
    },
    {
        question: "Which parasite is the definitive host of Echinococcus granulosus?",
        options: [
            "Human",
            "Sheep",
            "Dog and other canids",
            "Cattle"
        ],
        answer: 2,
        explanation: "Dogs and other canids are the definitive hosts of Echinococcus granulosus, with adult tapeworms living in the small intestine. Sheep and other herbivores are common intermediate hosts. Humans are accidental intermediate hosts."
    },
    {
        question: "Which complication may occur if a hydatid cyst ruptures?",
        options: [
            "Severe allergic reaction and secondary dissemination",
            "Iron-deficiency anaemia only",
            "Urinary obstruction only",
            "Vitamin B12 deficiency"
        ],
        answer: 0,
        explanation: "Rupture of an Echinococcus hydatid cyst can release antigenic fluid, potentially causing anaphylaxis. Released viable protoscolices may also establish secondary cysts in other tissues."
    },
    {
        question: "Which parasite is associated with a sheathed microfilaria in peripheral blood and nocturnal periodicity?",
        options: [
            "Onchocerca volvulus",
            "Wuchereria bancrofti",
            "Loa loa",
            "Dracunculus medinensis"
        ],
        answer: 1,
        explanation: "Wuchereria bancrofti microfilariae are sheathed and commonly show nocturnal periodicity in many endemic regions. They are detected in peripheral blood, especially in night-time specimens."
    },
    {
        question: "Which parasite is commonly diagnosed by demonstrating microfilariae in a skin snip rather than peripheral blood?",
        options: [
            "Wuchereria bancrofti",
            "Loa loa",
            "Onchocerca volvulus",
            "Brugia malayi"
        ],
        answer: 2,
        explanation: "Onchocerca volvulus microfilariae are found mainly in the skin and ocular tissues rather than circulating in peripheral blood. A skin snip is therefore an important diagnostic specimen."
    },

    {
        question: "Which parasite causes brugian filariasis?",
        options: [
            "Brugia malayi",
            "Onchocerca volvulus",
            "Loa loa",
            "Dracunculus medinensis"
        ],
        answer: 0,
        explanation: "Brugia malayi causes brugian lymphatic filariasis. It is transmitted by infected mosquitoes and affects lymphatic vessels, particularly in parts of South and Southeast Asia."
    },
    {
        question: "Which parasite is associated with Calabar swellings?",
        options: [
            "Wuchereria bancrofti",
            "Loa loa",
            "Onchocerca volvulus",
            "Mansonella perstans"
        ],
        answer: 1,
        explanation: "Loa loa causes transient, localized angioedematous swellings known as Calabar swellings. These result from inflammatory reactions to migrating adult worms in subcutaneous tissues."
    },
    {
        question: "Which parasite is transmitted by Chrysops deer flies?",
        options: [
            "Loa loa",
            "Onchocerca volvulus",
            "Wuchereria bancrofti",
            "Brugia malayi"
        ],
        answer: 0,
        explanation: "Loa loa is transmitted by Chrysops species, commonly called deer flies or mango flies. The flies transmit infective third-stage larvae during blood feeding."
    },
    {
        question: "Which intestinal nematode is characterized by a long whip-like body with a thin anterior end?",
        options: [
            "Ascaris lumbricoides",
            "Trichuris trichiura",
            "Enterobius vermicularis",
            "Ancylostoma duodenale"
        ],
        answer: 1,
        explanation: "Trichuris trichiura is called the whipworm because its anterior portion is long and slender while its posterior portion is thicker. Adult worms inhabit the caecum and colon."
    },
    {
        question: "Which parasite is commonly associated with pulmonary migration during its life cycle?",
        options: [
            "Ascaris lumbricoides",
            "Enterobius vermicularis",
            "Taenia saginata",
            "Hymenolepis nana"
        ],
        answer: 0,
        explanation: "Ascaris lumbricoides larvae migrate through the liver and lungs after hatching in the small intestine. Pulmonary migration may cause transient cough, fever and eosinophilic pneumonitis known as Loeffler syndrome."
    },
    {
        question: "Which stage of Strongyloides stercoralis is commonly identified in stool specimens?",
        options: [
            "Embryonated egg",
            "Rhabditiform larva",
            "Adult female only",
            "Cercaria"
        ],
        answer: 1,
        explanation: "Rhabditiform larvae are commonly detected in stool specimens from patients with uncomplicated intestinal strongyloidiasis. Filariform larvae may be found in stool in severe hyperinfection, and specialized methods such as the Baermann technique can improve detection."
    },
    {
        question: "Which parasite can cause hyperinfection syndrome in patients receiving corticosteroid therapy?",
        options: [
            "Strongyloides stercoralis",
            "Trichuris trichiura",
            "Enterobius vermicularis",
            "Taenia saginata"
        ],
        answer: 0,
        explanation: "Strongyloides stercoralis can cause life-threatening hyperinfection syndrome in immunosuppressed individuals, especially those receiving corticosteroids. Accelerated autoinfection leads to massive larval migration, often involving the gastrointestinal and respiratory tracts."
    },
    {
        question: "Which cestode can complete its life cycle in a single human host without requiring an intermediate host?",
        options: [
            "Taenia saginata",
            "Hymenolepis nana",
            "Echinococcus granulosus",
            "Dibothriocephalus latus"
        ],
        answer: 1,
        explanation: "Hymenolepis nana can complete its life cycle directly in humans. Eggs hatch in the intestine, and larvae develop in intestinal villi before becoming adult worms. Autoinfection may occur, resulting in persistent or heavy infection."
    },
    {
        question: "Which parasite is associated with the development of cysticercoid larvae inside insects?",
        options: [
            "Hymenolepis diminuta",
            "Taenia solium",
            "Echinococcus granulosus",
            "Taenia saginata"
        ],
        answer: 0,
        explanation: "Hymenolepis diminuta requires an arthropod intermediate host, such as a grain beetle or flea. Cysticercoid larvae develop in the insect, and humans or rodents become infected by ingesting the infected arthropod."
    },
    {
        question: "Which parasite is commonly associated with cerebral coenurosis caused by larval cysts?",
        options: [
            "Taenia saginata",
            "Taenia multiceps",
            "Hymenolepis nana",
            "Dipylidium caninum"
        ],
        answer: 1,
        explanation: "Taenia multiceps produces the larval stage known as Coenurus cerebralis. It normally develops in the central nervous system of sheep and other intermediate hosts. Humans can become accidental intermediate hosts, although human coenurosis is rare."
    },

    {
        question: "Which parasite is the most common cause of human intestinal sarcocystosis?",
        options: [
            "Sarcocystis hominis",
            "Sarcocystis nesbitti",
            "Toxoplasma gondii",
            "Cryptosporidium parvum"
        ],
        answer: 0,
        explanation: "Sarcocystis hominis causes intestinal sarcocystosis in humans following ingestion of raw or undercooked beef containing sarcocysts."
    },
    {
        question: "Humans acquire intestinal Sarcocystis hominis infection primarily by:",
        options: [
            "Ingesting sporocysts in contaminated water",
            "Eating raw or undercooked beef containing sarcocysts",
            "Mosquito bites",
            "Skin penetration by cercariae"
        ],
        answer: 1,
        explanation: "Humans are definitive hosts for S. hominis. Infection follows ingestion of sarcocysts in inadequately cooked beef."
    },
    {
        question: "Which stage of Sarcocystis hominis is typically detected in human stool?",
        options: [
            "Tachyzoites",
            "Microfilariae",
            "Sporocysts or sporulated oocysts",
            "Cercariae"
        ],
        answer: 2,
        explanation: "Humans develop intestinal infection after eating infected beef. Sporulated oocysts and sporocysts are passed in faeces and may be detected by stool examination."
    },
    {
        question: "Blastocystis species are most commonly identified in clinical specimens using:",
        options: [
            "Stool microscopy",
            "Blood culture",
            "Urine microscopy",
            "Skin snip examination"
        ],
        answer: 0,
        explanation: "Blastocystis organisms may be detected in stool using direct wet mounts and stained preparations. Concentration methods and molecular tests can improve detection."
    },
    {
        question: "Which form of Blastocystis is commonly described as having a large central vacuole?",
        options: [
            "Cyst form",
            "Vacuolar form",
            "Trophozoite of Entamoeba",
            "Sporozoite form"
        ],
        answer: 1,
        explanation: "The vacuolar form is a characteristic form of Blastocystis, with a large central body or vacuole and a thin peripheral rim of cytoplasm containing nuclei."
    },
    {
        question: "Which statement about Blastocystis species is most accurate?",
        options: [
            "They are transmitted exclusively by mosquito bites",
            "They are intestinal organisms transmitted mainly through the faecal–oral route",
            "They invade red blood cells",
            "They require a freshwater snail intermediate host"
        ],
        answer: 1,
        explanation: "Blastocystis is an intestinal protist transmitted mainly by ingestion of cysts through contaminated food or water. Its role in gastrointestinal symptoms varies, and asymptomatic carriage is common."
    },
    {
        question: "Which parasite is classically associated with rectal prolapse in children with heavy infection?",
        options: [
            "Trichuris trichiura",
            "Enterobius vermicularis",
            "Ancylostoma duodenale",
            "Hymenolepis nana"
        ],
        answer: 0,
        explanation: "Heavy Trichuris infection can cause chronic colitis, tenesmus, bloody diarrhoea and rectal prolapse, particularly in children."
    },
    {
        question: "Which laboratory finding is particularly associated with tissue-invasive helminth infections?",
        options: [
            "Eosinophilia",
            "Severe neutropenia",
            "Thrombocytosis in every case",
            "Absence of inflammatory cells"
        ],
        answer: 0,
        explanation: "Eosinophilia is a useful clue in many tissue-invasive helminth infections, particularly during larval migration. It is not present in every parasitic infection."
    },
    {
        question: "Which parasite is associated with hydatid disease involving the liver and lungs?",
        options: [
            "Echinococcus granulosus",
            "Taenia saginata",
            "Hymenolepis diminuta",
            "Dipylidium caninum"
        ],
        answer: 0,
        explanation: "Echinococcus granulosus causes cystic echinococcosis. Hydatid cysts commonly develop in the liver and lungs, although other organs may also be affected."
    },
    {
        question: "Which drug is commonly used as part of treatment for uncomplicated intestinal giardiasis?",
        options: [
            "Metronidazole",
            "Praziquantel",
            "Ivermectin",
            "Diethylcarbamazine"
        ],
        answer: 0,
        explanation: "Metronidazole is a commonly used treatment for giardiasis. Tinidazole and nitazoxanide are other treatment options, depending on availability and clinical circumstances."
    },

    {
        question: "Which parasite is the causative agent of visceral leishmaniasis (kala-azar)?",
        options: [
            "Leishmania tropica",
            "Leishmania donovani",
            "Leishmania major",
            "Leishmania braziliensis"
        ],
        answer: 1,
        explanation: "Leishmania donovani is a major cause of visceral leishmaniasis, a systemic infection involving the spleen, liver and bone marrow."
    },
    {
        question: "Which clinical feature is particularly characteristic of visceral leishmaniasis?",
        options: [
            "Massive splenomegaly",
            "Acute haematuria",
            "Periorbital oedema",
            "Hydatid cyst formation"
        ],
        answer: 0,
        explanation: "Visceral leishmaniasis commonly causes prolonged fever, weight loss, hepatosplenomegaly (often marked splenomegaly), pancytopenia and hypergammaglobulinaemia."
    },
    {
        question: "The diagnostic amastigote form of Leishmania is also known as:",
        options: [
            "Leptomonad form",
            "LD body",
            "Cercarial form",
            "Hypnozoite"
        ],
        answer: 1,
        explanation: "Leishmania amastigotes, historically called Leishman-Donovan (LD) bodies, are intracellular forms found within macrophages. They contain a nucleus and kinetoplast."
    },
    {
        question: "Which specimen is particularly useful for demonstrating Leishmania donovani amastigotes in visceral leishmaniasis?",
        options: [
            "Bone marrow aspirate",
            "Urine sample",
            "Sputum sample",
            "Skin scraping only"
        ],
        answer: 0,
        explanation: "Amastigotes can be demonstrated in bone marrow aspirates using Giemsa-stained preparations. Splenic aspirates may be more sensitive but carry a greater risk of haemorrhage."
    },
    {
        question: "Which insect transmits Leishmania parasites to humans?",
        options: [
            "Female sandfly",
            "Female Anopheles mosquito",
            "Tsetse fly",
            "Triatomine bug"
        ],
        answer: 0,
        explanation: "Leishmania parasites are transmitted through the bite of infected female phlebotomine sandflies. The infective stage injected into humans is the metacyclic promastigote."
    },
    {
        question: "Which form of Leishmania multiplies within human macrophages?",
        options: [
            "Promastigote",
            "Amastigote",
            "Sporozoite",
            "Epimastigote"
        ],
        answer: 1,
        explanation: "After entering macrophages, promastigotes transform into amastigotes, which multiply intracellularly by binary fission."
    },
    {
        question: "Which parasite causes American trypanosomiasis (Chagas disease)?",
        options: [
            "Trypanosoma brucei gambiense",
            "Trypanosoma cruzi",
            "Trypanosoma brucei rhodesiense",
            "Leishmania donovani"
        ],
        answer: 1,
        explanation: "Trypanosoma cruzi causes Chagas disease, which occurs mainly in Latin America but can also be encountered elsewhere through migration and other transmission routes."
    },
    {
        question: "The usual route of transmission of Trypanosoma cruzi by triatomine bugs involves:",
        options: [
            "Injection of parasites in mosquito saliva",
            "Contamination of the bite wound or mucosa with infected bug faeces",
            "Penetration of intact skin by cercariae",
            "Inhalation of airborne cysts"
        ],
        answer: 1,
        explanation: "Infected triatomine bugs defecate during or after feeding. Parasites in their faeces enter through the bite wound, scratched skin or mucous membranes."
    },
    {
        question: "Which organ is particularly affected in chronic Chagas disease, potentially leading to dilated cardiomyopathy?",
        options: [
            "Heart",
            "Thyroid gland",
            "Pancreas",
            "Spleen only"
        ],
        answer: 0,
        explanation: "Chronic Chagas disease can cause conduction abnormalities, arrhythmias, apical aneurysms and dilated cardiomyopathy, sometimes resulting in heart failure or sudden cardiac death."
    },
    {
        question: "Which tissue form of Trypanosoma cruzi is responsible for intracellular multiplication in humans?",
        options: [
            "Amastigote",
            "Promastigote",
            "Microfilaria",
            "Cercaria"
        ],
        answer: 0,
        explanation: "Trypanosoma cruzi enters host cells and transforms into intracellular amastigotes, which multiply by binary fission before differentiating into bloodstream trypomastigotes."
    },

    {
        question: "Which parasite is the principal cause of African sleeping sickness?",
        options: [
            "Trypanosoma cruzi",
            "Trypanosoma brucei",
            "Leishmania donovani",
            "Babesia microti"
        ],
        answer: 1,
        explanation: "African sleeping sickness, or human African trypanosomiasis, is caused by Trypanosoma brucei subspecies, principally T. b. gambiense and T. b. rhodesiense."
    },
    {
        question: "Which insect transmits Trypanosoma brucei to humans?",
        options: [
            "Sandfly",
            "Tsetse fly",
            "Triatomine bug",
            "Blackfly"
        ],
        answer: 1,
        explanation: "The tsetse fly (Glossina species) transmits African trypanosomes during its blood meal."
    },
    {
        question: "Which form of Trypanosoma brucei is commonly found in human blood?",
        options: [
            "Amastigote",
            "Trypomastigote",
            "Promastigote",
            "Cyst"
        ],
        answer: 1,
        explanation: "Trypanosoma brucei occurs as extracellular trypomastigotes in blood, lymph and, in later disease, cerebrospinal fluid."
    },
    {
        question: "Which finding indicates central nervous system involvement in African sleeping sickness?",
        options: [
            "Detection of parasites in cerebrospinal fluid",
            "Presence of eggs in urine",
            "Hydatid cysts in the liver",
            "Cysts in stool"
        ],
        answer: 0,
        explanation: "The meningoencephalitic stage involves the central nervous system. Examination of cerebrospinal fluid can demonstrate parasites and inflammatory changes, including increased white blood cells."
    },
    {
        question: "Which parasite causes babesiosis in humans?",
        options: [
            "Babesia species",
            "Plasmodium species",
            "Trypanosoma species",
            "Leishmania species"
        ],
        answer: 0,
        explanation: "Babesia species are intraerythrocytic protozoan parasites. Babesia microti is an important cause of human babesiosis, particularly in parts of North America."
    },
    {
        question: "The principal vector of Babesia microti is:",
        options: [
            "Ixodes tick",
            "Anopheles mosquito",
            "Tsetse fly",
            "Phlebotomine sandfly"
        ],
        answer: 0,
        explanation: "Babesia microti is transmitted mainly by Ixodes scapularis ticks in North America. These ticks can also transmit Borrelia burgdorferi."
    },
    {
        question: "Which microscopic feature helps distinguish Babesia from Plasmodium in a blood film?",
        options: [
            "Maltese cross tetrads",
            "Schuffner's dots",
            "Crescent-shaped gametocytes",
            "Band-form trophozoites"
        ],
        answer: 0,
        explanation: "Babesia may form characteristic tetrads of merozoites arranged like a Maltese cross within red blood cells. This finding is highly suggestive but not present in every case."
    },
    {
        question: "Severe babesiosis is particularly likely in patients who have:",
        options: [
            "Had a splenectomy",
            "A history of appendicectomy",
            "Mild seasonal allergies",
            "Iron deficiency alone"
        ],
        answer: 0,
        explanation: "The spleen plays an important role in clearing infected erythrocytes. Asplenic or hyposplenic patients are at increased risk of severe and potentially life-threatening babesiosis."
    },
    {
        question: "Which parasite is associated with severe diarrhoea in immunocompromised patients and is detected using modified acid-fast staining?",
        options: [
            "Cryptosporidium species",
            "Enterobius vermicularis",
            "Trichuris trichiura",
            "Taenia saginata"
        ],
        answer: 0,
        explanation: "Cryptosporidium oocysts are small and may be demonstrated using modified Ziehl-Neelsen or modified Kinyoun acid-fast staining. Infection can cause prolonged, severe watery diarrhoea in immunocompromised patients."
    },
    {
        question: "Which feature makes Cryptosporidium particularly important in patients with advanced HIV infection?",
        options: [
            "It causes severe persistent diarrhoea and wasting",
            "It causes only asymptomatic urinary infection",
            "It produces hydatid cysts",
            "It causes lymphatic obstruction"
        ],
        answer: 0,
        explanation: "In advanced HIV infection, cryptosporidiosis can cause profuse, persistent watery diarrhoea, dehydration, malabsorption and wasting. Immune restoration with antiretroviral therapy is central to management."
    }



];












