
/* ==========================================
   MEDMICRO - MBBS VIROLOGY LIBRARY
   Detailed notes + revision summaries
========================================== */

const virologyTopics = [

{
id: "virus-intro",
title: "1. General Properties of Viruses",

detail: `
<h2>Definition</h2>
<p>Viruses are acellular infectious agents containing a DNA or RNA genome enclosed in a protein capsid, with or without a surrounding lipid envelope. They replicate only within susceptible living cells.</p>

<h2>General characteristics</h2>
<ul>
<li>Acellular: they have no independent cellular organization.</li>
<li>Obligate intracellular replication.</li>
<li>Contain either DNA or RNA as their genome.</li>
<li>Lack ribosomes and independent energy-generating systems.</li>
<li>Depend on host cells for protein synthesis.</li>
<li>Show host and tissue tropism.</li>
<li>Can undergo genetic variation and evolution.</li>
</ul>

<h2>Living versus non-living characteristics</h2>
<p>Viruses possess genetic material and evolve through replication, but they lack independent metabolism and cannot reproduce independently of living cells. Their classification as living or non-living therefore depends on the biological criteria being considered.</p>

<h2>Host range and tropism</h2>
<p>Host range refers to the organisms a virus can infect. Tissue tropism refers to its preference for particular cells or tissues. Both are influenced by receptor availability, intracellular factors and host immunity.</p>

<h2>Viral infection outcomes</h2>
<ul>
<li>Acute infection: relatively rapid onset and resolution.</li>
<li>Persistent infection: viral material or production continues over time.</li>
<li>Latent infection: viral genome persists with periods of inactivity.</li>
<li>Chronic infection: prolonged viral replication or antigen presence.</li>
<li>Transforming infection: viral activity may contribute to cellular transformation and cancer.</li>
</ul>

<div class="info-box"><strong>Clinical relevance:</strong> Viral latency explains recurrent diseases such as herpes simplex and herpes zoster.</div>
`,

revision: `
<ul>
<li>Viruses are acellular and obligate intracellular agents.</li>
<li>Genome: DNA or RNA.</li>
<li>Capsid: protein covering.</li>
<li>Some viruses have lipid envelopes.</li>
<li>Host range and tissue tropism determine susceptibility.</li>
<li>Infections may be acute, latent, persistent or chronic.</li>
</ul>`
},

{
id: "viral-structure",
title: "2. Structure and Morphology of Viruses",

detail: `
<h2>1. Viral components</h2>

<h3>Viral genome</h3>
<p>The genome consists of DNA or RNA. It may be single-stranded or double-stranded, linear or circular, and segmented or non-segmented.</p>

<h3>Capsid</h3>
<p>The capsid is the protein shell surrounding the genome. It is composed of repeating protein subunits called capsomeres. The genome and capsid together form the nucleocapsid.</p>

<h3>Envelope</h3>
<p>The envelope is a lipid membrane acquired mainly from host-cell membranes during viral release. It contains viral glycoproteins that mediate attachment and entry.</p>

<h3>Viral enzymes</h3>
<p>Some viruses package enzymes required for early replication. Examples include reverse transcriptase in retroviruses and RNA-dependent RNA polymerase in many RNA viruses.</p>

<h2>2. Capsid symmetry</h2>
<ul>
<li>Icosahedral: approximately spherical appearance with 20 triangular faces.</li>
<li>Helical: protein subunits arranged around the genome in a spiral.</li>
<li>Complex: structures that do not fit simply into either category.</li>
</ul>

<h2>3. Enveloped versus non-enveloped viruses</h2>
<p>Enveloped viruses generally have greater sensitivity to drying, detergents, lipid solvents and environmental disruption. Non-enveloped viruses are often more environmentally resistant, although resistance varies between virus families.</p>

<h2>4. Viral size</h2>
<p>Viruses vary greatly in size. Most are smaller than bacteria and require electron microscopy or molecular techniques for detailed characterization.</p>

<div class="info-box"><strong>Clinical relevance:</strong> The envelope affects environmental survival, transmission and susceptibility to disinfectants.</div>
`,

revision: `
<ul>
<li>Genome + capsid = nucleocapsid.</li>
<li>Capsid consists of capsomeres.</li>
<li>Envelopes are lipid membranes.</li>
<li>Symmetry: helical, icosahedral or complex.</li>
<li>Enveloped viruses are generally more sensitive to detergents and drying.</li>
</ul>`
},

{
id: "classification",
title: "3. Classification of Viruses",

detail: `
<h2>Basis of viral classification</h2>
<p>Viruses are classified according to genome type, genome structure, replication strategy, capsid symmetry, envelope and evolutionary relationships.</p>

<h2>Baltimore classification</h2>
<p>The Baltimore system divides viruses into seven groups according to the nature of their genome and how they generate messenger RNA.</p>

<table>
<tr><th>Group</th><th>Genome</th><th>Examples</th></tr>
<tr><td>I</td><td>Double-stranded DNA</td><td>Herpesvirus, adenovirus</td></tr>
<tr><td>II</td><td>Single-stranded DNA</td><td>Parvovirus B19</td></tr>
<tr><td>III</td><td>Double-stranded RNA</td><td>Rotavirus</td></tr>
<tr><td>IV</td><td>Positive-sense single-stranded RNA</td><td>Poliovirus, dengue virus</td></tr>
<tr><td>V</td><td>Negative-sense single-stranded RNA</td><td>Influenza, rabies virus</td></tr>
<tr><td>VI</td><td>Single-stranded RNA with reverse transcription</td><td>HIV</td></tr>
<tr><td>VII</td><td>Double-stranded DNA with reverse transcription</td><td>Hepatitis B virus</td></tr>
</table>

<h2>Positive and negative-sense RNA</h2>
<p>Positive-sense RNA can function directly as messenger RNA. Negative-sense RNA must first be transcribed into positive-sense RNA by a viral RNA-dependent RNA polymerase.</p>

<h2>Important exceptions and principles</h2>
<ul>
<li>Most DNA viruses replicate in the nucleus, but poxviruses replicate primarily in the cytoplasm.</li>
<li>Most RNA viruses replicate in the cytoplasm, but influenza and several other families use the nucleus during replication.</li>
<li>Retroviruses use reverse transcriptase and integrate a DNA copy into the host genome.</li>
</ul>

<div class="info-box"><strong>Examination tip:</strong> Learn each Baltimore group together with its genome, replication strategy and one representative virus.</div>
`,

revision: `
<ul>
<li>Seven Baltimore groups.</li>
<li>Group I: dsDNA.</li>
<li>Group II: ssDNA.</li>
<li>Group III: dsRNA.</li>
<li>Group IV: positive-sense ssRNA.</li>
<li>Group V: negative-sense ssRNA.</li>
<li>Group VI: RNA reverse-transcribing viruses.</li>
<li>Group VII: DNA reverse-transcribing viruses.</li>
</ul>`
},

{
id: "replication",
title: "4. Viral Replication Cycle",

detail: `
<h2>Introduction</h2>
<p>Viral replication is the process by which a virus enters a susceptible host cell and produces new infectious particles.</p>

<h2>1. Attachment</h2>
<p>Viral surface proteins bind to specific host-cell receptors or attachment factors. Receptor distribution influences tissue tropism.</p>

<h2>2. Penetration</h2>
<p>Entry may occur through receptor-mediated endocytosis, membrane fusion or genome injection, depending on the virus.</p>

<h2>3. Uncoating</h2>
<p>The capsid is removed or disrupted, making the viral genome available for replication and transcription.</p>

<h2>4. Biosynthesis</h2>
<p>Viral proteins and nucleic acids are produced. DNA viruses usually use host or viral DNA-dependent RNA polymerases for transcription. RNA viruses generally require virus-encoded RNA-dependent RNA polymerases.</p>

<h2>5. Assembly and maturation</h2>
<p>New viral genomes and structural proteins are assembled. Some viruses undergo additional maturation steps before becoming infectious.</p>

<h2>6. Release</h2>
<ul>
<li>Cell lysis: common for many non-enveloped viruses.</li>
<li>Budding: commonly used by enveloped viruses.</li>
<li>Exocytosis: used by certain viruses.</li>
</ul>

<h2>One-step growth curve</h2>
<p>Experimental analysis of viral growth may show an eclipse period, latent period, rapid rise in infectious particles and a plateau. Terminology and timing depend on the experimental system.</p>

<div class="info-box"><strong>Clinical application:</strong> Antiviral drugs may inhibit attachment, entry, uncoating, genome synthesis, protein processing or release.</div>
`,

revision: `
<ol>
<li>Attachment</li>
<li>Penetration</li>
<li>Uncoating</li>
<li>Biosynthesis</li>
<li>Assembly and maturation</li>
<li>Release</li>
</ol>
`
},

{
id: "viral-genetics",
title: "5. Viral Genetics and Variation",

detail: `
<h2>Introduction</h2>
<p>Viral genetic variation contributes to evolution, changes in antigenicity, antiviral resistance and the emergence of new variants.</p>

<h2>1. Mutation</h2>
<p>A mutation is a change in the nucleotide sequence of a viral genome. RNA viruses often show relatively high mutation rates because many viral RNA polymerases have limited proofreading ability.</p>

<h2>2. Recombination</h2>
<p>Recombination involves exchange or joining of genetic material from different sources during replication.</p>

<h2>3. Reassortment</h2>
<p>Reassortment occurs when segmented viruses exchange genome segments during co-infection of a cell. Influenza A is an important example.</p>

<h2>4. Antigenic drift</h2>
<p>Antigenic drift results from gradual accumulation of mutations in viral antigen genes. It contributes to seasonal influenza variation.</p>

<h2>5. Antigenic shift</h2>
<p>Antigenic shift is a major antigenic change that can occur through reassortment of influenza A genome segments.</p>

<h2>6. Clinical significance</h2>
<ul>
<li>Changes in vaccine effectiveness.</li>
<li>Development of antiviral resistance.</li>
<li>Altered host range or transmissibility.</li>
<li>Potential emergence of new epidemic strains.</li>
</ul>
`,

revision: `
<ul>
<li>Mutation: nucleotide change.</li>
<li>Recombination: genetic material exchange.</li>
<li>Reassortment: exchange of genome segments.</li>
<li>Antigenic drift: gradual mutation-driven change.</li>
<li>Antigenic shift: major change, often by reassortment in influenza A.</li>
</ul>`
},

{
id: "pathogenesis",
title: "6. Viral Pathogenesis and Host Immunity",

detail: `
<h2>Definition</h2>
<p>Viral pathogenesis describes the processes through which viruses enter the host, replicate, spread, damage tissues and cause disease.</p>

<h2>1. Routes of entry</h2>
<ul>
<li>Respiratory tract.</li>
<li>Gastrointestinal tract.</li>
<li>Skin through breaks or vectors.</li>
<li>Genitourinary tract.</li>
<li>Placental or perinatal transmission.</li>
</ul>

<h2>2. Spread within the host</h2>
<p>Viruses may spread locally between adjacent cells, through the bloodstream (viraemia), through lymphatic pathways or along peripheral nerves.</p>

<h2>3. Mechanisms of cell injury</h2>
<ul>
<li>Direct cytopathic effects.</li>
<li>Cell lysis or apoptosis.</li>
<li>Alteration of cell function.</li>
<li>Immune-mediated tissue injury.</li>
<li>Persistent infection and cellular transformation in selected infections.</li>
</ul>

<h2>4. Innate immunity</h2>
<p>Type I interferons, natural killer cells, macrophages and pattern-recognition receptors are important components of early antiviral defence.</p>

<h2>5. Adaptive immunity</h2>
<p>Neutralizing antibodies block viral attachment or entry. Cytotoxic CD8 T lymphocytes recognize and destroy infected cells. CD4 T cells support antibody and cellular immune responses.</p>

<h2>6. Immune evasion</h2>
<p>Viruses may evade immunity through antigenic variation, inhibition of interferon pathways, latency, interference with antigen presentation or infection of immune cells.</p>

<div class="info-box"><strong>Clinical connection:</strong> Much of the tissue damage in some viral diseases is caused by the host immune response rather than direct viral destruction alone.</div>
`,

revision: `
<ul>
<li>Entry: respiratory, gastrointestinal, skin, genital or vertical routes.</li>
<li>Spread: local, blood, lymphatic or neural.</li>
<li>Innate defence: interferons and NK cells.</li>
<li>Adaptive defence: antibodies and T lymphocytes.</li>
<li>Immunopathology may contribute to tissue damage.</li>
</ul>`
},

{
id: "dna-viruses",
title: "7. Medically Important DNA Viruses",

detail: `
<h2>Overview</h2>
<p>Important human DNA virus families include Herpesviridae, Adenoviridae, Poxviridae, Papillomaviridae, Polyomaviridae, Parvoviridae and Hepadnaviridae.</p>

<h2>Herpesviridae</h2>
<p>Enveloped viruses with linear double-stranded DNA. They establish latent infection.</p>
<ul>
<li>HSV-1: commonly oral herpes and encephalitis.</li>
<li>HSV-2: commonly genital herpes and neonatal infection.</li>
<li>VZV: chickenpox and shingles.</li>
<li>EBV: infectious mononucleosis and selected malignancies.</li>
<li>CMV: congenital and opportunistic infections.</li>
<li>HHV-6: roseola infantum.</li>
<li>HHV-8: Kaposi sarcoma-associated herpesvirus.</li>
</ul>

<h2>Adenoviridae</h2>
<p>Non-enveloped double-stranded DNA viruses associated with respiratory infections, conjunctivitis and gastroenteritis.</p>

<h2>Poxviridae</h2>
<p>Large, complex, enveloped DNA viruses that replicate primarily in the cytoplasm. Variola virus caused smallpox, which was eradicated through vaccination.</p>

<h2>Papillomaviridae</h2>
<p>Non-enveloped double-stranded DNA viruses. Human papillomavirus causes warts and is associated with cervical and other anogenital and oropharyngeal cancers. High-risk types include HPV 16 and 18.</p>

<h2>Polyomaviridae</h2>
<p>BK virus may cause nephropathy in transplant recipients. JC virus can cause progressive multifocal leukoencephalopathy in immunocompromised individuals.</p>

<h2>Parvoviridae</h2>
<p>Parvovirus B19 is a small, non-enveloped, single-stranded DNA virus associated with erythema infectiosum, aplastic crises and fetal complications.</p>

<h2>Hepadnaviridae</h2>
<p>Hepatitis B virus has a partially double-stranded DNA genome and uses reverse transcription during replication.</p>
`,

revision: `
<ul>
<li>Herpesviruses: enveloped dsDNA; latency.</li>
<li>Adenovirus: respiratory disease and conjunctivitis.</li>
<li>Poxvirus: cytoplasmic replication.</li>
<li>HPV: warts and cervical cancer risk.</li>
<li>JC virus: progressive multifocal leukoencephalopathy.</li>
<li>Parvovirus B19: aplastic crisis and fetal complications.</li>
<li>HBV: DNA virus that uses reverse transcriptase.</li>
</ul>`
},

{
id: "rna-viruses",
title: "8. Medically Important RNA Viruses",

detail: `
<h2>Overview</h2>
<p>Most human RNA viruses replicate primarily in the cytoplasm, although important exceptions exist. They are grouped according to genome type and replication strategy.</p>

<h2>Orthomyxoviridae</h2>
<p>Influenza viruses are enveloped, segmented, negative-sense RNA viruses. Influenza A and B are important causes of human seasonal influenza.</p>

<h2>Paramyxoviridae</h2>
<p>Includes measles virus, mumps virus, parainfluenza viruses and respiratory syncytial virus in current family classification.</p>

<h2>Coronaviridae</h2>
<p>Enveloped positive-sense RNA viruses. Human examples include SARS-CoV-2, SARS-CoV and MERS-CoV, as well as seasonal coronaviruses.</p>

<h2>Picornaviridae</h2>
<p>Small, non-enveloped positive-sense RNA viruses. Examples include poliovirus, rhinovirus, coxsackieviruses and hepatitis A virus.</p>

<h2>Flaviviridae</h2>
<p>Includes dengue virus, Zika virus, yellow fever virus, West Nile virus and hepatitis C virus.</p>

<h2>Togaviridae and related alphaviruses</h2>
<p>Alphaviruses such as chikungunya virus can cause febrile illness and arthralgia.</p>

<h2>Rhabdoviridae</h2>
<p>Rabies virus is a bullet-shaped, enveloped, negative-sense RNA virus that causes fatal encephalitis when clinical disease develops.</p>

<h2>Reoviridae</h2>
<p>Rotavirus is a non-enveloped, segmented double-stranded RNA virus and an important cause of severe childhood gastroenteritis.</p>

<h2>Retroviridae</h2>
<p>HIV is an enveloped RNA retrovirus that uses reverse transcriptase, integrase and protease during replication.</p>
`,

revision: `
<ul>
<li>Influenza: segmented negative-sense RNA.</li>
<li>Coronavirus: positive-sense RNA.</li>
<li>Poliovirus: non-enveloped positive-sense RNA.</li>
<li>Dengue: Flaviviridae.</li>
<li>Rabies: Rhabdoviridae.</li>
<li>Rotavirus: segmented dsRNA.</li>
<li>HIV: retrovirus.</li>
</ul>`
},

{
id: "hiv",
title: "9. HIV Infection and AIDS",

detail: `
<h2>Definition and classification</h2>
<p>HIV is an enveloped RNA retrovirus belonging to the genus Lentivirus in the family Retroviridae. HIV-1 causes most infections worldwide; HIV-2 is concentrated particularly in West Africa.</p>

<h2>Structure</h2>
<ul>
<li>Envelope glycoproteins gp120 and gp41.</li>
<li>Matrix protein p17.</li>
<li>Capsid protein p24.</li>
<li>Two copies of positive-sense RNA.</li>
<li>Reverse transcriptase, integrase and protease enzymes.</li>
</ul>

<h2>Cellular receptors</h2>
<p>HIV binds to CD4 and a co-receptor, usually CCR5 or CXCR4. CD4 T lymphocytes are the principal target cells.</p>

<h2>Replication</h2>
<ol>
<li>Attachment to CD4 and co-receptor.</li>
<li>Fusion and entry.</li>
<li>Reverse transcription of RNA into DNA.</li>
<li>Integration into the host genome.</li>
<li>Transcription and translation.</li>
<li>Assembly and budding.</li>
<li>Protease-mediated maturation.</li>
</ol>

<h2>Pathogenesis</h2>
<p>Progressive loss and dysfunction of CD4 T cells cause immune deficiency. Advanced untreated disease increases susceptibility to opportunistic infections and certain malignancies.</p>

<h2>Clinical stages</h2>
<ul>
<li>Acute retroviral syndrome.</li>
<li>Chronic HIV infection, often clinically asymptomatic for a period.</li>
<li>Advanced HIV disease, which may include AIDS.</li>
</ul>

<h2>Opportunistic infections</h2>
<ul>
<li>Pneumocystis jirovecii pneumonia.</li>
<li>Tuberculosis.</li>
<li>Cryptococcal meningitis.</li>
<li>Cerebral toxoplasmosis.</li>
<li>Oesophageal candidiasis.</li>
<li>CMV end-organ disease.</li>
</ul>

<h2>Diagnosis</h2>
<p>Modern diagnostic algorithms generally begin with an HIV antigen/antibody test, followed by appropriate differentiation testing and nucleic acid testing when indicated. Testing algorithms should follow national guidelines.</p>

<h2>Monitoring</h2>
<ul>
<li>CD4 count assesses immune status.</li>
<li>HIV viral load measures viral replication and treatment response.</li>
<li>Resistance testing may guide treatment in selected circumstances.</li>
</ul>

<h2>Treatment</h2>
<p>Combination antiretroviral therapy is recommended for people diagnosed with HIV. Regimens commonly include an integrase inhibitor and two nucleoside/nucleotide reverse transcriptase inhibitors, selected according to current guidelines and individual circumstances.</p>

<div class="info-box"><strong>Clinical principle:</strong> Effective ART can suppress HIV to undetectable levels, restore immune function and prevent sexual transmission when viral suppression is sustained (U=U).</div>
`,

revision: `
<ul>
<li>HIV is a Lentivirus and retrovirus.</li>
<li>gp120 binds CD4 and co-receptors.</li>
<li>gp41 mediates fusion.</li>
<li>p24 is a capsid protein and diagnostic antigen.</li>
<li>Enzymes: reverse transcriptase, integrase and protease.</li>
<li>CD4 count measures immune status.</li>
<li>Viral load monitors treatment response.</li>
<li>ART is lifelong treatment.</li>
</ul>`
},

{
id: "hepatitis",
title: "10. Viral Hepatitis",

detail: `
<h2>Introduction</h2>
<p>Viral hepatitis refers to liver inflammation caused by hepatotropic viruses, principally HAV, HBV, HCV, HDV and HEV.</p>

<h2>Hepatitis A</h2>
<p>HAV is a non-enveloped positive-sense RNA virus transmitted mainly through the faecal-oral route. It usually causes acute self-limiting hepatitis and does not cause chronic infection.</p>

<h2>Hepatitis B</h2>
<p>HBV is an enveloped DNA virus that uses reverse transcription. Transmission occurs through infected blood, sexual exposure and perinatal exposure. Chronic infection may cause cirrhosis and hepatocellular carcinoma.</p>

<h3>Important HBV markers</h3>
<ul>
<li>HBsAg: current infection marker.</li>
<li>Anti-HBs: immunity following vaccination or recovery.</li>
<li>Anti-HBc IgM: suggests recent acute infection.</li>
<li>Anti-HBc IgG or total: indicates previous or current natural infection.</li>
<li>HBeAg: commonly associated with active viral replication and higher infectivity.</li>
<li>HBV DNA: measures viral replication.</li>
</ul>

<h2>Hepatitis C</h2>
<p>HCV is an enveloped positive-sense RNA virus in Flaviviridae. It is transmitted mainly through blood exposure and frequently becomes chronic. Direct-acting antiviral medicines can cure most infections.</p>

<h2>Hepatitis D</h2>
<p>HDV is a defective RNA virus requiring HBV surface antigen to complete its life cycle. It occurs as co-infection or superinfection in people with HBV.</p>

<h2>Hepatitis E</h2>
<p>HEV is generally transmitted faecal-orally, often through contaminated water. It is usually acute, but chronic infection can occur in immunosuppressed people. Severe disease can occur during pregnancy, particularly with some genotypes.</p>

<h2>Prevention</h2>
<ul>
<li>HAV vaccination.</li>
<li>HBV vaccination, which also prevents HDV infection.</li>
<li>Safe blood screening and injection practices.</li>
<li>Safe sexual practices.</li>
<li>Clean water and adequate sanitation.</li>
</ul>

<div class="info-box"><strong>Important:</strong> Hepatitis B vaccination is also the most effective way to prevent hepatitis D.</div>
`,

revision: `
<ul>
<li>HAV: faecal-oral; no chronic infection.</li>
<li>HBV: partially dsDNA; reverse transcription.</li>
<li>HCV: RNA virus; frequently chronic; curable with direct-acting antivirals.</li>
<li>HDV: requires HBV.</li>
<li>HEV: faecal-oral; important severe disease risk in pregnancy.</li>
<li>HBsAg: current HBV infection marker.</li>
<li>Anti-HBs: immunity marker.</li>
</ul>`
},

{
id: "respiratory",
title: "11. Respiratory Viral Infections",

detail: `
<h2>Introduction</h2>
<p>Respiratory viruses infect the upper or lower respiratory tract and range from mild upper respiratory infections to severe pneumonia.</p>

<h2>Influenza virus</h2>
<p>Influenza A and B are enveloped, segmented, negative-sense RNA viruses. Surface glycoproteins include haemagglutinin and neuraminidase.</p>
<ul>
<li>Haemagglutinin mediates attachment and entry.</li>
<li>Neuraminidase facilitates release of newly formed virions.</li>
<li>Antigenic drift contributes to seasonal epidemics.</li>
<li>Antigenic shift can generate novel influenza A subtypes.</li>
</ul>

<h2>Respiratory syncytial virus</h2>
<p>RSV is an important cause of bronchiolitis and pneumonia in infants and can cause severe disease in older adults and immunocompromised people.</p>

<h2>Parainfluenza viruses</h2>
<p>Associated with croup, bronchiolitis and pneumonia, particularly in children.</p>

<h2>Adenoviruses</h2>
<p>Can cause pharyngitis, conjunctivitis and respiratory illness. Some infections occur in outbreaks in crowded settings.</p>

<h2>Coronaviruses</h2>
<p>Human coronaviruses cause respiratory disease ranging from common colds to severe infections. SARS-CoV-2 causes COVID-19.</p>

<h2>Diagnosis</h2>
<ul>
<li>Nasopharyngeal or other appropriate respiratory specimens.</li>
<li>Antigen detection in selected settings.</li>
<li>Nucleic acid amplification tests, including PCR.</li>
<li>Imaging and clinical assessment for severe lower respiratory disease.</li>
</ul>

<h2>Prevention</h2>
<p>Vaccination where available, hand hygiene, respiratory etiquette, ventilation and infection prevention practices reduce transmission.</p>
`,

revision: `
<ul>
<li>Influenza: segmented negative-sense RNA.</li>
<li>HA: attachment and entry.</li>
<li>NA: release of new virions.</li>
<li>RSV: bronchiolitis in infants.</li>
<li>Parainfluenza: croup.</li>
<li>Adenovirus: pharyngitis and conjunctivitis.</li>
<li>SARS-CoV-2: COVID-19.</li>
</ul>`
},

{
id: "herpes",
title: "12. Human Herpesviruses",

detail: `
<h2>General characteristics</h2>
<p>Herpesviruses are enveloped viruses with linear double-stranded DNA genomes. They establish lifelong latency in the host.</p>

<h2>HSV-1 and HSV-2</h2>
<p>HSV-1 commonly causes oral herpes and can cause encephalitis. HSV-2 commonly causes genital herpes, although either type can infect oral or genital sites.</p>

<h2>Varicella-zoster virus</h2>
<p>Primary infection causes varicella (chickenpox). Reactivation from sensory ganglia causes herpes zoster (shingles).</p>

<h2>Epstein-Barr virus</h2>
<p>EBV infects B lymphocytes and epithelial cells. It causes infectious mononucleosis and is associated with Burkitt lymphoma, some Hodgkin lymphomas and nasopharyngeal carcinoma.</p>

<h2>Cytomegalovirus</h2>
<p>CMV causes congenital infection and opportunistic disease, particularly in transplant recipients and people with advanced immunosuppression.</p>

<h2>HHV-6 and HHV-7</h2>
<p>Associated with roseola infantum, classically characterized by fever followed by a rash.</p>

<h2>HHV-8</h2>
<p>Associated with Kaposi sarcoma, especially in immunocompromised individuals.</p>

<h2>Diagnosis and treatment</h2>
<p>PCR, antigen testing, serology and histopathology are selected according to the clinical setting. Acyclovir and related drugs are active against selected herpesviruses; CMV usually requires drugs such as ganciclovir or valganciclovir depending on the situation.</p>
`,

revision: `
<ul>
<li>Herpesviruses are enveloped dsDNA viruses.</li>
<li>HSV-1: commonly oral lesions and encephalitis.</li>
<li>HSV-2: commonly genital herpes.</li>
<li>VZV: chickenpox and shingles.</li>
<li>EBV: infectious mononucleosis.</li>
<li>CMV: congenital and opportunistic disease.</li>
<li>HHV-8: Kaposi sarcoma.</li>
</ul>`
},

{
id: "arboviruses",
title: "13. Arboviruses and Viral Haemorrhagic Fevers",

detail: `
<h2>Definition</h2>
<p>Arboviruses are viruses transmitted by arthropods such as mosquitoes and ticks. The term describes an ecological transmission pattern rather than a single taxonomic family.</p>

<h2>Dengue</h2>
<p>Dengue virus is a Flavivirus transmitted mainly by Aedes mosquitoes. Clinical disease ranges from asymptomatic infection to severe dengue with plasma leakage, shock or severe bleeding.</p>

<h2>Yellow fever</h2>
<p>Yellow fever virus is a Flavivirus transmitted by mosquitoes. Severe disease can cause jaundice, haemorrhage and multi-organ dysfunction. A highly effective live attenuated vaccine is available.</p>

<h2>Zika</h2>
<p>Zika virus is transmitted mainly by Aedes mosquitoes and can also be sexually transmitted or transmitted vertically. Congenital infection can cause serious fetal abnormalities.</p>

<h2>Chikungunya</h2>
<p>Chikungunya virus is an alphavirus transmitted by Aedes mosquitoes. Prominent features include fever and severe polyarthralgia, which may persist.</p>

<h2>West Nile virus</h2>
<p>West Nile virus is mainly maintained in a bird-mosquito cycle. Humans can develop febrile illness, meningitis or encephalitis.</p>

<h2>Viral haemorrhagic fevers</h2>
<p>Important examples include Ebola virus disease, Marburg virus disease, Lassa fever and severe yellow fever. Transmission routes vary by virus and may include animal exposure and contact with infectious body fluids.</p>

<h2>Diagnosis and control</h2>
<ul>
<li>RT-PCR or other nucleic acid testing during appropriate stages.</li>
<li>Serology when appropriate to the illness stage.</li>
<li>Vector control and personal protection against bites.</li>
<li>Strict infection prevention for suspected high-consequence infections.</li>
</ul>

<div class="info-box"><strong>Clinical warning:</strong> Suspected viral haemorrhagic fever requires urgent notification and management under national infection prevention and public health protocols.</div>
`,

revision: `
<ul>
<li>Dengue: Flavivirus; Aedes mosquitoes.</li>
<li>Yellow fever: Flavivirus; vaccine available.</li>
<li>Zika: congenital abnormalities and sexual transmission.</li>
<li>Chikungunya: prominent joint pain.</li>
<li>West Nile: neuroinvasive disease.</li>
<li>Ebola and Marburg: high-consequence viral haemorrhagic diseases.</li>
</ul>`
},

{
id: "rabies",
title: "14. Rabies and Viral Neurological Infections",

detail: `
<h2>Rabies virus</h2>
<p>Rabies virus belongs to the genus Lyssavirus in the family Rhabdoviridae. It is an enveloped, bullet-shaped, negative-sense single-stranded RNA virus.</p>

<h2>Transmission</h2>
<p>Transmission commonly occurs through saliva introduced by the bite of an infected mammal. Dogs are an important source of human rabies in many parts of Africa and Asia.</p>

<h2>Pathogenesis</h2>
<p>Virus may replicate locally before entering peripheral nerves and travelling towards the central nervous system. It causes progressive encephalitis.</p>

<h2>Clinical features</h2>
<ul>
<li>Fever and pain or abnormal sensations around the exposure site.</li>
<li>Anxiety, agitation or altered behaviour.</li>
<li>Hydrophobia in the encephalitic form.</li>
<li>Aerophobia and autonomic dysfunction.</li>
<li>Progressive neurological deterioration.</li>
</ul>

<h2>Diagnosis</h2>
<p>Diagnosis may involve molecular testing, antigen detection and specialized examination of appropriate specimens. Testing should be coordinated with reference laboratories and public health authorities.</p>

<h2>Post-exposure prophylaxis</h2>
<p>Following a potentially rabid animal exposure, urgent wound washing and assessment are essential. Depending on exposure category and prior vaccination, management may include rabies vaccine and rabies immunoglobulin or an approved monoclonal antibody product.</p>

<h2>Poliovirus</h2>
<p>Poliovirus is a non-enveloped positive-sense RNA enterovirus transmitted mainly through the faecal-oral route. It can invade the central nervous system and destroy anterior horn cells, causing acute flaccid paralysis.</p>

<h2>Other viral neurological infections</h2>
<p>Enteroviruses, HSV, VZV, arboviruses and several other viruses can cause meningitis or encephalitis. Investigation depends on clinical presentation and local epidemiology.</p>

<div class="info-box"><strong>Critical clinical point:</strong> Do not wait for symptoms after a significant possible rabies exposure before arranging post-exposure assessment.</div>
`,

revision: `
<ul>
<li>Rabies: Lyssavirus, Rhabdoviridae.</li>
<li>Enveloped, bullet-shaped, negative-sense RNA virus.</li>
<li>Spread through infected saliva, commonly via bites.</li>
<li>Neurotropic infection causes encephalitis.</li>
<li>Immediate wound care and appropriate PEP are essential.</li>
<li>Poliovirus can cause acute flaccid paralysis.</li>
</ul>`
},

{
id: "diagnosis",
title: "15. Laboratory Diagnosis of Viral Infections",

detail: `
<h2>Introduction</h2>
<p>Viral diagnosis combines clinical assessment, specimen selection, antigen detection, molecular testing, serology and, in selected settings, virus isolation.</p>

<h2>1. Specimen collection</h2>
<p>Specimens must be selected according to the suspected infection and stage of illness.</p>
<ul>
<li>Respiratory swabs or aspirates for respiratory viruses.</li>
<li>Blood or plasma for selected systemic infections.</li>
<li>CSF for suspected viral meningitis or encephalitis.</li>
<li>Lesion swabs or vesicle fluid for selected skin infections.</li>
<li>Stool for enteric viruses.</li>
</ul>

<h2>2. Molecular methods</h2>
<p>PCR and real-time PCR detect viral nucleic acids. Reverse transcription PCR is used for RNA viruses. Molecular tests can offer high sensitivity and specificity when properly validated.</p>

<h2>3. Antigen detection</h2>
<p>Antigen assays detect viral proteins. They may provide rapid results, although sensitivity varies with the virus, specimen and illness stage.</p>

<h2>4. Serology</h2>
<ul>
<li>IgM may indicate recent infection, but cross-reactivity and persistence can complicate interpretation.</li>
<li>IgG may indicate past infection, vaccination or evolving immune response.</li>
<li>Seroconversion or a significant rise in antibody titre can support recent infection.</li>
</ul>

<h2>5. Virus isolation</h2>
<p>Cell culture can be used for selected viruses, but it is slower and requires specialized facilities. Not all viruses can be cultured using routine methods.</p>

<h2>6. Electron microscopy</h2>
<p>Electron microscopy can visualize viral particles but is not a routine first-line diagnostic test for most viral infections.</p>

<h2>Quality and biosafety</h2>
<p>Correct labelling, transport conditions, specimen integrity, validated methods and appropriate biosafety procedures are essential.</p>
`,

revision: `
<ul>
<li>PCR detects viral nucleic acid.</li>
<li>RT-PCR detects RNA viruses after reverse transcription.</li>
<li>Antigen assays detect viral proteins.</li>
<li>IgM can support recent infection.</li>
<li>IgG may reflect past infection or vaccination.</li>
<li>Specimen choice depends on infection and illness stage.</li>
</ul>`
},

{
id: "antivirals",
title: "16. Antiviral Drugs and Vaccines",

detail: `
<h2>Antiviral drug principles</h2>
<p>Antiviral drugs target specific stages of viral replication. Drug selection depends on virus type, clinical severity, resistance patterns, patient factors and current treatment guidelines.</p>

<h2>1. Reverse transcriptase inhibitors</h2>
<p>Nucleoside/nucleotide reverse transcriptase inhibitors and non-nucleoside reverse transcriptase inhibitors inhibit HIV reverse transcriptase through different mechanisms.</p>

<h2>2. Integrase inhibitors</h2>
<p>Integrase strand transfer inhibitors prevent integration of viral DNA into host DNA. They are important components of modern HIV treatment.</p>

<h2>3. Protease inhibitors</h2>
<p>HIV protease inhibitors prevent correct cleavage of viral polyproteins, resulting in immature, non-infectious particles.</p>

<h2>4. Anti-herpesvirus drugs</h2>
<p>Acyclovir and related nucleoside analogues inhibit herpesvirus DNA replication. Ganciclovir is used for selected CMV infections.</p>

<h2>5. Anti-influenza drugs</h2>
<p>Neuraminidase inhibitors such as oseltamivir inhibit release of influenza virions. Other drug classes act at different viral targets.</p>

<h2>6. Hepatitis C treatment</h2>
<p>Direct-acting antivirals target HCV proteins such as NS3/4A protease, NS5A and NS5B polymerase. Modern combinations achieve high cure rates.</p>

<h2>Vaccines</h2>
<p>Vaccines stimulate protective immune responses and may be live attenuated, inactivated, subunit, recombinant, viral-vector or nucleic-acid based.</p>

<h2>Vaccine examples</h2>
<ul>
<li>Hepatitis B vaccine: recombinant subunit vaccine.</li>
<li>Influenza vaccines: formulations vary by product and season.</li>
<li>Rabies vaccines: inactivated vaccines.</li>
<li>HPV vaccines: virus-like particle vaccines.</li>
<li>Polio vaccines: inactivated and oral live attenuated forms.</li>
<li>Measles vaccine: live attenuated vaccine, usually given in combination.</li>
</ul>

<h2>Prevention and control</h2>
<p>Vaccination, infection prevention, safe sexual practices, safe blood handling, vector control and public health surveillance all contribute to viral disease prevention.</p>

<div class="info-box"><strong>Important:</strong> Vaccine schedules and antiviral treatment regimens must be checked against current national and international guidelines.</div>
`,

revision: `
<ul>
<li>NRTIs and NNRTIs inhibit reverse transcriptase.</li>
<li>Integrase inhibitors block integration.</li>
<li>Protease inhibitors prevent viral maturation.</li>
<li>Acyclovir: selected herpesvirus infections.</li>
<li>Ganciclovir: selected CMV infections.</li>
<li>Oseltamivir: influenza neuraminidase inhibitor.</li>
<li>Direct-acting antivirals can cure HCV.</li>
<li>HBV, HPV, influenza and rabies vaccines are important preventive tools.</li>
</ul>`
},

{
    id: "herpes-simplex",
    title: "17. Herpes Simplex Virus (HSV-1 and HSV-2)",

    detail: `
    <h2>1. Introduction</h2>
    <p>Herpes simplex viruses are enveloped, double-stranded DNA viruses belonging to the family Herpesviridae and subfamily Alphaherpesvirinae. They cause lifelong infections characterised by latency and possible reactivation.</p>

    <h2>2. Classification</h2>
    <ul>
        <li>HSV-1: traditionally associated with orolabial herpes, although it can also cause genital herpes.</li>
        <li>HSV-2: traditionally associated with genital herpes, although it can also cause oral infection.</li>
        <li>Both viruses can cause mucocutaneous, ocular, neurological and neonatal disease.</li>
    </ul>

    <h2>3. Structure and properties</h2>
    <ul>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Alphaherpesvirinae.</li>
        <li>Genome: linear, double-stranded DNA.</li>
        <li>Symmetry: icosahedral capsid.</li>
        <li>Envelope: present, containing viral glycoproteins.</li>
        <li>Replication: occurs in the nucleus.</li>
        <li>Characteristic property: establishes latency in sensory nerve ganglia.</li>
    </ul>

    <h2>4. Transmission</h2>
    <ul>
        <li>Direct contact with infected oral or genital secretions.</li>
        <li>Contact with active mucocutaneous lesions.</li>
        <li>Asymptomatic viral shedding can transmit infection.</li>
        <li>HSV may be transmitted from mother to infant during childbirth.</li>
    </ul>

    <h2>5. Pathogenesis</h2>
    <ol>
        <li>The virus enters through mucosal surfaces or damaged skin.</li>
        <li>It infects epithelial cells and replicates locally.</li>
        <li>New viral particles infect nearby cells and sensory nerve endings.</li>
        <li>The virus travels along sensory nerves to regional ganglia.</li>
        <li>It establishes latency in neuronal cells.</li>
        <li>Reactivation allows the virus to travel back to peripheral tissues, causing recurrent lesions or asymptomatic shedding.</li>
    </ol>

    <h2>6. Clinical manifestations</h2>

    <h3>A. Orolabial herpes</h3>
    <ul>
        <li>Usually associated with HSV-1.</li>
        <li>Grouped painful vesicles around the lips.</li>
        <li>May be preceded by tingling, burning or itching.</li>
        <li>Primary infection may cause gingivostomatitis.</li>
    </ul>

    <h3>B. Genital herpes</h3>
    <ul>
        <li>Can be caused by HSV-1 or HSV-2.</li>
        <li>Painful genital or perianal vesicles and ulcers.</li>
        <li>May be associated with fever, malaise and tender lymph nodes during primary infection.</li>
        <li>Recurrent episodes are common, particularly with HSV-2.</li>
    </ul>

    <h3>C. Herpetic keratitis</h3>
    <p>HSV can infect the cornea and cause keratitis. A characteristic dendritic ulcer may be seen on fluorescein examination. Eye involvement requires prompt specialist assessment because vision may be threatened.</p>

    <h3>D. Herpes simplex encephalitis</h3>
    <ul>
        <li>Most commonly associated with HSV-1.</li>
        <li>Frequently involves the temporal lobes.</li>
        <li>Features include fever, headache, altered behaviour, confusion and seizures.</li>
        <li>CSF PCR is an important diagnostic test.</li>
        <li>Suspected disease requires urgent intravenous acyclovir.</li>
    </ul>

    <h3>E. Neonatal herpes</h3>
    <p>Neonatal HSV is commonly acquired during childbirth through exposure to infected genital secretions. Disease may involve the skin, eyes and mouth, the central nervous system, or multiple organs. It can be severe and requires urgent evaluation and intravenous antiviral treatment.</p>

    <h2>7. Laboratory diagnosis</h2>
    <ul>
        <li>PCR or another validated nucleic acid amplification test from lesion material is preferred for confirming mucocutaneous HSV infection.</li>
        <li>CSF HSV PCR is used in suspected herpes simplex encephalitis.</li>
        <li>Viral culture may be used, although sensitivity decreases as lesions heal.</li>
        <li>Type-specific serology can help answer selected questions about previous HSV-1 or HSV-2 infection.</li>
        <li>Tzanck smear may show multinucleated giant cells, but it cannot reliably distinguish HSV from VZV and is not a preferred confirmatory test.</li>
    </ul>

    <h2>8. Treatment</h2>
    <ul>
        <li>Acyclovir, valacyclovir and famciclovir are commonly used antiviral drugs.</li>
        <li>Early treatment can reduce the duration and severity of episodes.</li>
        <li>Suppressive antiviral therapy may reduce frequent recurrences and transmission risk.</li>
        <li>Suspected encephalitis and neonatal herpes require urgent specialist management and intravenous acyclovir.</li>
        <li>Antiviral treatment does not eliminate latent virus from sensory ganglia.</li>
    </ul>

    <h2>9. Prevention</h2>
    <ul>
        <li>Avoid direct contact with active lesions.</li>
        <li>Use barrier protection to reduce, but not eliminate, genital transmission risk.</li>
        <li>Inform sexual partners about known genital HSV infection.</li>
        <li>Suppressive antivirals may reduce transmission risk in selected patients.</li>
        <li>Pregnant patients with genital herpes require appropriate antenatal assessment and delivery planning.</li>
    </ul>

    <h2>10. Important complications</h2>
    <ul>
        <li>Encephalitis.</li>
        <li>Keratitis and possible visual impairment.</li>
        <li>Neonatal disseminated infection.</li>
        <li>Disseminated infection in immunocompromised individuals.</li>
        <li>Recurrent mucocutaneous disease.</li>
    </ul>

    <div class="info-box">
        <strong>Clinical pearl:</strong> HSV-1 is classically associated with temporal lobe encephalitis. HSV establishes latency in sensory ganglia and may reactivate later.
    </div>
    `,

    revision: `
    <h2>HSV: High-yield revision</h2>
    <ul>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Alphaherpesvirinae.</li>
        <li>Genome: enveloped, linear, double-stranded DNA.</li>
        <li>HSV-1: classically orolabial herpes.</li>
        <li>HSV-2: classically genital herpes.</li>
        <li>Both types can cause oral and genital disease.</li>
        <li>Latency: sensory nerve ganglia.</li>
        <li>HSV-1: important cause of sporadic encephalitis involving temporal lobes.</li>
        <li>Diagnosis: PCR or validated nucleic acid testing.</li>
        <li>Encephalitis treatment: urgent intravenous acyclovir.</li>
        <li>Common antivirals: acyclovir, valacyclovir and famciclovir.</li>
        <li>No currently licensed vaccine for routine HSV prevention.</li>
    </ul>

    <h2>Exam memory points</h2>
    <ul>
        <li>Cold sores: commonly HSV-1.</li>
        <li>Genital herpes: HSV-1 or HSV-2.</li>
        <li>Temporal lobe encephalitis: think HSV-1.</li>
        <li>Dendritic corneal ulcer: think HSV keratitis.</li>
        <li>Latency: sensory ganglia.</li>
    </ul>
    `
},

{
    id: "varicella-zoster",
    title: "18. Varicella-Zoster Virus (VZV)",

    detail: `
    <h2>1. Introduction</h2>
    <p>Varicella-zoster virus (VZV), also known as human herpesvirus 3 (HHV-3), is an enveloped, double-stranded DNA virus belonging to the family Herpesviridae and subfamily Alphaherpesvirinae.</p>

    <p>VZV causes two major clinical conditions:</p>
    <ul>
        <li><strong>Varicella (chickenpox):</strong> Primary infection, usually characterised by a generalised itchy vesicular rash.</li>
        <li><strong>Herpes zoster (shingles):</strong> Reactivation of latent virus, typically producing a painful unilateral dermatomal rash.</li>
    </ul>

    <h2>2. Classification</h2>
    <ul>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Alphaherpesvirinae.</li>
        <li>Virus: Varicella-zoster virus.</li>
        <li>Human herpesvirus designation: HHV-3.</li>
        <li>Genome: Linear double-stranded DNA.</li>
        <li>Envelope: Present.</li>
        <li>Replication: Mainly in the nucleus of infected cells.</li>
    </ul>

    <h2>3. Structure and properties</h2>
    <ul>
        <li>Enveloped virus with an icosahedral capsid.</li>
        <li>Contains a linear double-stranded DNA genome.</li>
        <li>Possesses viral glycoproteins involved in attachment and entry.</li>
        <li>Establishes lifelong latency in sensory ganglia.</li>
        <li>Relatively fragile outside the human host because it is an enveloped virus.</li>
    </ul>

    <h2>4. Epidemiology and transmission</h2>

    <h3>Transmission routes</h3>
    <ul>
        <li>Respiratory transmission through infectious aerosols or respiratory particles.</li>
        <li>Direct contact with fluid from skin vesicles.</li>
        <li>Transmission from a pregnant woman to the fetus or newborn can occur in specific circumstances.</li>
    </ul>

    <h3>Infectious period</h3>
    <p>A person with varicella is generally infectious from approximately 1–2 days before the rash appears until all lesions have crusted. In vaccinated individuals who develop lesions that do not crust, the person is generally considered infectious until no new lesions have appeared for 24 hours.</p>

    <h3>Risk groups</h3>
    <ul>
        <li>People without previous immunity or vaccination.</li>
        <li>Immunocompromised individuals.</li>
        <li>Pregnant women without immunity.</li>
        <li>Newborns exposed around the time of maternal delivery.</li>
        <li>Older adults, particularly for herpes zoster.</li>
    </ul>

    <h2>5. Pathogenesis</h2>

    <h3>A. Primary infection: Varicella</h3>
    <ol>
        <li>VZV enters the body mainly through the respiratory tract or conjunctival mucosa.</li>
        <li>Initial replication occurs in susceptible tissues, including respiratory and lymphoid cells.</li>
        <li>Primary viraemia allows viral dissemination.</li>
        <li>Further replication occurs in lymphoid tissues.</li>
        <li>Secondary viraemia spreads virus to the skin and other organs.</li>
        <li>Infection of epidermal cells produces the characteristic vesicular rash.</li>
        <li>After primary infection resolves, the virus establishes latency in sensory ganglia.</li>
    </ol>

    <h3>B. Latency</h3>
    <p>Following primary infection, VZV remains dormant in sensory nerve ganglia, including dorsal root and cranial nerve ganglia. The viral genome persists in neuronal cells without continuous production of infectious virus.</p>

    <h3>C. Reactivation: Herpes zoster</h3>
    <ol>
        <li>Cell-mediated immunity against VZV declines, particularly with increasing age or immunosuppression.</li>
        <li>Latent virus becomes reactivated within a sensory ganglion.</li>
        <li>Virus travels along the sensory nerve towards the skin.</li>
        <li>Inflammation and viral replication produce a painful vesicular eruption in the affected dermatome.</li>
    </ol>

    <h2>6. Clinical manifestations</h2>

    <h3>A. Varicella (chickenpox)</h3>
    <p>The incubation period is usually 10–21 days, commonly around 14–16 days.</p>

    <h4>Clinical features</h4>
    <ul>
        <li>Fever and malaise, sometimes preceding the rash.</li>
        <li>Generalised, intensely itchy rash.</li>
        <li>Lesions typically begin on the trunk, face or scalp and spread to the limbs.</li>
        <li>Lesions occur in successive crops.</li>
        <li>Different stages of lesions may be visible simultaneously.</li>
        <li>Oral and other mucosal lesions may occur.</li>
    </ul>

    <h4>Evolution of skin lesions</h4>
    <ol>
        <li>Macule: flat area of erythema.</li>
        <li>Papule: raised solid lesion.</li>
        <li>Vesicle: fluid-filled blister, classically described as a dew drop on a rose petal.</li>
        <li>Pustule: lesion may become cloudy.</li>
        <li>Crust: lesion dries and forms a scab.</li>
    </ol>

    <p><strong>Characteristic finding:</strong> Lesions in different stages of development are present at the same time, a feature known as a pleomorphic rash.</p>

    <h3>B. Herpes zoster (shingles)</h3>
    <ul>
        <li>Often begins with localised pain, burning, tingling or altered sensation.</li>
        <li>Followed by grouped vesicles on an erythematous base.</li>
        <li>Rash usually follows one or more adjacent dermatomes.</li>
        <li>Typically unilateral and does not cross the midline.</li>
        <li>Thoracic dermatomes are commonly involved.</li>
        <li>May be accompanied by fever, headache and malaise.</li>
    </ul>

    <h3>C. Important forms of herpes zoster</h3>

    <h4>Herpes zoster ophthalmicus</h4>
    <p>Involvement of the ophthalmic division of the trigeminal nerve (V1). It can cause keratitis, uveitis and other ocular complications. Vesicles on the tip or side of the nose (Hutchinson sign) suggest nasociliary involvement and increased risk of eye disease. Urgent ophthalmic assessment is important.</p>

    <h4>Ramsay Hunt syndrome</h4>
    <p>Reactivation involving the geniculate ganglion of the facial nerve. It may present with:</p>
    <ul>
        <li>Ear pain.</li>
        <li>Vesicles around the ear or in the external auditory canal.</li>
        <li>Peripheral facial nerve palsy.</li>
        <li>Possible hearing loss, tinnitus or vertigo.</li>
    </ul>

    <h2>7. Complications</h2>

    <h3>Complications of varicella</h3>
    <ul>
        <li>Secondary bacterial skin infection, commonly involving Staphylococcus aureus or Streptococcus pyogenes.</li>
        <li>Varicella pneumonia, especially in adults and certain high-risk patients.</li>
        <li>Acute cerebellar ataxia.</li>
        <li>Encephalitis.</li>
        <li>Hepatitis.</li>
        <li>Thrombocytopenia.</li>
        <li>Severe disseminated disease in immunocompromised individuals.</li>
    </ul>

    <h3>Complications of herpes zoster</h3>
    <ul>
        <li><strong>Postherpetic neuralgia:</strong> Persistent neuropathic pain after the rash has healed.</li>
        <li>Ocular disease, including keratitis and uveitis.</li>
        <li>Facial nerve palsy.</li>
        <li>Neurological complications, including meningitis, encephalitis and myelitis.</li>
        <li>Disseminated zoster, especially in immunocompromised individuals.</li>
    </ul>

    <h2>8. VZV infection in pregnancy and newborns</h2>

    <h3>Congenital varicella syndrome</h3>
    <p>Maternal varicella infection during early pregnancy can rarely cause congenital varicella syndrome.</p>
    <p>Possible features include:</p>
    <ul>
        <li>Cutaneous scarring in a dermatomal distribution.</li>
        <li>Hypoplasia of limbs.</li>
        <li>Eye abnormalities.</li>
        <li>Neurological abnormalities.</li>
        <li>Growth restriction.</li>
    </ul>

    <h3>Neonatal varicella</h3>
    <p>Severe neonatal varicella can occur when maternal infection develops close to delivery, particularly when the newborn is exposed around the period of delivery before adequate maternal antibody protection is available.</p>

    <p><strong>Clinical importance:</strong> Varicella during pregnancy and suspected neonatal infection require prompt specialist assessment.</p>

    <h2>9. Laboratory diagnosis</h2>

    <h3>A. Clinical diagnosis</h3>
    <p>Typical chickenpox or shingles can often be recognised clinically. Laboratory confirmation is useful in atypical presentations, severe disease, immunocompromised patients and suspected complications.</p>

    <h3>B. PCR</h3>
    <ul>
        <li>PCR for VZV DNA is the preferred confirmatory test in many clinical settings.</li>
        <li>Vesicle fluid, cells from the lesion base or crust material are useful specimens.</li>
        <li>CSF PCR may be used when VZV neurological infection is suspected.</li>
    </ul>

    <h3>C. Serology</h3>
    <ul>
        <li>VZV-specific IgG indicates previous infection or vaccination and can help assess immunity.</li>
        <li>Serology may be useful in selected cases when immunity status is uncertain.</li>
        <li>IgM has limitations and should not be relied upon alone to diagnose acute infection or reactivation.</li>
    </ul>

    <h3>D. Viral culture</h3>
    <p>Viral culture is less commonly used because it is less sensitive and slower than molecular testing.</p>

    <h2>10. Treatment</h2>

    <h3>A. Treatment of uncomplicated varicella</h3>
    <ul>
        <li>Supportive care, adequate fluids and rest.</li>
        <li>Calamine lotion or other suitable measures may help relieve itching.</li>
        <li>Paracetamol may be used for fever when appropriate.</li>
        <li>Avoid aspirin in children with varicella because of the association with Reye syndrome.</li>
        <li>Ibuprofen is generally avoided when possible because of an association with severe bacterial skin and soft tissue complications.</li>
    </ul>

    <h3>B. Antiviral treatment</h3>
    <ul>
        <li>Acyclovir is an important antiviral used for VZV infection.</li>
        <li>Valacyclovir is an oral antiviral option for suitable patients.</li>
        <li>Famciclovir is another option for herpes zoster in appropriate adults.</li>
        <li>Early treatment of herpes zoster, ideally within 72 hours of rash onset, can reduce acute symptoms and lesion progression.</li>
        <li>Intravenous acyclovir is used for severe, disseminated or complicated infection and selected high-risk patients.</li>
    </ul>

    <h3>C. Postherpetic neuralgia</h3>
    <p>Management may include neuropathic pain medicines such as gabapentin, pregabalin or selected antidepressants, as well as topical therapies and appropriate pain management.</p>

    <h2>11. Prevention</h2>

    <h3>A. Varicella vaccination</h3>
    <p>Varicella vaccines are live attenuated vaccines. Vaccination helps prevent primary infection and reduces the risk of severe disease.</p>
    <ul>
        <li>Vaccination is used according to national immunisation recommendations.</li>
        <li>It is generally contraindicated during pregnancy and in certain severely immunocompromised individuals.</li>
        <li>Post-exposure vaccination may prevent or modify disease in eligible susceptible individuals when given promptly.</li>
    </ul>

    <h3>B. Zoster vaccination</h3>
    <p>Recombinant zoster vaccine is a non-live vaccine used to reduce the risk of shingles and its complications in eligible adults according to local recommendations.</p>

    <h3>C. Post-exposure prophylaxis</h3>
    <ul>
        <li>Assess exposure and previous immunity.</li>
        <li>Eligible susceptible individuals may receive varicella vaccination after exposure.</li>
        <li>Varicella-zoster immune globulin may be indicated for selected high-risk susceptible individuals who cannot receive the live vaccine.</li>
        <li>Antiviral prophylaxis may be considered in selected circumstances under specialist guidance.</li>
    </ul>

    <h3>D. Infection control</h3>
    <ul>
        <li>Airborne and contact precautions are used in healthcare settings for varicella and disseminated zoster.</li>
        <li>Localised zoster in an immunocompetent patient may require covering lesions and standard precautions, according to infection-control guidance.</li>
        <li>Susceptible high-risk individuals should avoid exposure.</li>
    </ul>

    <h2>12. Difference between varicella and herpes zoster</h2>
    <table>
        <thead>
            <tr>
                <th>Feature</th>
                <th>Varicella</th>
                <th>Herpes zoster</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Mechanism</td>
                <td>Primary infection</td>
                <td>Reactivation</td>
            </tr>
            <tr>
                <td>Common name</td>
                <td>Chickenpox</td>
                <td>Shingles</td>
            </tr>
            <tr>
                <td>Rash distribution</td>
                <td>Generalised</td>
                <td>Dermatomal</td>
            </tr>
            <tr>
                <td>Laterality</td>
                <td>Widespread</td>
                <td>Usually unilateral</td>
            </tr>
            <tr>
                <td>Lesions</td>
                <td>Different stages simultaneously</td>
                <td>Grouped vesicles in an affected dermatome</td>
            </tr>
            <tr>
                <td>Common age pattern</td>
                <td>Often childhood</td>
                <td>More common with increasing age</td>
            </tr>
            <tr>
                <td>Important complication</td>
                <td>Varicella pneumonia</td>
                <td>Postherpetic neuralgia</td>
            </tr>
        </tbody>
    </table>

    <h2>13. Important examination points</h2>
    <ul>
        <li>VZV is HHV-3.</li>
        <li>It belongs to the family Herpesviridae.</li>
        <li>It is an enveloped, double-stranded DNA virus.</li>
        <li>Primary infection causes chickenpox.</li>
        <li>Reactivation causes shingles.</li>
        <li>Latency occurs in sensory ganglia.</li>
        <li>Chickenpox produces lesions in successive crops and different stages.</li>
        <li>Shingles usually follows a unilateral dermatome.</li>
        <li>Postherpetic neuralgia is a major complication of herpes zoster.</li>
        <li>PCR from lesion material is a preferred confirmatory test.</li>
        <li>Acyclovir is an important antiviral drug.</li>
        <li>Varicella vaccine is live attenuated; recombinant zoster vaccine is non-live.</li>
    </ul>

    <div class="info-box">
        <strong>Clinical pearl:</strong> A patient with a painful unilateral vesicular rash following a dermatome most likely has herpes zoster due to reactivation of latent VZV.
    </div>
    `,

    revision: `
    <h2>VZV: High-yield revision</h2>

    <h3>Classification</h3>
    <ul>
        <li>Human herpesvirus 3 (HHV-3).</li>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Alphaherpesvirinae.</li>
        <li>Genome: Linear double-stranded DNA.</li>
        <li>Envelope: Present.</li>
    </ul>

    <h3>Two major diseases</h3>
    <ul>
        <li>Primary infection = Varicella (chickenpox).</li>
        <li>Reactivation = Herpes zoster (shingles).</li>
    </ul>

    <h3>Pathogenesis</h3>
    <ul>
        <li>Entry mainly through respiratory mucosa.</li>
        <li>Initial replication and viraemia.</li>
        <li>Spread to skin causes chickenpox.</li>
        <li>Latency in sensory ganglia.</li>
        <li>Reactivation causes dermatomal shingles.</li>
    </ul>

    <h3>Clinical features</h3>
    <ul>
        <li>Chickenpox: generalised itchy vesicular rash.</li>
        <li>Lesions appear in successive crops.</li>
        <li>Different lesion stages are visible simultaneously.</li>
        <li>Shingles: painful, unilateral dermatomal vesicles.</li>
        <li>Hutchinson sign: vesicles on the tip or side of the nose, suggesting nasociliary involvement.</li>
        <li>Ramsay Hunt syndrome: ear vesicles with facial nerve palsy.</li>
    </ul>

    <h3>Important complications</h3>
    <ul>
        <li>Varicella: bacterial skin infection, pneumonia and cerebellar ataxia.</li>
        <li>Zoster: postherpetic neuralgia and ocular complications.</li>
        <li>Pregnancy: congenital varicella syndrome and neonatal varicella.</li>
    </ul>

    <h3>Diagnosis and treatment</h3>
    <ul>
        <li>Preferred confirmation: VZV PCR from lesion material.</li>
        <li>CSF PCR: useful in suspected neurological infection.</li>
        <li>Antiviral drugs: acyclovir, valacyclovir and famciclovir.</li>
        <li>Severe disease: intravenous acyclovir may be required.</li>
    </ul>

    <h3>Prevention</h3>
    <ul>
        <li>Varicella vaccine: live attenuated.</li>
        <li>Recombinant zoster vaccine: non-live.</li>
        <li>Selected high-risk exposures: consider VZV immune globulin.</li>
    </ul>

    <h3>Exam memory points</h3>
    <ul>
        <li>HHV-3 = VZV.</li>
        <li>Chickenpox = primary infection.</li>
        <li>Shingles = reactivation.</li>
        <li>Latency = sensory ganglia.</li>
        <li>Dermatomal painful rash = herpes zoster.</li>
        <li>Persistent pain after shingles = postherpetic neuralgia.</li>
        <li>Best lesion confirmation = PCR.</li>
    </ul>
    `
},

{
    id: "epstein-barr-virus",
    title: "19. Epstein-Barr Virus (EBV)",

    detail: `
    <h2>1. Introduction</h2>
    <p>Epstein-Barr virus (EBV), also known as human herpesvirus 4 (HHV-4), is a member of the family Herpesviridae and subfamily Gammaherpesvirinae.</p>

    <p>EBV is a widespread human virus that establishes lifelong infection. It is best known for causing infectious mononucleosis and is associated with several malignancies.</p>

    <h2>2. Classification</h2>
    <ul>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Gammaherpesvirinae.</li>
        <li>Virus: Epstein-Barr virus.</li>
        <li>Human herpesvirus designation: HHV-4.</li>
        <li>Genome: Linear double-stranded DNA.</li>
        <li>Envelope: Present.</li>
        <li>Latency: Mainly in B lymphocytes.</li>
    </ul>

    <h2>3. Structure and important viral proteins</h2>
    <p>EBV is an enveloped virus with an icosahedral capsid and a double-stranded DNA genome.</p>

    <h3>Important viral proteins</h3>
    <ul>
        <li><strong>gp350/220:</strong> Major envelope glycoprotein involved in attachment to CD21 (complement receptor 2) on B lymphocytes.</li>
        <li><strong>gp42:</strong> Participates in entry into B cells through interaction with HLA class II molecules.</li>
        <li><strong>EBNA proteins:</strong> Epstein-Barr nuclear antigens involved in viral genome maintenance and regulation of infected cells.</li>
        <li><strong>LMP1:</strong> Latent membrane protein that mimics certain CD40 signalling effects and promotes B-cell survival and proliferation.</li>
        <li><strong>LMP2:</strong> Helps maintain latent infection by influencing B-cell receptor signalling.</li>
    </ul>

    <h2>4. Transmission and epidemiology</h2>
    <ul>
        <li>Primarily transmitted through saliva.</li>
        <li>May spread through kissing and sharing saliva-contaminated objects.</li>
        <li>Less commonly transmitted through blood transfusion or organ transplantation.</li>
        <li>Primary infection commonly occurs during childhood in many populations.</li>
        <li>Infection acquired during adolescence or adulthood is more likely to present as infectious mononucleosis.</li>
        <li>After primary infection, EBV persists throughout life.</li>
    </ul>

    <p>The incubation period for infectious mononucleosis is commonly around 4–6 weeks.</p>

    <h2>5. Pathogenesis</h2>

    <h3>A. Entry and initial infection</h3>
    <ol>
        <li>EBV enters mainly through the oropharyngeal mucosa following exposure to infected saliva.</li>
        <li>It infects susceptible epithelial cells and B lymphocytes.</li>
        <li>Viral gp350/220 binds to CD21 on B lymphocytes.</li>
        <li>Additional viral glycoproteins facilitate entry into the cell.</li>
        <li>Infected B cells undergo activation and proliferation.</li>
    </ol>

    <h3>B. Immune response</h3>
    <p>The host immune response, particularly cytotoxic CD8-positive T lymphocytes, plays a major role in controlling EBV-infected B cells.</p>

    <p>The atypical lymphocytes seen in infectious mononucleosis are mainly activated cytotoxic T cells responding to EBV-infected B lymphocytes. They are not themselves the infected B cells.</p>

    <h3>C. Latency</h3>
    <p>EBV establishes lifelong latency in memory B lymphocytes. Different latency programmes involve expression of different combinations of viral proteins and RNAs.</p>

    <ul>
        <li>Latency I: Limited viral protein expression, classically including EBNA1; associated with Burkitt lymphoma.</li>
        <li>Latency II: Expression includes EBNA1 and latent membrane proteins such as LMP1 and LMP2; associated with some Hodgkin lymphomas and nasopharyngeal carcinomas.</li>
        <li>Latency III: Broad expression of latent EBV proteins, including multiple EBNAs and LMPs; commonly seen in post-transplant lymphoproliferative disorders.</li>
    </ul>

    <h2>6. Clinical manifestations</h2>

    <h3>A. Infectious mononucleosis</h3>
    <p>Infectious mononucleosis is the classic clinical presentation of primary EBV infection in adolescents and young adults.</p>

    <h4>Classic clinical triad</h4>
    <ol>
        <li>Fever.</li>
        <li>Pharyngitis or tonsillitis.</li>
        <li>Posterior cervical lymphadenopathy.</li>
    </ol>

    <h4>Other clinical features</h4>
    <ul>
        <li>Marked fatigue and malaise.</li>
        <li>Generalised lymphadenopathy.</li>
        <li>Splenomegaly.</li>
        <li>Hepatomegaly in some patients.</li>
        <li>Palatal petechiae.</li>
        <li>Periorbital oedema may occur.</li>
        <li>Occasional mild hepatitis with elevated liver enzymes.</li>
    </ul>

    <h3>B. Aminopenicillin-associated rash</h3>
    <p>Patients with infectious mononucleosis may develop a prominent maculopapular rash after receiving ampicillin or amoxicillin.</p>
    <p>This association is an important clinical examination point. The rash does not automatically establish a permanent penicillin allergy, and future allergy assessment may be appropriate.</p>

    <h3>C. EBV-associated oral hairy leukoplakia</h3>
    <ul>
        <li>Usually occurs in immunocompromised individuals, particularly people with advanced HIV infection.</li>
        <li>Produces white, corrugated or vertically ridged plaques, commonly on the lateral borders of the tongue.</li>
        <li>Lesions are generally non-scrapable.</li>
        <li>It is caused by EBV infection of oral epithelial cells.</li>
    </ul>

    <h2>7. EBV and malignancy</h2>
    <p>EBV is associated with several lymphoid and epithelial malignancies.</p>

    <h3>A. Burkitt lymphoma</h3>
    <ul>
        <li>Strongly associated with EBV in endemic African Burkitt lymphoma.</li>
        <li>Frequently presents as a rapidly growing tumour involving the jaw or facial bones in endemic childhood cases.</li>
        <li>Abdominal involvement is common in sporadic cases.</li>
        <li>Characteristically associated with MYC gene translocation, commonly t(8;14).</li>
        <li>Histology shows a characteristic starry-sky appearance.</li>
        <li>In endemic areas, chronic malaria-associated immune dysregulation contributes to risk.</li>
    </ul>

    <h3>B. Nasopharyngeal carcinoma</h3>
    <ul>
        <li>Strong association with EBV, particularly non-keratinising nasopharyngeal carcinoma.</li>
        <li>May present with a neck mass, nasal obstruction, epistaxis or hearing symptoms.</li>
        <li>More common in certain geographical and ethnic populations.</li>
    </ul>

    <h3>C. Hodgkin lymphoma</h3>
    <p>EBV is associated with a subset of classical Hodgkin lymphoma cases. Viral proteins may contribute to survival and proliferation of malignant cells.</p>

    <h3>D. Other associated malignancies</h3>
    <ul>
        <li>Post-transplant lymphoproliferative disorders.</li>
        <li>Some gastric carcinomas.</li>
        <li>Some cases of extranodal NK/T-cell lymphoma.</li>
        <li>Primary central nervous system lymphoma in selected immunocompromised patients.</li>
    </ul>

    <h2>8. Laboratory diagnosis</h2>

    <h3>A. Full blood count and blood film</h3>
    <ul>
        <li>Lymphocytosis is common.</li>
        <li>Atypical lymphocytes may be seen on peripheral blood film.</li>
        <li>These are mainly reactive CD8-positive T lymphocytes.</li>
        <li>Mild thrombocytopenia or other cytopenias may occur.</li>
    </ul>

    <h3>B. Heterophile antibody test</h3>
    <p>The heterophile antibody test, commonly called the Monospot test, detects heterophile antibodies that may develop during infectious mononucleosis.</p>
    <ul>
        <li>Useful in appropriate adolescents and adults with a compatible clinical presentation.</li>
        <li>May be negative early in infection.</li>
        <li>Less sensitive in young children.</li>
        <li>A negative result does not exclude EBV infection.</li>
    </ul>

    <h3>C. EBV-specific serology</h3>
    <table>
        <thead>
            <tr>
                <th>Antibody</th>
                <th>Clinical interpretation</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>VCA IgM</td>
                <td>Usually indicates recent or acute infection.</td>
            </tr>
            <tr>
                <td>VCA IgG</td>
                <td>Appears during acute infection and usually persists for life.</td>
            </tr>
            <tr>
                <td>EBNA IgG</td>
                <td>Usually appears several weeks to months after primary infection and persists.</td>
            </tr>
            <tr>
                <td>EA antibodies</td>
                <td>May be present during active infection but are not independently diagnostic of reactivation.</td>
            </tr>
        </tbody>
    </table>

    <h3>Typical serological patterns</h3>
    <ul>
        <li><strong>Acute primary infection:</strong> VCA IgM positive, VCA IgG positive or developing, EBNA IgG negative.</li>
        <li><strong>Past infection:</strong> VCA IgG positive and EBNA IgG positive, with VCA IgM usually negative.</li>
        <li><strong>Suspected reactivation:</strong> Requires clinical interpretation; antibody patterns alone may not establish active disease.</li>
    </ul>

    <h3>D. Molecular diagnosis</h3>
    <p>EBV DNA PCR or quantitative viral load testing may be useful in selected patients, particularly immunocompromised individuals and those with suspected EBV-associated lymphoproliferative disease. It is not routinely required for uncomplicated infectious mononucleosis.</p>

    <h2>9. Treatment and management</h2>

    <h3>A. Infectious mononucleosis</h3>
    <ul>
        <li>Usually managed with supportive treatment.</li>
        <li>Rest and adequate hydration.</li>
        <li>Analgesics and antipyretics when appropriate.</li>
        <li>Avoid unnecessary antibiotics because the illness is viral.</li>
        <li>Avoid contact sports and strenuous activity during the period of splenic enlargement because of the risk of splenic rupture.</li>
    </ul>

    <h3>B. Corticosteroids</h3>
    <p>Corticosteroids are not routinely recommended for uncomplicated infectious mononucleosis. They may be considered in selected severe complications, such as significant upper airway obstruction or certain serious haematological complications, under specialist supervision.</p>

    <h3>C. Antiviral drugs</h3>
    <p>Acyclovir and related antiviral agents can reduce EBV replication in certain settings, but they have not demonstrated routine clinical benefit for uncomplicated infectious mononucleosis. They are not standard treatment for ordinary cases.</p>

    <h3>D. EBV-associated malignancies</h3>
    <p>Treatment depends on the particular malignancy and may include chemotherapy, immunotherapy, radiotherapy or reduction of immunosuppression in selected transplant-associated conditions.</p>

    <h2>10. Complications</h2>
    <ul>
        <li>Splenic enlargement and potentially life-threatening splenic rupture.</li>
        <li>Upper airway obstruction due to severe tonsillar enlargement.</li>
        <li>Hepatitis.</li>
        <li>Haemolytic anaemia.</li>
        <li>Thrombocytopenia.</li>
        <li>Neurological complications, including meningitis, encephalitis and Guillain-Barré syndrome.</li>
        <li>Rare severe EBV-associated lymphoproliferative disease.</li>
    </ul>

    <h2>11. Prevention</h2>
    <ul>
        <li>Avoid sharing drinks, utensils and items contaminated with saliva.</li>
        <li>Avoid kissing when infectious mononucleosis is suspected or active.</li>
        <li>Good infection-control practices are important in healthcare settings.</li>
        <li>There is currently no routinely licensed EBV vaccine.</li>
        <li>EBV can be shed in saliva even after symptoms have resolved, making complete prevention of transmission difficult.</li>
    </ul>

    <h2>12. Important differential diagnosis</h2>
    <p>Other conditions can produce a mononucleosis-like illness:</p>
    <ul>
        <li>Cytomegalovirus infection.</li>
        <li>Acute HIV infection.</li>
        <li>Toxoplasmosis.</li>
        <li>Some viral hepatitis infections.</li>
        <li>Other respiratory viral infections.</li>
    </ul>

    <h2>13. Important examination points</h2>
    <ul>
        <li>EBV is HHV-4.</li>
        <li>It belongs to the Gammaherpesvirinae subfamily.</li>
        <li>It infects B lymphocytes through CD21.</li>
        <li>It establishes latency in memory B cells.</li>
        <li>Infectious mononucleosis causes fever, pharyngitis and posterior cervical lymphadenopathy.</li>
        <li>Atypical lymphocytes are mainly reactive CD8-positive T cells.</li>
        <li>VCA IgM suggests acute primary infection.</li>
        <li>EBNA IgG generally indicates past infection when interpreted with other antibodies.</li>
        <li>Burkitt lymphoma is associated with MYC translocation and a starry-sky appearance.</li>
        <li>EBV is associated with nasopharyngeal carcinoma and some Hodgkin lymphomas.</li>
        <li>Splenic rupture is an important complication of infectious mononucleosis.</li>
    </ul>

    <div class="info-box">
        <strong>Clinical pearl:</strong> A young adult with fever, sore throat, posterior cervical lymphadenopathy, atypical lymphocytosis and splenomegaly should raise suspicion for infectious mononucleosis due to EBV.
    </div>
    `,

    revision: `
    <h2>EBV: High-yield revision</h2>

    <h3>Classification</h3>
    <ul>
        <li>Human herpesvirus 4 (HHV-4).</li>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Gammaherpesvirinae.</li>
        <li>Genome: Linear double-stranded DNA.</li>
        <li>Envelope: Present.</li>
    </ul>

    <h3>Transmission and target cells</h3>
    <ul>
        <li>Transmission: Mainly saliva.</li>
        <li>Major target: B lymphocytes.</li>
        <li>Attachment: gp350/220 binds CD21.</li>
        <li>Latency: Memory B lymphocytes.</li>
    </ul>

    <h3>Classic disease: Infectious mononucleosis</h3>
    <ul>
        <li>Fever.</li>
        <li>Pharyngitis or tonsillitis.</li>
        <li>Posterior cervical lymphadenopathy.</li>
        <li>Splenomegaly.</li>
        <li>Fatigue and malaise.</li>
        <li>Atypical lymphocytes: mainly reactive CD8-positive T cells.</li>
    </ul>

    <h3>Important associations</h3>
    <ul>
        <li>Burkitt lymphoma.</li>
        <li>Nasopharyngeal carcinoma.</li>
        <li>Some Hodgkin lymphomas.</li>
        <li>Post-transplant lymphoproliferative disorders.</li>
        <li>Oral hairy leukoplakia.</li>
    </ul>

    <h3>Diagnosis</h3>
    <ul>
        <li>Full blood count: lymphocytosis.</li>
        <li>Blood film: atypical reactive lymphocytes.</li>
        <li>Monospot: heterophile antibodies.</li>
        <li>VCA IgM: recent or acute infection.</li>
        <li>VCA IgG: usually persists for life.</li>
        <li>EBNA IgG: usually indicates past infection.</li>
        <li>EBV PCR: useful in selected immunocompromised patients.</li>
    </ul>

    <h3>Treatment</h3>
    <ul>
        <li>Supportive treatment for uncomplicated mononucleosis.</li>
        <li>Avoid contact sports during the period of splenic enlargement.</li>
        <li>Avoid routine ampicillin or amoxicillin in suspected EBV mononucleosis.</li>
        <li>Corticosteroids only for selected severe complications.</li>
        <li>Antivirals are not routinely indicated for uncomplicated disease.</li>
    </ul>

    <h3>Important complications</h3>
    <ul>
        <li>Splenic rupture.</li>
        <li>Airway obstruction.</li>
        <li>Hepatitis.</li>
        <li>Haemolytic anaemia.</li>
        <li>Neurological complications.</li>
    </ul>

    <h3>Exam memory points</h3>
    <ul>
        <li>HHV-4 = EBV.</li>
        <li>CD21 = B-cell entry receptor.</li>
        <li>CD8 T cells = atypical reactive lymphocytes.</li>
        <li>VCA IgM = acute infection.</li>
        <li>EBNA IgG = usually past infection.</li>
        <li>Burkitt lymphoma = MYC translocation, t(8;14).</li>
        <li>Nasopharyngeal carcinoma = important EBV association.</li>
        <li>Splenic rupture = serious complication.</li>
    </ul>
    `
},

{
    id: "cytomegalovirus",
    title: "20. Cytomegalovirus (CMV)",

    detail: `
    <h2>1. Introduction and Classification</h2>

    <p>Cytomegalovirus (CMV) is a member of the Herpesviridae family. It is a widespread human pathogen that usually causes asymptomatic or mild infection in immunocompetent individuals but can cause severe disease in fetuses, newborns and immunocompromised patients.</p>

    <ul>
        <li><strong>Family:</strong> Herpesviridae</li>
        <li><strong>Subfamily:</strong> Betaherpesvirinae</li>
        <li><strong>Genus:</strong> Cytomegalovirus</li>
        <li><strong>Species:</strong> Human cytomegalovirus (HHV-5)</li>
        <li><strong>Genome:</strong> Linear double-stranded DNA.</li>
        <li><strong>Structure:</strong> Enveloped virus with an icosahedral capsid and tegument.</li>
    </ul>

    <h2>2. General Characteristics</h2>

    <ul>
        <li>CMV is an enveloped double-stranded DNA virus.</li>
        <li>It is relatively species-specific, with humans serving as its natural host.</li>
        <li>It has the largest genome among human herpesviruses.</li>
        <li>It establishes lifelong latency after primary infection.</li>
        <li>It can reactivate when cellular immunity becomes impaired.</li>
        <li>Infected cells may become enlarged, a phenomenon called cytomegaly.</li>
    </ul>

    <h2>3. Transmission</h2>

    <p>CMV is transmitted through contact with infected body fluids.</p>

    <ul>
        <li>Saliva and urine, particularly from young children.</li>
        <li>Sexual contact through genital secretions.</li>
        <li>Breast milk.</li>
        <li>Transplacental transmission from mother to fetus.</li>
        <li>Exposure during childbirth.</li>
        <li>Organ transplantation and blood transfusion.</li>
    </ul>

    <p>CMV may be shed intermittently in saliva, urine and genital secretions, even by individuals without symptoms.</p>

    <h2>4. Pathogenesis and Latency</h2>

    <ol>
        <li>CMV enters the body through mucosal surfaces or infected body fluids.</li>
        <li>It infects susceptible epithelial cells, endothelial cells and other cell types.</li>
        <li>The virus replicates and may spread through the bloodstream, including within infected leukocytes.</li>
        <li>It establishes latency mainly in cells of the monocyte-myeloid lineage, including hematopoietic progenitor cells.</li>
        <li>When cellular immunity is weakened, latent CMV may reactivate and cause disease.</li>
    </ol>

    <p><strong>Important:</strong> Cell-mediated immunity, especially CD4 and CD8 T-cell responses, is essential for controlling CMV infection.</p>

    <h2>5. Clinical Manifestations</h2>

    <h3>A. Infection in Immunocompetent Individuals</h3>

    <p>Most infections are asymptomatic. Some patients develop a mononucleosis-like illness characterized by:</p>

    <ul>
        <li>Prolonged fever.</li>
        <li>Fatigue and malaise.</li>
        <li>Lymphadenopathy may occur.</li>
        <li>Hepatitis with elevated liver enzymes.</li>
    </ul>

    <p>Unlike Epstein-Barr virus infectious mononucleosis, CMV mononucleosis is usually heterophile-antibody negative and often has less prominent pharyngitis and lymphadenopathy.</p>

    <h3>B. Congenital CMV Infection</h3>

    <p>Congenital CMV occurs when the virus is transmitted from an infected mother to the fetus during pregnancy. It is one of the leading infectious causes of congenital sensorineural hearing loss.</p>

    <p>Many infected newborns have no obvious symptoms at birth, but some develop significant disease.</p>

    <p><strong>Clinical features include:</strong></p>

    <ul>
        <li>Sensorineural hearing loss, which may be delayed or progressive.</li>
        <li>Microcephaly.</li>
        <li>Periventricular intracranial calcifications.</li>
        <li>Seizures and neurological impairment.</li>
        <li>Chorioretinitis.</li>
        <li>Hepatosplenomegaly.</li>
        <li>Jaundice and hepatitis.</li>
        <li>Thrombocytopenia and petechiae.</li>
        <li>Intrauterine growth restriction.</li>
    </ul>

    <p><strong>Classic examination association:</strong> Congenital CMV is associated with periventricular calcifications, whereas congenital toxoplasmosis classically produces more diffuse intracranial calcifications.</p>

    <h3>C. CMV in Immunocompromised Patients</h3>

    <p>Severe CMV disease occurs particularly in patients with advanced HIV infection, organ transplant recipients and patients receiving immunosuppressive treatment.</p>

    <h4>1. CMV Retinitis</h4>
    <ul>
        <li>Commonly occurs in severe immunosuppression.</li>
        <li>Causes blurred vision, floaters and visual field defects.</li>
        <li>May progress to blindness if untreated.</li>
        <li>Fundoscopy may reveal retinal haemorrhages and areas of necrotizing retinitis.</li>
        <li>Classically described as having a pizza-pie or cottage-cheese-and-ketchup appearance.</li>
    </ul>

    <h4>2. CMV Gastrointestinal Disease</h4>
    <ul>
        <li>Esophagitis may cause painful swallowing (odynophagia).</li>
        <li>Colitis may cause abdominal pain, fever and bloody diarrhoea.</li>
        <li>Endoscopy may reveal mucosal ulceration.</li>
    </ul>

    <h4>3. CMV Pneumonitis</h4>
    <ul>
        <li>May occur in transplant recipients and severely immunocompromised patients.</li>
        <li>Features include fever, cough, dyspnoea and hypoxia.</li>
        <li>Imaging may show diffuse pulmonary infiltrates.</li>
    </ul>

    <h4>4. Other Manifestations</h4>
    <ul>
        <li>Hepatitis.</li>
        <li>Encephalitis and other neurological complications.</li>
        <li>Bone marrow suppression.</li>
        <li>Disseminated CMV infection involving multiple organs.</li>
    </ul>

    <h2>6. Laboratory Diagnosis</h2>

    <h3>A. Polymerase Chain Reaction (PCR)</h3>
    <ul>
        <li>CMV DNA PCR detects viral genetic material.</li>
        <li>Quantitative PCR measures CMV viral load in blood.</li>
        <li>Useful for monitoring patients at risk of CMV disease, particularly transplant recipients.</li>
        <li>Blood PCR alone does not always establish tissue-invasive disease.</li>
    </ul>

    <h3>B. Serology</h3>
    <ul>
        <li><strong>CMV IgM:</strong> May indicate recent or active infection, but can persist or appear during reactivation.</li>
        <li><strong>CMV IgG:</strong> Indicates previous exposure or infection.</li>
        <li><strong>IgG avidity:</strong> Helps estimate the timing of primary infection, particularly in pregnancy. Low avidity supports recent primary infection, while high avidity generally supports older infection.</li>
    </ul>

    <p>Serology must be interpreted in the clinical context. Maternal antibody results alone cannot diagnose congenital CMV in a newborn.</p>

    <h3>C. Histopathology</h3>

    <p>CMV-infected cells may show:</p>

    <ul>
        <li>Enlarged cells, known as cytomegalic cells.</li>
        <li>Large intranuclear inclusion bodies surrounded by a clear halo.</li>
        <li>Characteristic appearance described as an <strong>owl's eye inclusion body</strong>.</li>
        <li>Intranuclear and sometimes intracytoplasmic inclusions.</li>
    </ul>

    <h3>D. Diagnosis of Congenital CMV</h3>

    <ul>
        <li>CMV PCR from saliva or urine collected within the first 21 days of life is used to establish congenital infection.</li>
        <li>A positive saliva result should generally be confirmed using urine PCR.</li>
        <li>Testing after 21 days may not reliably distinguish congenital from postnatal infection.</li>
    </ul>

    <h2>7. Treatment</h2>

    <h3>A. Ganciclovir</h3>
    <ul>
        <li>Important antiviral used for serious CMV disease.</li>
        <li>Inhibits viral DNA synthesis after activation by viral enzymes.</li>
        <li>Can be administered intravenously.</li>
        <li>Important adverse effect: bone marrow suppression, especially neutropenia.</li>
    </ul>

    <h3>B. Valganciclovir</h3>
    <ul>
        <li>Oral prodrug of ganciclovir.</li>
        <li>Used for selected CMV infections and prevention or treatment in transplant recipients.</li>
        <li>May be used in selected infants with symptomatic congenital CMV under specialist supervision.</li>
    </ul>

    <h3>C. Foscarnet</h3>
    <ul>
        <li>Used in selected cases of ganciclovir-resistant CMV or when ganciclovir cannot be used.</li>
        <li>Directly inhibits viral DNA polymerase.</li>
        <li>Important adverse effects include nephrotoxicity and electrolyte disturbances.</li>
    </ul>

    <h3>D. Cidofovir</h3>
    <ul>
        <li>Alternative antiviral for selected resistant CMV infections.</li>
        <li>Inhibits viral DNA polymerase.</li>
        <li>Major adverse effect: nephrotoxicity.</li>
    </ul>

    <p><strong>Note:</strong> Uncomplicated CMV infection in immunocompetent individuals usually requires supportive care rather than antiviral treatment. Treatment decisions depend on disease severity and the patient's immune status.</p>

    <h2>8. Prevention</h2>

    <ul>
        <li>Handwashing, particularly after changing nappies or contact with young children's saliva and urine.</li>
        <li>Avoid sharing food, drinks and utensils with young children.</li>
        <li>Safer sexual practices.</li>
        <li>Screening and monitoring strategies in selected transplant settings.</li>
        <li>Appropriate use of antiviral prophylaxis or pre-emptive treatment in high-risk transplant recipients.</li>
    </ul>

    <p>There is currently no routinely licensed CMV vaccine for general use.</p>

    <h2>9. Important Examination Points</h2>

    <ul>
        <li>CMV is human herpesvirus 5 (HHV-5).</li>
        <li>It belongs to the Betaherpesvirinae subfamily.</li>
        <li>It causes lifelong latent infection.</li>
        <li>It produces owl's eye intranuclear inclusion bodies.</li>
        <li>Congenital CMV is associated with periventricular calcifications and sensorineural hearing loss.</li>
        <li>CMV retinitis is an important opportunistic infection in advanced HIV disease.</li>
        <li>Ganciclovir and valganciclovir are major anti-CMV drugs.</li>
        <li>Ganciclovir may cause bone marrow suppression.</li>
        <li>CMV is usually heterophile-antibody negative.</li>
        <li>CMV PCR is important in diagnosis and monitoring.</li>
    </ul>

    <h2>10. Comparison: CMV versus EBV</h2>

    <table>
        <thead>
            <tr>
                <th>Feature</th>
                <th>CMV</th>
                <th>EBV</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Human herpesvirus</td>
                <td>HHV-5</td>
                <td>HHV-4</td>
            </tr>
            <tr>
                <td>Subfamily</td>
                <td>Betaherpesvirinae</td>
                <td>Gammaherpesvirinae</td>
            </tr>
            <tr>
                <td>Main cellular association</td>
                <td>Monocyte-myeloid lineage latency</td>
                <td>B-cell infection and memory B-cell latency</td>
            </tr>
            <tr>
                <td>Mononucleosis</td>
                <td>Usually heterophile negative</td>
                <td>Often heterophile positive</td>
            </tr>
            <tr>
                <td>Characteristic finding</td>
                <td>Owl's eye inclusions</td>
                <td>Atypical reactive lymphocytes</td>
            </tr>
            <tr>
                <td>Congenital disease</td>
                <td>Important cause of congenital infection</td>
                <td>Not a typical major cause of congenital disease</td>
            </tr>
            <tr>
                <td>Important malignancy associations</td>
                <td>No established classic malignancy association comparable to EBV</td>
                <td>Burkitt lymphoma, Hodgkin lymphoma and nasopharyngeal carcinoma</td>
            </tr>
            <tr>
                <td>Important antivirals</td>
                <td>Ganciclovir and valganciclovir</td>
                <td>No routine antiviral treatment for uncomplicated infectious mononucleosis</td>
            </tr>
        </tbody>
    </table>
    `,

    revision: `
    <h2>CMV — Rapid Revision Notes</h2>

    <h3>Classification</h3>
    <ul>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Betaherpesvirinae.</li>
        <li>Human herpesvirus 5 (HHV-5).</li>
        <li>Enveloped, linear double-stranded DNA virus.</li>
        <li>Establishes lifelong latency in the monocyte-myeloid lineage.</li>
    </ul>

    <h3>Transmission</h3>
    <ul>
        <li>Saliva and urine.</li>
        <li>Sexual contact.</li>
        <li>Breast milk.</li>
        <li>Transplacental transmission.</li>
        <li>Blood transfusion and organ transplantation.</li>
    </ul>

    <h3>Clinical Manifestations</h3>
    <ul>
        <li>Usually asymptomatic in healthy individuals.</li>
        <li>Heterophile-negative mononucleosis-like illness.</li>
        <li>Congenital infection: hearing loss, microcephaly and periventricular calcifications.</li>
        <li>Immunocompromised patients: retinitis, colitis, esophagitis and pneumonitis.</li>
    </ul>

    <h3>Classic Diagnostic Findings</h3>
    <ul>
        <li>Owl's eye intranuclear inclusion bodies.</li>
        <li>CMV DNA detected by PCR.</li>
        <li>Quantitative PCR helps monitor viral load.</li>
        <li>Congenital CMV: saliva or urine PCR within the first 21 days of life.</li>
    </ul>

    <h3>Treatment</h3>
    <ul>
        <li>Ganciclovir — important treatment for serious CMV disease.</li>
        <li>Valganciclovir — oral prodrug of ganciclovir.</li>
        <li>Foscarnet — option for selected resistant infections.</li>
        <li>Cidofovir — alternative in selected cases.</li>
    </ul>

    <h3>High-Yield Examination Associations</h3>
    <ul>
        <li>HHV-5 = CMV.</li>
        <li>Owl's eye inclusions = CMV.</li>
        <li>Periventricular calcifications = congenital CMV.</li>
        <li>Sensorineural hearing loss = important congenital CMV complication.</li>
        <li>Retinitis in advanced HIV = think CMV.</li>
        <li>Ganciclovir = bone marrow suppression.</li>
        <li>Foscarnet = nephrotoxicity and electrolyte disturbances.</li>
    </ul>
    `
},

{
    id: "hhv-6-7",
    title: "21. Human Herpesvirus 6 and 7 (HHV-6 and HHV-7)",

    detail: `
    <h2>1. Introduction and Classification</h2>

    <p>Human herpesviruses 6 and 7 are members of the Herpesviridae family. They are widespread viruses that commonly infect children during early life. HHV-6 is strongly associated with roseola infantum, also known as exanthem subitum or sixth disease.</p>

    <ul>
        <li><strong>Family:</strong> Herpesviridae</li>
        <li><strong>Subfamily:</strong> Betaherpesvirinae</li>
        <li><strong>HHV-6:</strong> Includes HHV-6A and HHV-6B.</li>
        <li><strong>HHV-7:</strong> Human herpesvirus 7.</li>
        <li><strong>Genome:</strong> Linear double-stranded DNA.</li>
        <li><strong>Structure:</strong> Enveloped viruses with an icosahedral capsid.</li>
    </ul>

    <p>HHV-6B is the principal cause of classic roseola infantum. HHV-6A is less clearly associated with a specific clinical syndrome. HHV-7 can also cause roseola-like illness.</p>

    <h2>2. General Characteristics</h2>

    <ul>
        <li>Both viruses belong to the Betaherpesvirinae subfamily.</li>
        <li>They are enveloped double-stranded DNA viruses.</li>
        <li>Primary infection commonly occurs during childhood.</li>
        <li>They establish lifelong latency after primary infection.</li>
        <li>They can reactivate in immunocompromised individuals.</li>
        <li>HHV-6 has a strong association with T lymphocytes, particularly CD4-positive T cells.</li>
    </ul>

    <h2>3. Transmission</h2>

    <ul>
        <li>Saliva is an important route of transmission.</li>
        <li>Close contact with infected individuals facilitates spread.</li>
        <li>Primary infection commonly occurs during infancy or early childhood.</li>
        <li>Transmission may also occur through transplantation in selected circumstances.</li>
    </ul>

    <h2>4. Pathogenesis</h2>

    <ol>
        <li>The virus enters through mucosal surfaces, commonly following exposure to saliva.</li>
        <li>It infects susceptible immune cells, including T lymphocytes.</li>
        <li>Primary infection produces viraemia and a systemic immune response.</li>
        <li>HHV-6B may produce roseola infantum in young children.</li>
        <li>Following primary infection, the virus establishes lifelong latency.</li>
        <li>Reactivation may occur during severe immunosuppression.</li>
    </ol>

    <h3>Important Special Feature: Chromosomally Integrated HHV-6</h3>

    <p>HHV-6 has a unique biological feature: its DNA can integrate into human chromosomes. In some individuals, the integrated viral genome is inherited through the germline. This is called inherited chromosomally integrated HHV-6 (iciHHV-6).</p>

    <p>This is important because persistently high HHV-6 DNA levels in blood do not always indicate active viral replication. Clinicians must distinguish chromosomal integration from active infection.</p>

    <h2>5. Clinical Manifestations</h2>

    <h3>A. Roseola Infantum (Sixth Disease)</h3>

    <p>Roseola infantum is classically caused by HHV-6B and usually affects infants and young children, particularly between 6 months and 2 years of age.</p>

    <h4>Classical Clinical Presentation</h4>

    <ol>
        <li>Sudden onset of high fever, often around 39–40°C.</li>
        <li>Fever lasts approximately 3–5 days in typical cases.</li>
        <li>The fever resolves abruptly.</li>
        <li>A pink or rose-coloured maculopapular rash appears, usually beginning on the trunk.</li>
        <li>The rash may spread to the neck and proximal limbs.</li>
        <li>The rash usually disappears within a short period without scarring.</li>
    </ol>

    <p><strong>Classic examination clue:</strong> High fever followed by a rash as the fever subsides.</p>

    <h3>B. Febrile Seizures</h3>

    <ul>
        <li>HHV-6B infection is an important cause of febrile seizures in young children.</li>
        <li>Seizures are usually associated with the high fever of primary infection.</li>
        <li>Most febrile seizures are self-limiting, although clinical assessment is important to exclude other causes.</li>
    </ul>

    <h3>C. Neurological Complications</h3>

    <ul>
        <li>Encephalitis.</li>
        <li>Encephalopathy.</li>
        <li>Seizures, including prolonged seizures in some cases.</li>
        <li>Rare neurological complications following severe infection or reactivation.</li>
    </ul>

    <h3>D. Disease in Immunocompromised Patients</h3>

    <p>HHV-6, particularly HHV-6B, may reactivate in transplant recipients and other severely immunocompromised individuals.</p>

    <ul>
        <li>Encephalitis, particularly after allogeneic haematopoietic stem cell transplantation.</li>
        <li>Bone marrow suppression.</li>
        <li>Pneumonitis in selected cases.</li>
        <li>Other complications associated with viral reactivation.</li>
    </ul>

    <h3>E. HHV-7 Infection</h3>

    <ul>
        <li>Primary infection commonly occurs during childhood.</li>
        <li>It may cause a roseola-like febrile illness.</li>
        <li>It may be associated with febrile seizures.</li>
        <li>Most infections are mild or asymptomatic.</li>
        <li>Reactivation may occur in immunocompromised individuals.</li>
    </ul>

    <h2>6. Laboratory Diagnosis</h2>

    <h3>A. Clinical Diagnosis</h3>

    <p>Classic roseola infantum is usually diagnosed clinically based on the characteristic sequence of high fever followed by a rash after defervescence.</p>

    <h3>B. PCR Testing</h3>

    <ul>
        <li>PCR detects HHV-6 or HHV-7 DNA.</li>
        <li>It is useful in selected cases of encephalitis and suspected infection in immunocompromised patients.</li>
        <li>Quantitative PCR may help assess viral DNA levels.</li>
        <li>Results must be interpreted carefully because chromosomally integrated HHV-6 can produce persistently high DNA levels.</li>
    </ul>

    <h3>C. Serology</h3>

    <ul>
        <li>Specific IgM may support recent infection.</li>
        <li>IgG indicates previous exposure or immune response.</li>
        <li>Serology is not routinely required for typical uncomplicated roseola.</li>
    </ul>

    <h3>D. Other Investigations</h3>

    <p>In suspected neurological disease, cerebrospinal fluid examination and PCR may be required. However, a positive HHV-6 PCR result in cerebrospinal fluid must be interpreted alongside clinical findings and the possibility of chromosomal integration.</p>

    <h2>7. Treatment</h2>

    <h3>A. Uncomplicated Roseola</h3>

    <ul>
        <li>Usually requires supportive treatment.</li>
        <li>Encourage adequate fluid intake.</li>
        <li>Use appropriate antipyretics for fever and discomfort.</li>
        <li>Most children recover without specific antiviral treatment.</li>
    </ul>

    <h3>B. Severe HHV-6 Disease</h3>

    <p>Severe disease, particularly encephalitis in transplant recipients, requires specialist assessment.</p>

    <ul>
        <li><strong>Ganciclovir:</strong> An antiviral used in selected cases.</li>
        <li><strong>Foscarnet:</strong> Another important treatment option for severe HHV-6 disease.</li>
        <li>Choice of treatment depends on the clinical situation, drug toxicity and specialist guidance.</li>
    </ul>

    <p>These antivirals are not routinely indicated for uncomplicated roseola in otherwise healthy children.</p>

    <h2>8. Prevention</h2>

    <ul>
        <li>Hand hygiene and general infection-control practices.</li>
        <li>Reduce exposure to infected saliva where practical.</li>
        <li>Appropriate infection monitoring in selected transplant recipients.</li>
        <li>There is currently no routinely licensed vaccine for HHV-6 or HHV-7.</li>
    </ul>

    <h2>9. Differential Diagnosis of Roseola</h2>

    <table>
        <thead>
            <tr>
                <th>Condition</th>
                <th>Typical Features</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Roseola infantum</td>
                <td>High fever followed by rash after fever subsides.</td>
            </tr>
            <tr>
                <td>Measles</td>
                <td>Fever, cough, coryza, conjunctivitis and descending rash; Koplik spots may occur.</td>
            </tr>
            <tr>
                <td>Rubella</td>
                <td>Mild fever, lymphadenopathy and fine maculopapular rash.</td>
            </tr>
            <tr>
                <td>Scarlet fever</td>
                <td>Streptococcal pharyngitis with a fine sandpaper-like rash.</td>
            </tr>
            <tr>
                <td>Parvovirus B19</td>
                <td>Slapped-cheek appearance followed by a lacy rash.</td>
            </tr>
        </tbody>
    </table>

    <h2>10. Important Examination Points</h2>

    <ul>
        <li>HHV-6 and HHV-7 belong to Betaherpesvirinae.</li>
        <li>HHV-6B is the major cause of roseola infantum.</li>
        <li>Roseola is also called exanthem subitum or sixth disease.</li>
        <li>High fever is followed by a maculopapular rash as the fever subsides.</li>
        <li>HHV-6 is associated with febrile seizures in young children.</li>
        <li>HHV-6 may reactivate after transplantation and cause encephalitis.</li>
        <li>Chromosomally integrated HHV-6 can complicate PCR interpretation.</li>
        <li>Uncomplicated roseola is treated supportively.</li>
    </ul>
    `,

    revision: `
    <h2>HHV-6 and HHV-7 — Rapid Revision Notes</h2>

    <h3>Classification</h3>
    <ul>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Betaherpesvirinae.</li>
        <li>Both are enveloped double-stranded DNA viruses.</li>
        <li>HHV-6 has two major variants: HHV-6A and HHV-6B.</li>
    </ul>

    <h3>Transmission and Pathogenesis</h3>
    <ul>
        <li>Saliva is an important route of transmission.</li>
        <li>Primary infection usually occurs in childhood.</li>
        <li>HHV-6 infects T lymphocytes, including CD4-positive cells.</li>
        <li>Both viruses establish lifelong latency.</li>
    </ul>

    <h3>Classic Clinical Disease</h3>
    <ul>
        <li>HHV-6B causes roseola infantum.</li>
        <li>Also called sixth disease or exanthem subitum.</li>
        <li>Usually affects infants and young children.</li>
        <li>High fever for approximately 3–5 days.</li>
        <li>Fever subsides, followed by a pink maculopapular rash.</li>
        <li>Associated with febrile seizures.</li>
    </ul>

    <h3>Other Important Complications</h3>
    <ul>
        <li>Encephalitis.</li>
        <li>Encephalopathy.</li>
        <li>Reactivation after transplantation.</li>
        <li>Bone marrow suppression in selected cases.</li>
    </ul>

    <h3>Diagnosis</h3>
    <ul>
        <li>Typical roseola is diagnosed clinically.</li>
        <li>PCR is useful in selected severe infections.</li>
        <li>Chromosomally integrated HHV-6 can cause persistently high DNA levels.</li>
    </ul>

    <h3>Treatment</h3>
    <ul>
        <li>Uncomplicated roseola: supportive treatment.</li>
        <li>Severe disease: specialist-directed ganciclovir or foscarnet in selected cases.</li>
        <li>No routinely licensed vaccine.</li>
    </ul>

    <h3>High-Yield Examination Associations</h3>
    <ul>
        <li>HHV-6B = Roseola infantum.</li>
        <li>Sixth disease = Exanthem subitum.</li>
        <li>High fever followed by rash = Roseola.</li>
        <li>HHV-6 = Febrile seizures in young children.</li>
        <li>HHV-6 reactivation = Important post-transplant complication.</li>
    </ul>
    `
},

{
    id: "hhv-8",
    title: "22. Human Herpesvirus 8 (HHV-8) — Kaposi Sarcoma",

    detail: `
    <h2>1. Introduction and Classification</h2>

    <p>Human herpesvirus 8 (HHV-8), also known as Kaposi sarcoma-associated herpesvirus (KSHV), is an oncogenic virus associated with several malignancies, particularly Kaposi sarcoma.</p>

    <ul>
        <li><strong>Family:</strong> Herpesviridae</li>
        <li><strong>Subfamily:</strong> Gammaherpesvirinae</li>
        <li><strong>Genus:</strong> Rhadinovirus</li>
        <li><strong>Genome:</strong> Linear double-stranded DNA.</li>
        <li><strong>Structure:</strong> Enveloped virus with an icosahedral capsid.</li>
    </ul>

    <p>HHV-8 establishes lifelong latent infection and has the ability to promote cellular proliferation and inhibit normal mechanisms of cell death.</p>

    <h2>2. Transmission</h2>

    <ul>
        <li>Saliva is an important route of transmission.</li>
        <li>Sexual contact, particularly through sexual exposure involving saliva and genital secretions.</li>
        <li>Blood exposure, including selected transfusion-related and transplantation-related transmission.</li>
        <li>Mother-to-child transmission may occur, although it is less common.</li>
    </ul>

    <h2>3. Pathogenesis and Oncogenic Mechanisms</h2>

    <p>HHV-8 infects several cell types, including endothelial cells, B lymphocytes and other cells.</p>

    <ol>
        <li>The virus enters susceptible cells following exposure.</li>
        <li>It establishes latent or lytic infection.</li>
        <li>During latency, viral proteins help infected cells survive and proliferate.</li>
        <li>Viral proteins interfere with cellular growth regulation, apoptosis and immune responses.</li>
        <li>Inflammatory signals and angiogenic factors promote the development of vascular lesions.</li>
        <li>In immunocompromised individuals, particularly those with advanced HIV disease, the risk of HHV-8-associated malignancies increases.</li>
    </ol>

    <h3>Important Viral Proteins</h3>

    <ul>
        <li><strong>LANA (latency-associated nuclear antigen):</strong> Helps maintain viral DNA in infected cells and interferes with tumour suppressor pathways.</li>
        <li><strong>vCyclin:</strong> Promotes cell-cycle progression.</li>
        <li><strong>vFLIP:</strong> Helps infected cells resist apoptosis and influences inflammatory signalling.</li>
        <li><strong>Viral interleukin-6 (vIL-6):</strong> Promotes cellular growth and inflammatory activity.</li>
        <li><strong>Viral chemokines:</strong> Contribute to inflammation and tumour microenvironment development.</li>
    </ul>

    <h2>4. Clinical Manifestations</h2>

    <h3>A. Kaposi Sarcoma</h3>

    <p>Kaposi sarcoma is an angioproliferative malignancy associated with HHV-8. It arises from cells with endothelial differentiation and is characterized by vascular proliferation.</p>

    <h4>Clinical Features</h4>

    <ul>
        <li>Red, purple, brown or violaceous skin lesions.</li>
        <li>Lesions may be flat patches, raised plaques or nodules.</li>
        <li>Commonly affects the skin of the lower limbs.</li>
        <li>May involve the oral cavity, particularly the palate.</li>
        <li>Visceral involvement may affect the gastrointestinal tract and lungs.</li>
        <li>Advanced disease may cause bleeding, swelling and organ dysfunction.</li>
    </ul>

    <h4>Histological Features</h4>

    <ul>
        <li>Spindle-shaped tumour cells.</li>
        <li>Abnormal slit-like vascular spaces.</li>
        <li>Extravasated red blood cells.</li>
        <li>Haemosiderin deposition.</li>
        <li>Inflammatory cell infiltrates.</li>
        <li>HHV-8 LANA immunohistochemistry is a useful diagnostic marker.</li>
    </ul>

    <h3>B. Types of Kaposi Sarcoma</h3>

    <table>
        <thead>
            <tr>
                <th>Type</th>
                <th>Characteristics</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Classic Kaposi sarcoma</td>
                <td>Usually occurs in older adults, often with lesions affecting the lower limbs.</td>
            </tr>
            <tr>
                <td>Endemic African Kaposi sarcoma</td>
                <td>Occurs in sub-Saharan Africa and may affect younger individuals, sometimes with lymph node or visceral involvement.</td>
            </tr>
            <tr>
                <td>Epidemic or AIDS-associated Kaposi sarcoma</td>
                <td>Associated with HIV infection and immunosuppression; may be aggressive and involve skin, mucosa and internal organs.</td>
            </tr>
            <tr>
                <td>Iatrogenic Kaposi sarcoma</td>
                <td>Occurs in patients receiving immunosuppressive treatment, particularly transplant recipients.</td>
            </tr>
        </tbody>
    </table>

    <h3>C. Primary Effusion Lymphoma (PEL)</h3>

    <ul>
        <li>An uncommon aggressive B-cell lymphoma associated with HHV-8.</li>
        <li>Often occurs in individuals with advanced HIV infection.</li>
        <li>Typically presents as malignant fluid accumulation in body cavities.</li>
        <li>Common sites include pleural, pericardial and peritoneal cavities.</li>
        <li>Usually lacks a prominent solid tumour mass.</li>
    </ul>

    <h3>D. Multicentric Castleman Disease (MCD)</h3>

    <ul>
        <li>HHV-8 is associated with a plasmablastic form of multicentric Castleman disease.</li>
        <li>May present with generalized lymphadenopathy.</li>
        <li>Features include fever, night sweats, weight loss and fatigue.</li>
        <li>May be accompanied by hepatosplenomegaly and systemic inflammation.</li>
        <li>Can occur in people with or without HIV, although HIV-associated disease is important clinically.</li>
    </ul>

    <h2>5. Laboratory Diagnosis</h2>

    <h3>A. Histopathology</h3>

    <ul>
        <li>Biopsy of a suspicious lesion is important for diagnosing Kaposi sarcoma.</li>
        <li>Histology typically demonstrates spindle cells and abnormal vascular spaces.</li>
        <li>Extravasated red blood cells and haemosiderin may be present.</li>
    </ul>

    <h3>B. Immunohistochemistry</h3>

    <p>Immunohistochemical staining for HHV-8 latency-associated nuclear antigen (LANA) is an important diagnostic method.</p>

    <h3>C. Molecular Testing</h3>

    <ul>
        <li>HHV-8 DNA can be detected by PCR in selected clinical specimens.</li>
        <li>Quantitative PCR may help assess viral DNA levels in selected settings.</li>
        <li>Detection of viral DNA alone does not necessarily establish a diagnosis of Kaposi sarcoma.</li>
    </ul>

    <h3>D. HIV Testing and Immune Assessment</h3>

    <ul>
        <li>HIV testing is important when Kaposi sarcoma is suspected.</li>
        <li>CD4 count and HIV viral load help assess immune status in patients with HIV.</li>
        <li>Further investigations depend on suspected skin, gastrointestinal, pulmonary or other visceral involvement.</li>
    </ul>

    <h2>6. Treatment</h2>

    <h3>A. Kaposi Sarcoma</h3>

    <ul>
        <li><strong>Antiretroviral therapy (ART):</strong> Essential in HIV-associated Kaposi sarcoma because immune restoration can improve disease control.</li>
        <li><strong>Local treatment:</strong> Selected small lesions may be managed using local therapies such as radiotherapy, excision or intralesional treatment.</li>
        <li><strong>Systemic chemotherapy:</strong> Liposomal doxorubicin is an important option for advanced or symptomatic disease.</li>
        <li><strong>Paclitaxel:</strong> May be used in selected patients with advanced disease or after other treatment.</li>
    </ul>

    <p>Management depends on disease extent, symptoms, immune status and the patient's overall clinical condition.</p>

    <h3>B. Primary Effusion Lymphoma</h3>

    <ul>
        <li>Requires specialist haematology and oncology management.</li>
        <li>Combination chemotherapy may be used.</li>
        <li>ART is important in patients with HIV.</li>
    </ul>

    <h3>C. HHV-8-Associated Multicentric Castleman Disease</h3>

    <ul>
        <li>Rituximab is an important treatment option.</li>
        <li>Additional chemotherapy may be required in selected severe cases.</li>
        <li>ART should be optimized in patients with HIV.</li>
    </ul>

    <h2>7. Prevention</h2>

    <ul>
        <li>Safer sexual practices.</li>
        <li>Appropriate infection-control practices.</li>
        <li>Early HIV diagnosis and effective ART.</li>
        <li>Careful management of immunosuppression in transplant recipients.</li>
        <li>There is currently no routinely licensed HHV-8 vaccine.</li>
    </ul>

    <h2>8. Important Examination Points</h2>

    <ul>
        <li>HHV-8 is also called Kaposi sarcoma-associated herpesvirus (KSHV).</li>
        <li>It belongs to the Gammaherpesvirinae subfamily.</li>
        <li>It is an oncogenic virus.</li>
        <li>It causes Kaposi sarcoma.</li>
        <li>It is associated with primary effusion lymphoma.</li>
        <li>It is associated with HHV-8-related multicentric Castleman disease.</li>
        <li>Kaposi sarcoma commonly produces violaceous skin and mucosal lesions.</li>
        <li>Histology demonstrates spindle cells and abnormal vascular spaces.</li>
        <li>HHV-8 LANA immunohistochemistry supports diagnosis.</li>
        <li>ART is central to the management of HIV-associated Kaposi sarcoma.</li>
    </ul>

    <h2>9. Comparison of Important Oncogenic Viruses</h2>

    <table>
        <thead>
            <tr>
                <th>Virus</th>
                <th>Major Malignancy Associations</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>EBV (HHV-4)</td>
                <td>Burkitt lymphoma, some Hodgkin lymphomas and nasopharyngeal carcinoma.</td>
            </tr>
            <tr>
                <td>HHV-8</td>
                <td>Kaposi sarcoma, primary effusion lymphoma and HHV-8-associated multicentric Castleman disease.</td>
            </tr>
            <tr>
                <td>HPV</td>
                <td>Cervical cancer and other anogenital and oropharyngeal cancers.</td>
            </tr>
            <tr>
                <td>HBV and HCV</td>
                <td>Hepatocellular carcinoma, through different mechanisms.</td>
            </tr>
        </tbody>
    </table>
    `,

    revision: `
    <h2>HHV-8 — Rapid Revision Notes</h2>

    <h3>Classification</h3>
    <ul>
        <li>Also called Kaposi sarcoma-associated herpesvirus (KSHV).</li>
        <li>Family: Herpesviridae.</li>
        <li>Subfamily: Gammaherpesvirinae.</li>
        <li>Genus: Rhadinovirus.</li>
        <li>Enveloped, linear double-stranded DNA virus.</li>
    </ul>

    <h3>Transmission</h3>
    <ul>
        <li>Saliva.</li>
        <li>Sexual contact.</li>
        <li>Selected blood and organ exposure routes.</li>
    </ul>

    <h3>Major Disease Associations</h3>
    <ul>
        <li>Kaposi sarcoma.</li>
        <li>Primary effusion lymphoma.</li>
        <li>HHV-8-associated multicentric Castleman disease.</li>
    </ul>

    <h3>Kaposi Sarcoma</h3>
    <ul>
        <li>Red, purple or violaceous skin and mucosal lesions.</li>
        <li>May affect the lower limbs, oral cavity and internal organs.</li>
        <li>Histology: spindle cells and slit-like vascular spaces.</li>
        <li>HHV-8 LANA staining is an important diagnostic marker.</li>
    </ul>

    <h3>Diagnosis</h3>
    <ul>
        <li>Lesion biopsy and histopathology.</li>
        <li>HHV-8 LANA immunohistochemistry.</li>
        <li>HIV testing and immune assessment where indicated.</li>
        <li>PCR in selected clinical settings.</li>
    </ul>

    <h3>Treatment</h3>
    <ul>
        <li>Optimize ART in HIV-associated disease.</li>
        <li>Liposomal doxorubicin for selected advanced Kaposi sarcoma.</li>
        <li>Paclitaxel is another option in selected cases.</li>
        <li>Rituximab is important in HHV-8-associated multicentric Castleman disease.</li>
    </ul>

    <h3>High-Yield Examination Associations</h3>
    <ul>
        <li>HHV-8 = Kaposi sarcoma-associated herpesvirus.</li>
        <li>Violaceous lesions = Kaposi sarcoma.</li>
        <li>Spindle cells and abnormal vascular spaces = Kaposi sarcoma.</li>
        <li>LANA immunohistochemistry = HHV-8 marker.</li>
        <li>HHV-8 = Primary effusion lymphoma.</li>
        <li>HHV-8 = Multicentric Castleman disease.</li>
    </ul>
    `
},

{
    id: "human-papillomavirus",
    title: "23. Human Papillomavirus (HPV)",

    detail: `
    <h2>1. Introduction and Classification</h2>

    <p>Human papillomavirus (HPV) is a group of DNA viruses that infect epithelial cells of the skin and mucous membranes. Some types cause benign lesions such as warts, while others are associated with precancerous lesions and malignancies.</p>

    <ul>
        <li><strong>Family:</strong> Papillomaviridae.</li>
        <li><strong>Genus:</strong> Alphapapillomavirus and other genera, depending on the HPV type.</li>
        <li><strong>Genome:</strong> Circular double-stranded DNA.</li>
        <li><strong>Envelope:</strong> Non-enveloped.</li>
        <li><strong>Capsid:</strong> Icosahedral.</li>
        <li><strong>Replication site:</strong> Nucleus of infected epithelial cells.</li>
    </ul>

    <p>HPV is not a herpesvirus. It belongs to the separate Papillomaviridae family.</p>

    <h2>2. Structure and General Characteristics</h2>

    <ul>
        <li>HPV is a small, non-enveloped virus.</li>
        <li>It contains a circular double-stranded DNA genome.</li>
        <li>The capsid consists mainly of two structural proteins: L1 and L2.</li>
        <li>L1 is the major capsid protein and is used in HPV vaccine production.</li>
        <li>It infects squamous epithelial cells.</li>
        <li>Viral replication is closely linked to epithelial cell differentiation.</li>
        <li>Different HPV types show preference for different epithelial sites.</li>
    </ul>

    <h2>3. Classification According to Cancer Risk</h2>

    <h3>A. Low-Risk HPV Types</h3>

    <p>These types are mainly associated with benign epithelial lesions rather than cervical cancer.</p>

    <ul>
        <li><strong>HPV 6 and 11:</strong> Responsible for most cases of anogenital warts.</li>
        <li>They may also cause recurrent respiratory papillomatosis.</li>
    </ul>

    <h3>B. High-Risk HPV Types</h3>

    <p>These types are associated with persistent infection, precancerous lesions and malignancies.</p>

    <ul>
        <li><strong>HPV 16:</strong> A major cause of cervical cancer and strongly associated with oropharyngeal and other anogenital cancers.</li>
        <li><strong>HPV 18:</strong> Another major cause of cervical cancer.</li>
        <li>Other high-risk types include HPV 31, 33, 35, 45, 52 and 58.</li>
    </ul>

    <p><strong>Important:</strong> Persistent infection with high-risk HPV types is the major viral risk factor for cervical cancer. Most HPV infections, however, clear spontaneously without causing cancer.</p>

    <h2>4. Transmission</h2>

    <ul>
        <li>Sexual contact, including vaginal, anal and oral contact.</li>
        <li>Direct skin-to-skin or mucosal contact with infected areas.</li>
        <li>Contact with infected genital skin, even when visible warts are absent.</li>
        <li>Vertical transmission from mother to child can occur but is uncommon.</li>
    </ul>

    <p>HPV may be transmitted even when the infected individual has no visible lesions or symptoms.</p>

    <h2>5. Pathogenesis</h2>

    <ol>
        <li>HPV gains access to basal epithelial cells, commonly through small breaks in the skin or mucosal surface.</li>
        <li>The virus infects basal keratinocytes.</li>
        <li>Viral DNA is maintained and replicated within infected epithelial cells.</li>
        <li>As infected cells differentiate and move towards the epithelial surface, viral replication and assembly occur.</li>
        <li>New viral particles are released from superficial epithelial cells.</li>
        <li>Persistent infection with high-risk HPV types may lead to cellular transformation and precancerous changes.</li>
    </ol>

    <h3>Oncogenic Proteins E6 and E7</h3>

    <p>The major mechanism through which high-risk HPV causes cancer involves two viral proteins: E6 and E7.</p>

    <ul>
        <li><strong>E6 protein:</strong> Promotes degradation of the p53 tumour suppressor protein, reducing apoptosis and allowing damaged cells to survive.</li>
        <li><strong>E7 protein:</strong> Binds and inactivates the retinoblastoma (Rb) tumour suppressor protein, disrupting normal cell-cycle control.</li>
    </ul>

    <p>The combined effects of E6 and E7 promote uncontrolled cell proliferation and accumulation of genetic abnormalities.</p>

    <p>Integration of high-risk HPV DNA into the host genome may occur during carcinogenesis. It can disrupt the E2 regulatory gene and contribute to increased E6 and E7 expression. However, integration is not required in every HPV-associated cancer.</p>

    <h2>6. Clinical Manifestations</h2>

    <h3>A. Common Cutaneous Warts</h3>

    <ul>
        <li>Common warts (verruca vulgaris): Usually occur on the hands and fingers.</li>
        <li>Plantar warts: Occur on the soles of the feet.</li>
        <li>Flat warts: Small, smooth, flat-topped lesions, often on the face or limbs.</li>
        <li>Periungual warts: Occur around the fingernails or toenails.</li>
    </ul>

    <h3>B. Anogenital Warts (Condylomata Acuminata)</h3>

    <ul>
        <li>Usually caused by low-risk HPV types 6 and 11.</li>
        <li>Appear as soft, flesh-coloured or pink papules.</li>
        <li>May have a cauliflower-like appearance.</li>
        <li>Can occur on the vulva, vagina, cervix, penis, scrotum and perianal region.</li>
        <li>May cause itching, discomfort or bleeding, although many are asymptomatic.</li>
    </ul>

    <h3>C. Cervical Intraepithelial Neoplasia (CIN)</h3>

    <p>Persistent high-risk HPV infection can cause precancerous changes in cervical epithelial cells.</p>

    <ul>
        <li><strong>CIN 1:</strong> Mild dysplasia, involving approximately the lower one-third of the epithelium.</li>
        <li><strong>CIN 2:</strong> Moderate dysplasia, involving approximately the lower two-thirds.</li>
        <li><strong>CIN 3:</strong> Severe dysplasia involving more than two-thirds or almost the full thickness of the epithelium; includes carcinoma in situ.</li>
    </ul>

    <p>CIN is not synonymous with invasive cervical cancer. It describes precancerous epithelial abnormalities.</p>

    <h3>D. HPV-Associated Malignancies</h3>

    <ul>
        <li>Cervical carcinoma.</li>
        <li>Anal carcinoma.</li>
        <li>Vulvar carcinoma.</li>
        <li>Vaginal carcinoma.</li>
        <li>Penile carcinoma.</li>
        <li>Some oropharyngeal cancers, particularly involving the tonsils and base of the tongue.</li>
    </ul>

    <h3>E. Recurrent Respiratory Papillomatosis</h3>

    <ul>
        <li>Usually associated with HPV types 6 and 11.</li>
        <li>Causes benign papillomas in the respiratory tract, particularly the larynx.</li>
        <li>May produce hoarseness and changes in voice.</li>
        <li>Severe disease may cause airway obstruction.</li>
        <li>Can occur in children or adults.</li>
    </ul>

    <h2>7. Laboratory Diagnosis</h2>

    <h3>A. Clinical Examination</h3>

    <p>Typical cutaneous and anogenital warts can often be diagnosed clinically.</p>

    <h3>B. Pap Smear (Cervical Cytology)</h3>

    <ul>
        <li>Detects abnormal cervical epithelial cells.</li>
        <li>May identify cellular changes associated with HPV infection.</li>
        <li>It does not directly detect HPV DNA.</li>
        <li>Abnormal results may require further evaluation, including colposcopy and biopsy.</li>
    </ul>

    <h3>C. HPV DNA Testing</h3>

    <ul>
        <li>Detects high-risk HPV genetic material.</li>
        <li>Can identify oncogenic HPV types, including HPV 16 and 18.</li>
        <li>Used in cervical cancer screening and risk assessment according to local guidelines.</li>
        <li>May be performed alongside or as an alternative to cervical cytology, depending on the screening programme.</li>
    </ul>

    <h3>D. Colposcopy and Cervical Biopsy</h3>

    <ul>
        <li>Colposcopy allows detailed examination of the cervix.</li>
        <li>Abnormal areas can be identified and biopsied.</li>
        <li>Histopathology helps determine the grade of cervical intraepithelial neoplasia.</li>
    </ul>

    <h3>E. Histopathology</h3>

    <p>A characteristic microscopic finding in HPV-infected epithelium is koilocytosis.</p>

    <ul>
        <li>Koilocytes are squamous epithelial cells with enlarged irregular nuclei.</li>
        <li>They show a clear perinuclear halo.</li>
        <li>Nuclear hyperchromasia and irregular nuclear membranes may be present.</li>
        <li>Koilocytosis is particularly associated with productive HPV infection.</li>
    </ul>

    <h2>8. Treatment</h2>

    <h3>A. Cutaneous Warts</h3>

    <ul>
        <li>Salicylic acid preparations.</li>
        <li>Cryotherapy using liquid nitrogen.</li>
        <li>Selected cases may require curettage or other local treatments.</li>
    </ul>

    <h3>B. Anogenital Warts</h3>

    <ul>
        <li>Imiquimod cream.</li>
        <li>Podophyllotoxin in appropriate patients.</li>
        <li>Cryotherapy.</li>
        <li>Trichloroacetic acid applied by a healthcare professional.</li>
        <li>Surgical removal or other ablative methods in selected cases.</li>
    </ul>

    <p>Treatment removes visible warts but does not necessarily eliminate HPV from the body. Recurrence is possible.</p>

    <h3>C. Cervical Precancerous Lesions</h3>

    <ul>
        <li>Management depends on the grade of the lesion, patient age, pregnancy status and clinical guidelines.</li>
        <li>Some low-grade lesions may be monitored because spontaneous regression can occur.</li>
        <li>Higher-grade lesions may require excisional or ablative treatment.</li>
        <li>Long-term follow-up is important.</li>
    </ul>

    <h3>D. HPV-Associated Cancers</h3>

    <p>Treatment depends on the site and stage of cancer and may involve:</p>

    <ul>
        <li>Surgery.</li>
        <li>Radiotherapy.</li>
        <li>Chemotherapy.</li>
        <li>Selected targeted or immunotherapy treatments.</li>
    </ul>

    <h2>9. Prevention</h2>

    <h3>A. HPV Vaccination</h3>

    <p>HPV vaccines protect against important HPV types responsible for cervical cancer and other HPV-related diseases.</p>

    <p>Examples include:</p>

    <ul>
        <li><strong>Bivalent vaccine:</strong> Protects against HPV 16 and 18.</li>
        <li><strong>Quadrivalent vaccine:</strong> Protects against HPV 6, 11, 16 and 18.</li>
        <li><strong>Nonavalent vaccine:</strong> Protects against HPV 6, 11, 16, 18, 31, 33, 45, 52 and 58.</li>
    </ul>

    <p>HPV vaccines are prophylactic: they prevent new infections but do not treat existing HPV infection or established lesions.</p>

    <h3>B. Cervical Cancer Screening</h3>

    <ul>
        <li>Screening can identify precancerous cervical changes before invasive cancer develops.</li>
        <li>Methods include HPV DNA testing, cervical cytology and visual inspection with acetic acid (VIA) in appropriate programmes.</li>
        <li>Screening intervals and starting ages vary according to national guidelines and available resources.</li>
        <li>Vaccination does not eliminate the need for cervical cancer screening.</li>
    </ul>

    <h3>C. Other Preventive Measures</h3>

    <ul>
        <li>Safer sexual practices reduce but do not completely eliminate HPV transmission.</li>
        <li>Condoms provide partial protection because uncovered skin may still transmit HPV.</li>
        <li>Health education and appropriate screening programmes are important.</li>
    </ul>

    <h2>10. Important Examination Points</h2>

    <ul>
        <li>HPV belongs to the Papillomaviridae family.</li>
        <li>It is a non-enveloped virus with circular double-stranded DNA.</li>
        <li>HPV 6 and 11 cause most anogenital warts.</li>
        <li>HPV 16 and 18 are major high-risk oncogenic types.</li>
        <li>E6 promotes degradation of p53.</li>
        <li>E7 inactivates the Rb tumour suppressor protein.</li>
        <li>Koilocytosis is a characteristic cytological finding.</li>
        <li>Persistent high-risk HPV infection is the major cause of cervical cancer.</li>
        <li>HPV vaccination prevents new infections but does not treat established disease.</li>
        <li>Cervical screening detects precancerous abnormalities.</li>
    </ul>

    <h2>11. Comparison of Low-Risk and High-Risk HPV</h2>

    <table>
        <thead>
            <tr>
                <th>Feature</th>
                <th>Low-Risk HPV</th>
                <th>High-Risk HPV</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Important types</td>
                <td>6 and 11</td>
                <td>16, 18, 31, 33, 45, 52 and 58</td>
            </tr>
            <tr>
                <td>Main association</td>
                <td>Benign warts</td>
                <td>Precancerous lesions and malignancy</td>
            </tr>
            <tr>
                <td>Genital manifestations</td>
                <td>Condylomata acuminata</td>
                <td>Cervical and other anogenital precancerous lesions</td>
            </tr>
            <tr>
                <td>Oncogenic potential</td>
                <td>Low</td>
                <td>High</td>
            </tr>
            <tr>
                <td>Cancer association</td>
                <td>Not a major cause of cervical cancer</td>
                <td>Strong association with cervical cancer</td>
            </tr>
        </tbody>
    </table>
    `,

    revision: `
    <h2>HPV — Rapid Revision Notes</h2>

    <h3>Classification and Structure</h3>
    <ul>
        <li>Family: Papillomaviridae.</li>
        <li>Non-enveloped virus.</li>
        <li>Circular double-stranded DNA genome.</li>
        <li>Icosahedral capsid.</li>
        <li>Infects skin and mucosal epithelial cells.</li>
    </ul>

    <h3>Important HPV Types</h3>
    <ul>
        <li>HPV 6 and 11: Most anogenital warts and recurrent respiratory papillomatosis.</li>
        <li>HPV 16 and 18: Major high-risk oncogenic types.</li>
        <li>Other high-risk types: 31, 33, 35, 45, 52 and 58.</li>
    </ul>

    <h3>Pathogenesis</h3>
    <ul>
        <li>Enters through small epithelial breaks.</li>
        <li>Infects basal epithelial cells.</li>
        <li>E6 promotes p53 degradation.</li>
        <li>E7 inactivates Rb.</li>
        <li>Persistent high-risk infection may lead to cancer.</li>
    </ul>

    <h3>Clinical Manifestations</h3>
    <ul>
        <li>Common skin warts.</li>
        <li>Plantar warts.</li>
        <li>Genital warts.</li>
        <li>Cervical intraepithelial neoplasia.</li>
        <li>Cervical and other anogenital cancers.</li>
        <li>Some oropharyngeal cancers.</li>
        <li>Recurrent respiratory papillomatosis.</li>
    </ul>

    <h3>Diagnosis</h3>
    <ul>
        <li>Pap smear detects abnormal cervical cells.</li>
        <li>HPV DNA testing detects high-risk viral types.</li>
        <li>Colposcopy and biopsy assess abnormal cervical lesions.</li>
        <li>Koilocytes show perinuclear halos and enlarged irregular nuclei.</li>
    </ul>

    <h3>Prevention</h3>
    <ul>
        <li>HPV vaccination.</li>
        <li>Cervical cancer screening.</li>
        <li>Safer sexual practices.</li>
        <li>Vaccines are preventive, not therapeutic.</li>
    </ul>

    <h3>High-Yield Examination Associations</h3>
    <ul>
        <li>HPV 6 and 11 = Genital warts.</li>
        <li>HPV 16 and 18 = High-risk oncogenic types.</li>
        <li>E6 = p53 degradation.</li>
        <li>E7 = Rb inactivation.</li>
        <li>Koilocytosis = HPV-associated epithelial change.</li>
        <li>Persistent high-risk HPV = Cervical cancer risk.</li>
        <li>L1 = Major capsid protein used in vaccine production.</li>
    </ul>
    `
},

{
    id: "poxviruses",
    title: "24. Poxviruses",

    detail: `
    <h2>1. Introduction and Classification</h2>

    <p>Poxviruses are large, complex DNA viruses belonging to the family Poxviridae. They cause several human diseases, including smallpox, mpox, molluscum contagiosum and orf.</p>

    <ul>
        <li><strong>Family:</strong> Poxviridae.</li>
        <li><strong>Genome:</strong> Linear double-stranded DNA.</li>
        <li><strong>Structure:</strong> Large, complex, enveloped or membrane-associated particles.</li>
        <li><strong>Shape:</strong> Typically brick-shaped or oval.</li>
        <li><strong>Replication site:</strong> Cytoplasm of infected cells.</li>
        <li><strong>Important feature:</strong> Poxviruses encode many enzymes required for their own DNA replication and transcription.</li>
    </ul>

    <h2>2. General Characteristics</h2>

    <ul>
        <li>Poxviruses are among the largest and most structurally complex animal viruses.</li>
        <li>They contain double-stranded DNA.</li>
        <li>They have a complex internal structure rather than a simple icosahedral capsid.</li>
        <li>They possess lateral bodies and a central core containing the viral genome and associated proteins.</li>
        <li>Unlike most DNA viruses, poxviruses replicate entirely in the cytoplasm.</li>
        <li>They carry enzymes needed for early viral transcription.</li>
        <li>Infected cells may show characteristic cytoplasmic inclusion bodies called Guarnieri bodies.</li>
    </ul>

    <h2>3. Important Human Poxviruses</h2>

    <h3>A. Orthopoxvirus Genus</h3>

    <ul>
        <li><strong>Variola virus:</strong> Causes smallpox. Naturally occurring smallpox was eradicated following a global vaccination programme.</li>
        <li><strong>Mpox virus:</strong> Causes mpox, a zoonotic disease that can spread between animals and humans and through close human contact.</li>
        <li><strong>Vaccinia virus:</strong> Used in historical smallpox vaccination and in certain modern vaccine preparations.</li>
        <li><strong>Cowpox virus:</strong> A zoonotic virus that can cause localized skin lesions in humans.</li>
    </ul>

    <h3>B. Molluscipoxvirus Genus</h3>

    <ul>
        <li><strong>Molluscum contagiosum virus:</strong> Causes molluscum contagiosum, a skin infection characterized by small, pearly, centrally umbilicated papules.</li>
    </ul>

    <h3>C. Parapoxvirus Genus</h3>

    <ul>
        <li><strong>Orf virus:</strong> Causes contagious ecthyma, commonly transmitted to humans through contact with infected sheep and goats.</li>
        <li><strong>Bovine papular stomatitis virus:</strong> Primarily affects cattle and can occasionally infect humans.</li>
    </ul>

    <h2>4. Replication of Poxviruses</h2>

    <p>Poxviruses are unusual among DNA viruses because they replicate in the cytoplasm rather than the nucleus.</p>

    <ol>
        <li><strong>Attachment:</strong> The virus attaches to receptors or attachment factors on the host cell surface.</li>
        <li><strong>Entry:</strong> Viral particles enter the cell through membrane fusion or endocytic pathways.</li>
        <li><strong>Early transcription:</strong> Viral enzymes carried within the particle begin transcription of early viral genes in the cytoplasm.</li>
        <li><strong>Uncoating:</strong> The viral core releases its DNA for replication.</li>
        <li><strong>DNA replication:</strong> Viral DNA is replicated in cytoplasmic structures called viral factories.</li>
        <li><strong>Late transcription and protein synthesis:</strong> Structural proteins and other viral components are produced.</li>
        <li><strong>Assembly:</strong> New viral particles are assembled in the cytoplasm.</li>
        <li><strong>Release:</strong> Mature virions are released through cell lysis or membrane-associated processes.</li>
    </ol>

    <p><strong>Examination point:</strong> Poxviruses are DNA viruses that replicate in the cytoplasm. Most other medically important DNA viruses replicate primarily in the nucleus.</p>

    <h2>5. Smallpox (Variola Virus)</h2>

    <p>Smallpox was a severe and highly contagious human disease caused by variola virus. It was declared eradicated by the World Health Organization in 1980 following successful global vaccination efforts.</p>

    <h3>Transmission</h3>

    <ul>
        <li>Primarily through respiratory droplets and aerosols during close contact.</li>
        <li>Direct contact with infectious skin lesions and body fluids.</li>
        <li>Contact with contaminated materials, such as bedding and clothing.</li>
    </ul>

    <h3>Clinical Features</h3>

    <ol>
        <li>Incubation period is commonly about 7–17 days.</li>
        <li>Sudden onset of high fever, headache, backache and severe malaise.</li>
        <li>A characteristic rash subsequently develops, initially involving the face and extremities.</li>
        <li>The rash spreads in a centrifugal distribution, with prominent involvement of the face and distal limbs.</li>
        <li>Lesions progress through macules, papules, vesicles, pustules and finally crusts.</li>
        <li>Lesions in a given body region tend to be at a similar stage of development.</li>
    </ol>

    <h3>Important Features</h3>

    <ul>
        <li>Deep-seated, firm skin lesions.</li>
        <li>Prominent involvement of palms and soles.</li>
        <li>Lesions are generally more concentrated on the face and extremities than on the trunk.</li>
        <li>Severe disease may cause scarring and blindness.</li>
    </ul>

    <p><strong>Important:</strong> Smallpox has been eradicated from natural circulation. A suspected case today would require urgent notification and investigation by public health authorities.</p>

    <h2>6. Mpox (Monkeypox)</h2>

    <p>Mpox is a zoonotic viral disease caused by mpox virus, an orthopoxvirus. It can spread from animals to humans and between humans through close physical contact.</p>

    <h3>Transmission</h3>

    <ul>
        <li>Direct contact with infectious skin or mucosal lesions.</li>
        <li>Contact with body fluids and lesion material.</li>
        <li>Close physical contact, including intimate or sexual contact.</li>
        <li>Exposure to contaminated bedding, clothing and other materials.</li>
        <li>Respiratory transmission may occur during prolonged close face-to-face contact.</li>
        <li>Animal-to-human transmission through bites, scratches or handling infected animals.</li>
    </ul>

    <h3>Clinical Manifestations</h3>

    <ul>
        <li>Fever and headache.</li>
        <li>Muscle aches and back pain.</li>
        <li>Fatigue and malaise.</li>
        <li>Lymphadenopathy, which is a useful clinical feature distinguishing mpox from some other rash illnesses.</li>
        <li>Skin and mucosal lesions that may be painful.</li>
        <li>Lesions may occur on the face, hands, feet, genital region, perianal region or oral mucosa.</li>
    </ul>

    <h3>Skin Lesion Development</h3>

    <p>Lesions commonly progress through the following stages:</p>

    <ol>
        <li>Macules.</li>
        <li>Papules.</li>
        <li>Vesicles.</li>
        <li>Pustules.</li>
        <li>Crusting and healing.</li>
    </ol>

    <p>Clinical presentations vary. Some patients develop only a few lesions, and genital or perianal lesions may occur without a widespread rash. The classical febrile prodrome is not present in every patient.</p>

    <h3>Complications</h3>

    <ul>
        <li>Secondary bacterial skin infections.</li>
        <li>Severe pain and proctitis.</li>
        <li>Ocular involvement and possible visual impairment.</li>
        <li>Pneumonia.</li>
        <li>Encephalitis and other neurological complications.</li>
        <li>Severe or disseminated disease, particularly in some immunocompromised patients.</li>
    </ul>

    <h2>7. Molluscum Contagiosum</h2>

    <p>Molluscum contagiosum is a common viral skin infection caused by molluscum contagiosum virus.</p>

    <h3>Transmission</h3>

    <ul>
        <li>Direct skin-to-skin contact.</li>
        <li>Autoinoculation through scratching or touching lesions.</li>
        <li>Contaminated objects such as towels and clothing.</li>
        <li>Sexual contact in adults when lesions occur in the genital region.</li>
    </ul>

    <h3>Clinical Features</h3>

    <ul>
        <li>Small, firm, pearly or flesh-coloured papules.</li>
        <li>Characteristic central umbilication.</li>
        <li>Commonly affects children.</li>
        <li>May affect the trunk, limbs, face and genital region.</li>
        <li>Usually painless, although inflammation and itching may occur.</li>
        <li>In immunocompromised patients, lesions may be numerous, large or persistent.</li>
    </ul>

    <h3>Diagnosis</h3>

    <p>Diagnosis is usually clinical. Histology, when required, may demonstrate characteristic large intracytoplasmic inclusion bodies called Henderson-Patterson bodies.</p>

    <h2>8. Orf Infection</h2>

    <p>Orf is a zoonotic skin infection caused by orf virus, a member of the Parapoxvirus genus.</p>

    <h3>Transmission</h3>

    <ul>
        <li>Direct contact with infected sheep and goats.</li>
        <li>Entry through small cuts or abrasions in the skin.</li>
        <li>Occupational exposure among farmers, veterinarians and animal handlers.</li>
    </ul>

    <h3>Clinical Features</h3>

    <ul>
        <li>Usually a localized lesion on the hands or fingers.</li>
        <li>Lesions may begin as papules and develop into nodules.</li>
        <li>May become ulcerated or crusted.</li>
        <li>Regional lymphadenopathy may occur.</li>
        <li>Most infections resolve spontaneously over several weeks.</li>
    </ul>

    <h2>9. Laboratory Diagnosis</h2>

    <h3>A. Polymerase Chain Reaction (PCR)</h3>

    <ul>
        <li>PCR is the preferred laboratory method for confirming suspected mpox.</li>
        <li>Samples are usually collected from skin or mucosal lesions.</li>
        <li>Lesion material is tested for mpox viral DNA.</li>
        <li>Other poxvirus infections may also be investigated using appropriate molecular tests.</li>
    </ul>

    <h3>B. Electron Microscopy</h3>

    <p>Poxviruses have a characteristic large, brick-shaped or oval morphology. Electron microscopy can demonstrate these structures, although it is not routinely used for diagnosis.</p>

    <h3>C. Histopathology</h3>

    <ul>
        <li>May demonstrate characteristic viral cytopathic changes.</li>
        <li>Guarnieri bodies are cytoplasmic inclusion bodies associated with orthopoxvirus infection.</li>
        <li>Molluscum contagiosum shows Henderson-Patterson bodies.</li>
    </ul>

    <h3>D. Specimen Collection</h3>

    <p>Appropriate specimen selection and collection are essential. For suspected mpox, lesion swabs or crust material are commonly used according to laboratory and public health guidance.</p>

    <h2>10. Treatment</h2>

    <h3>A. Smallpox</h3>

    <ul>
        <li>Smallpox is eradicated from natural circulation.</li>
        <li>Any suspected case would require emergency public health investigation and specialist management.</li>
        <li>Medical countermeasures are maintained for preparedness.</li>
    </ul>

    <h3>B. Mpox</h3>

    <ul>
        <li>Many patients recover with supportive care.</li>
        <li>Management includes pain control, hydration and treatment of secondary bacterial infections when present.</li>
        <li>Patients with severe disease or high risk of complications may require specialist assessment.</li>
        <li>Tecovirimat has been used for selected severe or high-risk orthopoxvirus infections under applicable protocols; its effectiveness for routine mpox treatment has not been established conclusively.</li>
    </ul>

    <h3>C. Molluscum Contagiosum</h3>

    <ul>
        <li>Many cases resolve spontaneously.</li>
        <li>Observation may be appropriate, especially in children.</li>
        <li>Selected cases may be treated using methods such as cryotherapy or curettage.</li>
        <li>Management should consider lesion location, symptoms and risk of scarring.</li>
    </ul>

    <h3>D. Orf</h3>

    <ul>
        <li>Usually resolves spontaneously.</li>
        <li>Keep lesions clean and covered.</li>
        <li>Prevent secondary bacterial infection.</li>
        <li>Severe or persistent lesions require clinical assessment.</li>
    </ul>

    <h2>11. Prevention</h2>

    <ul>
        <li>Hand hygiene and avoidance of direct contact with infectious lesions.</li>
        <li>Appropriate personal protective equipment when handling suspected infected animals.</li>
        <li>Isolation and infection-control measures for people with mpox according to public health guidance.</li>
        <li>Vaccination against mpox for eligible individuals according to national recommendations and risk assessment.</li>
        <li>Smallpox vaccination was historically central to eradication of smallpox.</li>
        <li>There is no routinely used vaccine for molluscum contagiosum or orf.</li>
    </ul>

    <h2>12. Comparison of Important Human Poxvirus Diseases</h2>

    <table>
        <thead>
            <tr>
                <th>Virus</th>
                <th>Disease</th>
                <th>Characteristic Feature</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Variola virus</td>
                <td>Smallpox</td>
                <td>Severe febrile illness with centrifugal rash and lesions at similar stages.</td>
            </tr>
            <tr>
                <td>Mpox virus</td>
                <td>Mpox</td>
                <td>Rash or mucosal lesions, often with lymphadenopathy.</td>
            </tr>
            <tr>
                <td>Molluscum contagiosum virus</td>
                <td>Molluscum contagiosum</td>
                <td>Pearly papules with central umbilication.</td>
            </tr>
            <tr>
                <td>Orf virus</td>
                <td>Orf</td>
                <td>Localized nodular skin lesion after sheep or goat exposure.</td>
            </tr>
            <tr>
                <td>Vaccinia virus</td>
                <td>Vaccine-associated infection</td>
                <td>Used in smallpox vaccine preparations.</td>
            </tr>
        </tbody>
    </table>

    <h2>13. Important Examination Points</h2>

    <ul>
        <li>Poxviruses are large, complex, double-stranded DNA viruses.</li>
        <li>They replicate in the cytoplasm.</li>
        <li>They are associated with Guarnieri bodies.</li>
        <li>Variola virus causes smallpox, which has been eradicated.</li>
        <li>Mpox is a zoonotic orthopoxvirus infection.</li>
        <li>Lymphadenopathy is an important clinical clue in mpox.</li>
        <li>Molluscum contagiosum produces centrally umbilicated papules.</li>
        <li>Henderson-Patterson bodies are associated with molluscum contagiosum.</li>
        <li>Orf is acquired through contact with infected sheep and goats.</li>
        <li>PCR of lesion material is the preferred diagnostic approach for mpox.</li>
    </ul>
    `,

    revision: `
    <h2>Poxviruses — Rapid Revision Notes</h2>

    <h3>Classification and Structure</h3>
    <ul>
        <li>Family: Poxviridae.</li>
        <li>Large, complex, enveloped or membrane-associated viruses.</li>
        <li>Linear double-stranded DNA genome.</li>
        <li>Brick-shaped or oval morphology.</li>
        <li>Replicate in the cytoplasm.</li>
        <li>Characteristic cytoplasmic Guarnieri bodies.</li>
    </ul>

    <h3>Important Human Poxviruses</h3>
    <ul>
        <li>Variola virus — smallpox.</li>
        <li>Mpox virus — mpox.</li>
        <li>Molluscum contagiosum virus — molluscum contagiosum.</li>
        <li>Orf virus — zoonotic skin infection.</li>
        <li>Vaccinia virus — smallpox vaccine preparations.</li>
    </ul>

    <h3>Smallpox</h3>
    <ul>
        <li>Caused by variola virus.</li>
        <li>Eradicated in 1980.</li>
        <li>Severe febrile illness followed by a centrifugal rash.</li>
        <li>Lesions tend to be at similar stages of development in the same body region.</li>
        <li>Palms and soles may be involved.</li>
    </ul>

    <h3>Mpox</h3>
    <ul>
        <li>Zoonotic orthopoxvirus infection.</li>
        <li>Transmission through close contact with infectious lesions and body fluids.</li>
        <li>May cause fever, lymphadenopathy and painful skin or mucosal lesions.</li>
        <li>PCR of lesion material is the preferred diagnostic method.</li>
        <li>Management includes supportive care and specialist-directed treatment when indicated.</li>
    </ul>

    <h3>Molluscum Contagiosum</h3>
    <ul>
        <li>Caused by molluscum contagiosum virus.</li>
        <li>Small pearly papules with central umbilication.</li>
        <li>Histology shows Henderson-Patterson bodies.</li>
        <li>Often resolves spontaneously.</li>
    </ul>

    <h3>Orf</h3>
    <ul>
        <li>Caused by orf virus.</li>
        <li>Associated with sheep and goats.</li>
        <li>Usually causes localized nodular lesions on the hands.</li>
    </ul>

    <h3>High-Yield Examination Associations</h3>
    <ul>
        <li>Poxvirus replication = Cytoplasm.</li>
        <li>Guarnieri bodies = Poxvirus infection.</li>
        <li>Variola = Smallpox.</li>
        <li>Smallpox = Eradicated disease.</li>
        <li>Mpox = Lymphadenopathy and characteristic skin lesions.</li>
        <li>Molluscum contagiosum = Umbilicated papules.</li>
        <li>Henderson-Patterson bodies = Molluscum contagiosum.</li>
        <li>Orf = Contact with infected sheep and goats.</li>
    </ul>
    `
},

{
    id: "hepatitis-viruses",
    title: "25. Hepatitis Viruses (HAV, HBV, HCV, HDV and HEV)",

    detail: `
    <h2>1. Introduction</h2>

    <p>Viral hepatitis refers to inflammation of the liver caused by viral infections. Five major hepatotropic viruses are responsible for most cases of acute and chronic viral hepatitis in humans: hepatitis A, B, C, D and E viruses.</p>

    <p>Although all five viruses affect the liver, they differ in their genetic structure, transmission routes, clinical course, potential for chronic infection, complications and prevention.</p>

    <h3>General Classification</h3>

    <table>
        <thead>
            <tr>
                <th>Virus</th>
                <th>Genome</th>
                <th>Family</th>
                <th>Envelope</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>HAV</td>
                <td>Positive-sense ssRNA</td>
                <td>Picornaviridae</td>
                <td>No</td>
            </tr>
            <tr>
                <td>HBV</td>
                <td>Partially double-stranded circular DNA</td>
                <td>Hepadnaviridae</td>
                <td>Yes</td>
            </tr>
            <tr>
                <td>HCV</td>
                <td>Positive-sense ssRNA</td>
                <td>Flaviviridae</td>
                <td>Yes</td>
            </tr>
            <tr>
                <td>HDV</td>
                <td>Circular negative-sense ssRNA</td>
                <td>Kolmioviridae</td>
                <td>Yes, using HBV surface antigen</td>
            </tr>
            <tr>
                <td>HEV</td>
                <td>Positive-sense ssRNA</td>
                <td>Hepeviridae</td>
                <td>Non-enveloped in stool; quasi-enveloped in blood</td>
            </tr>
        </tbody>
    </table>

    <h2>2. Hepatitis A Virus (HAV)</h2>

    <h3>A. Classification and Structure</h3>

    <ul>
        <li>Family: Picornaviridae.</li>
        <li>Genus: Hepatovirus.</li>
        <li>Genome: Positive-sense single-stranded RNA.</li>
        <li>Structure: Small, non-enveloped, icosahedral virus.</li>
        <li>Relatively resistant to environmental conditions and acid exposure.</li>
    </ul>

    <h3>B. Transmission</h3>

    <p>HAV is transmitted mainly through the faecal-oral route.</p>

    <ul>
        <li>Consumption of contaminated food and water.</li>
        <li>Poor sanitation and inadequate hand hygiene.</li>
        <li>Close household contact with an infected individual.</li>
        <li>Some sexual practices involving faecal-oral exposure.</li>
    </ul>

    <h3>C. Pathogenesis</h3>

    <ol>
        <li>Virus enters the body through contaminated food or water.</li>
        <li>It passes through the gastrointestinal tract and reaches the liver.</li>
        <li>HAV infects hepatocytes and replicates within them.</li>
        <li>Virus is released into bile and subsequently excreted in stool.</li>
        <li>Liver injury is largely immune-mediated rather than due to direct destruction by the virus.</li>
    </ol>

    <h3>D. Clinical Manifestations</h3>

    <ul>
        <li>Many children have asymptomatic or mild infection.</li>
        <li>Fever and malaise.</li>
        <li>Fatigue and anorexia.</li>
        <li>Nausea and vomiting.</li>
        <li>Right upper abdominal discomfort.</li>
        <li>Dark urine and pale stools.</li>
        <li>Jaundice.</li>
        <li>Hepatomegaly may occur.</li>
    </ul>

    <p>HAV causes acute infection and does not establish chronic hepatitis. Most patients recover completely, although rarely severe fulminant hepatitis can occur.</p>

    <h3>E. Laboratory Diagnosis</h3>

    <ul>
        <li><strong>Anti-HAV IgM:</strong> Indicates recent or acute infection.</li>
        <li><strong>Anti-HAV IgG:</strong> Indicates previous infection or vaccination and generally provides long-term immunity.</li>
        <li><strong>Liver function tests:</strong> ALT and AST are commonly elevated.</li>
        <li>Serum bilirubin may be increased in patients with jaundice.</li>
    </ul>

    <h3>F. Treatment and Prevention</h3>

    <ul>
        <li>There is no routine specific antiviral treatment for uncomplicated HAV.</li>
        <li>Management is supportive, including hydration and adequate nutrition.</li>
        <li>Hepatitis A vaccines are available.</li>
        <li>Improved sanitation and safe drinking water reduce transmission.</li>
        <li>Post-exposure prophylaxis may involve hepatitis A vaccine and, in selected individuals, immunoglobulin.</li>
    </ul>

    <h2>3. Hepatitis B Virus (HBV)</h2>

    <h3>A. Classification and Structure</h3>

    <ul>
        <li>Family: Hepadnaviridae.</li>
        <li>Genus: Orthohepadnavirus.</li>
        <li>Genome: Partially double-stranded circular DNA.</li>
        <li>Enveloped virus.</li>
        <li>Contains a viral DNA polymerase with reverse transcriptase activity.</li>
    </ul>

    <h3>B. Important Viral Antigens</h3>

    <ul>
        <li><strong>HBsAg:</strong> Hepatitis B surface antigen; indicates current HBV infection when present in serum.</li>
        <li><strong>HBcAg:</strong> Hepatitis B core antigen; found within infected hepatocytes and not usually detected as a free circulating antigen in serum.</li>
        <li><strong>HBeAg:</strong> A secreted viral protein associated with active viral replication and often higher infectivity.</li>
    </ul>

    <h3>C. Transmission</h3>

    <ul>
        <li>Parenteral transmission through infected blood.</li>
        <li>Sexual transmission.</li>
        <li>Perinatal transmission from an infected mother to her newborn.</li>
        <li>Sharing contaminated needles or sharp instruments.</li>
        <li>Unsafe medical or cosmetic procedures involving contaminated equipment.</li>
    </ul>

    <h3>D. Pathogenesis</h3>

    <ol>
        <li>HBV enters the bloodstream and reaches the liver.</li>
        <li>It enters hepatocytes through the NTCP receptor.</li>
        <li>Viral DNA is transported into the nucleus and converted into covalently closed circular DNA (cccDNA).</li>
        <li>cccDNA serves as a template for viral RNA transcription.</li>
        <li>Viral pregenomic RNA is reverse-transcribed into DNA during viral replication.</li>
        <li>Host immune responses against infected hepatocytes contribute substantially to liver injury.</li>
    </ol>

    <p><strong>Important:</strong> Persistence of nuclear cccDNA helps explain why HBV can remain difficult to eradicate completely.</p>

    <h3>E. Clinical Manifestations</h3>

    <ul>
        <li>Acute hepatitis, which may be asymptomatic or symptomatic.</li>
        <li>Fever, malaise, anorexia and nausea.</li>
        <li>Right upper quadrant discomfort.</li>
        <li>Jaundice and dark urine.</li>
        <li>Chronic hepatitis B.</li>
        <li>Liver cirrhosis.</li>
        <li>Hepatocellular carcinoma.</li>
        <li>Extrahepatic manifestations such as polyarteritis nodosa and glomerulonephritis.</li>
    </ul>

    <h3>F. Chronic Infection</h3>

    <p>Chronic HBV infection is defined by persistence of HBsAg for at least six months.</p>

    <p>The risk of developing chronic infection is strongly influenced by age at acquisition:</p>

    <ul>
        <li>Very high risk following perinatal infection.</li>
        <li>High risk following infection during early childhood.</li>
        <li>Much lower risk following infection during adulthood.</li>
    </ul>

    <h3>G. Serological Diagnosis</h3>

    <table>
        <thead>
            <tr>
                <th>Marker</th>
                <th>Meaning</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>HBsAg</td>
                <td>Current HBV infection.</td>
            </tr>
            <tr>
                <td>Anti-HBs</td>
                <td>Immunity following vaccination or recovery.</td>
            </tr>
            <tr>
                <td>Total anti-HBc</td>
                <td>Evidence of natural exposure to HBV, current or previous.</td>
            </tr>
            <tr>
                <td>IgM anti-HBc</td>
                <td>Usually indicates recent acute infection; may also appear during severe flares or reactivation.</td>
            </tr>
            <tr>
                <td>HBeAg</td>
                <td>Often associated with active replication and increased infectivity.</td>
            </tr>
            <tr>
                <td>Anti-HBe</td>
                <td>May indicate reduced replication, although exceptions occur.</td>
            </tr>
            <tr>
                <td>HBV DNA</td>
                <td>Measures viral replication and helps guide treatment and monitoring.</td>
            </tr>
        </tbody>
    </table>

    <h3>H. Important HBV Serological Patterns</h3>

    <table>
        <thead>
            <tr>
                <th>Clinical State</th>
                <th>HBsAg</th>
                <th>Anti-HBc</th>
                <th>Anti-HBs</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Acute infection</td>
                <td>Positive</td>
                <td>IgM positive</td>
                <td>Negative</td>
            </tr>
            <tr>
                <td>Chronic infection</td>
                <td>Positive</td>
                <td>Total positive, usually IgG</td>
                <td>Negative</td>
            </tr>
            <tr>
                <td>Resolved infection</td>
                <td>Negative</td>
                <td>Total positive</td>
                <td>Positive</td>
            </tr>
            <tr>
                <td>Vaccinated</td>
                <td>Negative</td>
                <td>Negative</td>
                <td>Positive</td>
            </tr>
            <tr>
                <td>Susceptible</td>
                <td>Negative</td>
                <td>Negative</td>
                <td>Negative</td>
            </tr>
        </tbody>
    </table>

    <h3>I. Window Period</h3>

    <p>The window period is a phase in which HBsAg has disappeared but anti-HBs has not yet become detectable.</p>

    <p>During this period, IgM anti-HBc is an important marker that supports the diagnosis of acute HBV infection.</p>

    <h3>J. Treatment</h3>

    <ul>
        <li>Many adults with uncomplicated acute HBV infection recover without specific antiviral therapy.</li>
        <li>Severe or fulminant acute hepatitis requires specialist management.</li>
        <li>Chronic HBV treatment may include tenofovir or entecavir, depending on clinical assessment and treatment guidelines.</li>
        <li>Regular monitoring is important to assess liver disease and hepatocellular carcinoma risk.</li>
    </ul>

    <h3>K. Prevention</h3>

    <ul>
        <li>Hepatitis B vaccination.</li>
        <li>Birth-dose vaccination as soon as possible after delivery, ideally within 24 hours, according to WHO recommendations.</li>
        <li>Hepatitis B immunoglobulin (HBIG) plus vaccination for newborns of HBsAg-positive mothers according to applicable protocols.</li>
        <li>Safe blood transfusion practices.</li>
        <li>Safe injection practices.</li>
        <li>Safer sexual practices.</li>
        <li>Antiviral prophylaxis during pregnancy for eligible women with high HBV DNA levels to reduce mother-to-child transmission.</li>
    </ul>

    <h2>4. Hepatitis C Virus (HCV)</h2>

    <h3>A. Classification and Structure</h3>

    <ul>
        <li>Family: Flaviviridae.</li>
        <li>Genus: Hepacivirus.</li>
        <li>Genome: Positive-sense single-stranded RNA.</li>
        <li>Enveloped virus.</li>
        <li>Shows substantial genetic variability.</li>
    </ul>

    <h3>B. Transmission</h3>

    <ul>
        <li>Primarily through exposure to infected blood.</li>
        <li>Sharing contaminated injecting equipment.</li>
        <li>Unsafe medical procedures and unscreened blood exposure.</li>
        <li>Sexual transmission is possible but generally less efficient than blood-borne transmission.</li>
        <li>Perinatal transmission may occur.</li>
    </ul>

    <h3>C. Pathogenesis</h3>

    <ol>
        <li>HCV enters the bloodstream following exposure.</li>
        <li>It infects hepatocytes and replicates in the cytoplasm.</li>
        <li>Viral genetic variability allows it to evade aspects of host immune responses.</li>
        <li>Persistent infection may lead to chronic inflammation and progressive liver fibrosis.</li>
        <li>Long-term infection may result in cirrhosis and hepatocellular carcinoma.</li>
    </ol>

    <h3>D. Clinical Manifestations</h3>

    <ul>
        <li>Acute infection is often asymptomatic.</li>
        <li>Some patients develop fatigue, nausea and jaundice.</li>
        <li>Chronic infection is common if acute infection is not cleared spontaneously.</li>
        <li>Chronic hepatitis may progress silently for years.</li>
        <li>Liver fibrosis and cirrhosis may develop.</li>
        <li>Hepatocellular carcinoma is a major long-term complication, especially in patients with cirrhosis.</li>
    </ul>

    <h3>E. Extrahepatic Manifestations</h3>

    <ul>
        <li>Mixed cryoglobulinaemia.</li>
        <li>Membranoproliferative glomerulonephritis.</li>
        <li>Porphyria cutanea tarda.</li>
        <li>Lichen planus.</li>
        <li>Some cases of B-cell non-Hodgkin lymphoma.</li>
    </ul>

    <h3>F. Laboratory Diagnosis</h3>

    <ul>
        <li><strong>Anti-HCV antibody:</strong> Indicates exposure to HCV but cannot alone distinguish current from resolved infection.</li>
        <li><strong>HCV RNA PCR:</strong> Detects current viraemia and confirms active infection.</li>
        <li><strong>HCV core antigen:</strong> May be used as an alternative marker of active infection where available.</li>
        <li>Liver function tests help assess liver injury.</li>
        <li>Fibrosis assessment helps determine the extent of liver disease.</li>
    </ul>

    <h3>G. Treatment</h3>

    <p>Direct-acting antiviral drugs (DAAs) have transformed the management of hepatitis C.</p>

    <ul>
        <li>Examples include sofosbuvir-based regimens.</li>
        <li>Glecaprevir/pibrentasvir is another commonly used pangenotypic regimen.</li>
        <li>Modern treatment can cure more than 95% of many treated populations, depending on regimen and clinical circumstances.</li>
        <li>Successful treatment is assessed by sustained virological response, commonly undetectable HCV RNA 12 weeks after treatment (SVR12).</li>
    </ul>

    <p>Unlike HBV, there is currently no licensed preventive vaccine against HCV.</p>

    <h2>5. Hepatitis D Virus (HDV)</h2>

    <h3>A. Classification and Structure</h3>

    <ul>
        <li>Family: Kolmioviridae.</li>
        <li>Genome: Small circular negative-sense single-stranded RNA.</li>
        <li>Defective virus that requires HBV surface antigen (HBsAg) to form infectious particles.</li>
        <li>Uses host-cell RNA polymerase for replication.</li>
    </ul>

    <h3>B. Transmission</h3>

    <ul>
        <li>Blood-borne transmission.</li>
        <li>Sexual transmission.</li>
        <li>Perinatal transmission is less common.</li>
        <li>Occurs only in individuals who have HBV infection.</li>
    </ul>

    <h3>C. Types of Infection</h3>

    <h4>1. Co-infection</h4>

    <p>Simultaneous infection with HBV and HDV.</p>

    <ul>
        <li>May cause severe acute hepatitis.</li>
        <li>Many patients clear both infections following recovery.</li>
        <li>Chronic HDV infection is less common than after superinfection.</li>
    </ul>

    <h4>2. Superinfection</h4>

    <p>HDV infection in a person who already has chronic HBV infection.</p>

    <ul>
        <li>May cause severe acute hepatitis.</li>
        <li>Has a high risk of progressing to chronic HDV infection.</li>
        <li>May accelerate liver fibrosis and cirrhosis.</li>
    </ul>

    <h3>D. Clinical Manifestations</h3>

    <ul>
        <li>Acute hepatitis.</li>
        <li>Severe hepatic inflammation.</li>
        <li>Chronic hepatitis in persistent infection.</li>
        <li>Rapid progression to cirrhosis in some patients.</li>
        <li>Increased risk of liver failure and hepatocellular carcinoma in advanced chronic liver disease.</li>
    </ul>

    <h3>E. Laboratory Diagnosis</h3>

    <ul>
        <li>Anti-HDV antibodies indicate exposure.</li>
        <li>HDV RNA PCR demonstrates active viral replication.</li>
        <li>HBsAg positivity is required for ongoing HDV infection.</li>
        <li>Liver function tests and fibrosis assessment help evaluate disease severity.</li>
    </ul>

    <h3>F. Treatment and Prevention</h3>

    <ul>
        <li>Pegylated interferon alfa has been used for selected patients, with variable success.</li>
        <li>Bulevirtide is an HDV entry inhibitor approved in some regions for selected patients with chronic hepatitis D.</li>
        <li>Management of coexisting HBV and advanced liver disease is important.</li>
        <li>HBV vaccination prevents HDV infection in people who are not already infected with HBV.</li>
        <li>There is no separate HDV vaccine.</li>
    </ul>

    <h2>6. Hepatitis E Virus (HEV)</h2>

    <h3>A. Classification and Structure</h3>

    <ul>
        <li>Family: Hepeviridae.</li>
        <li>Genus: Paslahepevirus.</li>
        <li>Genome: Positive-sense single-stranded RNA.</li>
        <li>Non-enveloped in stool, but may circulate in a quasi-enveloped form in blood.</li>
    </ul>

    <h3>B. Transmission</h3>

    <ul>
        <li>Faecal-oral transmission through contaminated water.</li>
        <li>Food-borne transmission from undercooked infected animal meat, particularly pork and game meat in some regions.</li>
        <li>Blood transfusion is a possible route in selected settings.</li>
        <li>Mother-to-child transmission may occur.</li>
    </ul>

    <h3>C. Clinical Manifestations</h3>

    <ul>
        <li>Many infections are asymptomatic or mild.</li>
        <li>Acute hepatitis with fever, malaise, nausea and jaundice.</li>
        <li>Dark urine and pale stools may occur.</li>
        <li>Usually self-limiting in immunocompetent individuals.</li>
        <li>Chronic HEV infection can occur in some immunocompromised patients, especially transplant recipients.</li>
    </ul>

    <h3>D. Hepatitis E in Pregnancy</h3>

    <p>HEV is particularly important in pregnancy, especially with some genotypes and in certain endemic settings.</p>

    <ul>
        <li>Severe acute hepatitis may occur.</li>
        <li>Risk of fulminant hepatic failure may be increased.</li>
        <li>Maternal and fetal complications may occur.</li>
        <li>Prompt clinical assessment is important in pregnant patients with suspected HEV infection.</li>
    </ul>

    <h3>E. Laboratory Diagnosis</h3>

    <ul>
        <li>Anti-HEV IgM supports recent infection.</li>
        <li>Anti-HEV IgG indicates previous exposure or immune response.</li>
        <li>HEV RNA PCR detects viral genetic material and is particularly useful in selected immunocompromised patients.</li>
        <li>Liver enzymes are commonly elevated during acute hepatitis.</li>
    </ul>

    <h3>F. Treatment and Prevention</h3>

    <ul>
        <li>Most acute HEV infections require supportive treatment.</li>
        <li>Chronic HEV in selected immunocompromised patients may require reduction of immunosuppression when safe and specialist-directed antiviral treatment.</li>
        <li>Ribavirin may be considered in selected chronic infections under specialist supervision.</li>
        <li>Safe drinking water and improved sanitation are essential preventive measures.</li>
        <li>An HEV vaccine has been licensed in China, but it is not widely available globally.</li>
    </ul>

    <h2>7. Comparative Summary of the Five Hepatitis Viruses</h2>

    <table>
        <thead>
            <tr>
                <th>Feature</th>
                <th>HAV</th>
                <th>HBV</th>
                <th>HCV</th>
                <th>HDV</th>
                <th>HEV</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Genome</td>
                <td>RNA</td>
                <td>DNA</td>
                <td>RNA</td>
                <td>RNA</td>
                <td>RNA</td>
            </tr>
            <tr>
                <td>Envelope</td>
                <td>No</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>Yes, uses HBsAg</td>
                <td>Variable</td>
            </tr>
            <tr>
                <td>Main transmission</td>
                <td>Faecal-oral</td>
                <td>Blood, sex, perinatal</td>
                <td>Blood</td>
                <td>Blood, sex</td>
                <td>Faecal-oral, food-borne</td>
            </tr>
            <tr>
                <td>Chronic infection</td>
                <td>No</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>In selected patients</td>
            </tr>
            <tr>
                <td>Cirrhosis</td>
                <td>No chronic progression</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>Rarely, in chronic infection</td>
            </tr>
            <tr>
                <td>Vaccine</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>No</td>
                <td>HBV vaccine prevents HDV</td>
                <td>Limited availability</td>
            </tr>
        </tbody>
    </table>

    <h2>8. Important Examination Associations</h2>

    <ul>
        <li>HAV: Faecal-oral transmission and acute hepatitis without chronic infection.</li>
        <li>HBV: DNA virus with reverse transcriptase activity.</li>
        <li>HBV: Associated with cirrhosis and hepatocellular carcinoma.</li>
        <li>HBV window period: IgM anti-HBc is an important marker.</li>
        <li>HCV: High likelihood of chronic infection and no licensed vaccine.</li>
        <li>HCV: Direct-acting antivirals can achieve cure in most treated patients.</li>
        <li>HDV: Requires HBsAg from HBV.</li>
        <li>HDV superinfection: Greater risk of chronic progressive liver disease.</li>
        <li>HEV: Important cause of severe hepatitis in pregnancy in certain endemic settings.</li>
        <li>HEV: Chronic infection may occur in immunocompromised patients.</li>
    </ul>
    `,

    revision: `
    <h2>Hepatitis Viruses — Rapid Revision Notes</h2>

    <h3>HAV — Hepatitis A</h3>
    <ul>
        <li>Family: Picornaviridae.</li>
        <li>Positive-sense ssRNA, non-enveloped.</li>
        <li>Faecal-oral transmission.</li>
        <li>Causes acute hepatitis only.</li>
        <li>Anti-HAV IgM = acute infection.</li>
        <li>Vaccine available.</li>
    </ul>

    <h3>HBV — Hepatitis B</h3>
    <ul>
        <li>Family: Hepadnaviridae.</li>
        <li>Partially double-stranded circular DNA.</li>
        <li>Enveloped; possesses reverse transcriptase activity.</li>
        <li>Transmission: Blood, sexual and perinatal.</li>
        <li>Can cause chronic hepatitis, cirrhosis and hepatocellular carcinoma.</li>
        <li>HBsAg = current infection.</li>
        <li>Anti-HBs = immunity.</li>
        <li>IgM anti-HBc = acute infection and important in the window period.</li>
        <li>Vaccine available.</li>
    </ul>

    <h3>HCV — Hepatitis C</h3>
    <ul>
        <li>Family: Flaviviridae.</li>
        <li>Positive-sense ssRNA, enveloped.</li>
        <li>Mainly blood-borne transmission.</li>
        <li>High risk of chronic infection.</li>
        <li>Anti-HCV = previous exposure or current infection.</li>
        <li>HCV RNA = active viraemia.</li>
        <li>DAAs can cure most treated patients.</li>
        <li>No licensed vaccine.</li>
    </ul>

    <h3>HDV — Hepatitis D</h3>
    <ul>
        <li>Family: Kolmioviridae.</li>
        <li>Circular negative-sense ssRNA.</li>
        <li>Requires HBsAg to form infectious particles.</li>
        <li>Co-infection = simultaneous HBV and HDV infection.</li>
        <li>Superinfection = HDV infection in a person with chronic HBV.</li>
        <li>Superinfection has a higher risk of chronic progressive disease.</li>
        <li>HBV vaccination prevents HDV in susceptible individuals.</li>
    </ul>

    <h3>HEV — Hepatitis E</h3>
    <ul>
        <li>Family: Hepeviridae.</li>
        <li>Positive-sense ssRNA.</li>
        <li>Faecal-oral and food-borne transmission.</li>
        <li>Important cause of severe hepatitis in pregnancy in some endemic settings.</li>
        <li>Chronic infection may occur in immunocompromised patients.</li>
        <li>Anti-HEV IgM supports recent infection.</li>
        <li>HEV RNA PCR detects viral genetic material.</li>
    </ul>

    <h3>High-Yield Comparisons</h3>
    <ul>
        <li>HAV and HEV: Mainly faecal-oral transmission.</li>
        <li>HBV, HCV and HDV: Mainly blood-borne transmission.</li>
        <li>HAV: No chronic infection.</li>
        <li>HBV, HCV and HDV: Can cause chronic infection.</li>
        <li>HDV: Cannot establish infection without HBV surface antigen.</li>
        <li>HCV: No licensed vaccine.</li>
        <li>HBV: Vaccine prevents HBV and indirectly prevents HDV.</li>
        <li>HEV: Particularly important in pregnancy and selected immunocompromised patients.</li>
    </ul>
    `
},

{
    id: "influenza-viruses",
    title: "26. Influenza Viruses",

    detail: `
        <h2>1. Introduction and Definition</h2>
        <p>Influenza viruses are enveloped, single-stranded, negative-sense RNA viruses belonging to the family <strong>Orthomyxoviridae</strong>. They cause acute respiratory infections known as influenza or seasonal flu.</p>

        <p>Influenza is an important public health problem because it can cause seasonal epidemics, occasional pandemics and severe disease, particularly in vulnerable populations.</p>

        <h2>2. Classification of Influenza Viruses</h2>
        <p>Influenza viruses are classified into four main types:</p>
        <ul>
            <li><strong>Influenza A:</strong> Infects humans and several animal species. It causes seasonal epidemics and is responsible for influenza pandemics.</li>
            <li><strong>Influenza B:</strong> Primarily infects humans and causes seasonal epidemics. It is not known to cause pandemics.</li>
            <li><strong>Influenza C:</strong> Usually causes mild respiratory illness and less commonly causes epidemics.</li>
            <li><strong>Influenza D:</strong> Mainly infects cattle. Its role in human disease has not been established.</li>
        </ul>

        <h2>3. Structure and Morphology</h2>
        <p>Influenza viruses are enveloped viruses with a segmented, negative-sense, single-stranded RNA genome.</p>
        <ul>
            <li><strong>Envelope:</strong> A lipid membrane derived from the host cell.</li>
            <li><strong>Hemagglutinin (HA):</strong> Surface glycoprotein responsible for attachment to sialic acid receptors on host respiratory epithelial cells and facilitates viral entry.</li>
            <li><strong>Neuraminidase (NA):</strong> Surface glycoprotein that facilitates the release of newly formed viral particles from infected cells.</li>
            <li><strong>M2 protein:</strong> An ion channel in influenza A that helps with viral uncoating.</li>
            <li><strong>Matrix protein (M1):</strong> Provides structural support beneath the viral envelope.</li>
            <li><strong>RNA genome:</strong> Influenza A and B have eight genome segments, while influenza C and D have seven.</li>
        </ul>

        <h2>4. Influenza A Subtypes</h2>
        <p>Influenza A viruses are classified into subtypes according to their hemagglutinin (H) and neuraminidase (N) surface proteins.</p>
        <p>Examples include:</p>
        <ul>
            <li>H1N1</li>
            <li>H3N2</li>
            <li>H5N1</li>
            <li>H7N9</li>
        </ul>
        <p>H1N1 and H3N2 are important causes of seasonal human influenza. Some avian influenza subtypes, including H5N1, can occasionally infect humans.</p>

        <h2>5. Antigenic Variation</h2>
        <p>Influenza viruses undergo antigenic changes that help them escape recognition by the host immune system. The two major mechanisms are antigenic drift and antigenic shift.</p>

        <h3>A. Antigenic Drift</h3>
        <ul>
            <li>Occurs through gradual accumulation of mutations in viral genes encoding surface proteins, especially HA and NA.</li>
            <li>Occurs in influenza A and B.</li>
            <li>Produces new viral variants that may partially escape existing immunity.</li>
            <li>Responsible for seasonal influenza epidemics.</li>
            <li>Explains why influenza vaccines need regular updating.</li>
        </ul>

        <h3>B. Antigenic Shift</h3>
        <ul>
            <li>Refers to an abrupt, major change in influenza A surface antigens.</li>
            <li>May occur when two different influenza A viruses infect the same cell and exchange genome segments through reassortment.</li>
            <li>Can produce a novel influenza A virus with pandemic potential if it spreads efficiently among humans.</li>
            <li>Has historically been associated with influenza pandemics.</li>
            <li>Does not occur in the same established pandemic-producing manner in influenza B.</li>
        </ul>

        <h2>6. Transmission and Epidemiology</h2>
        <p>Influenza spreads mainly through respiratory particles released when infected individuals cough, sneeze, talk or breathe. Transmission can also occur through contaminated hands or surfaces followed by touching the eyes, nose or mouth.</p>
        <ul>
            <li>Influenza occurs worldwide.</li>
            <li>In temperate regions, seasonal epidemics commonly occur during colder months.</li>
            <li>In tropical regions, influenza may circulate throughout the year, sometimes with seasonal peaks.</li>
            <li>Influenza A has animal reservoirs, particularly wild aquatic birds, which contribute to viral diversity.</li>
        </ul>

        <h2>7. Pathogenesis</h2>
        <ol>
            <li>Inhaled infectious particles reach the respiratory tract.</li>
            <li>Hemagglutinin binds to sialic acid receptors on respiratory epithelial cells.</li>
            <li>The virus enters cells by receptor-mediated endocytosis.</li>
            <li>Acidification of the endosome facilitates viral uncoating and release of viral RNA.</li>
            <li>Viral replication and protein synthesis occur, with influenza genome replication and transcription taking place in the nucleus.</li>
            <li>New viral particles assemble and bud from the host cell membrane.</li>
            <li>Neuraminidase facilitates release of newly formed virions.</li>
            <li>Damage to respiratory epithelium and the host inflammatory response produce clinical symptoms.</li>
        </ol>

        <h2>8. Clinical Features</h2>
        <p>The incubation period is usually about 1–4 days, with an average of approximately 2 days.</p>
        <p>Symptoms commonly begin suddenly and include:</p>
        <ul>
            <li>Fever and chills.</li>
            <li>Headache.</li>
            <li>Muscle aches (myalgia).</li>
            <li>Generalized weakness and fatigue.</li>
            <li>Dry cough.</li>
            <li>Sore throat.</li>
            <li>Runny or blocked nose.</li>
        </ul>
        <p>Children may also experience vomiting and diarrhoea. Some infected individuals, particularly older adults and immunocompromised people, may not develop a typical fever.</p>

        <h2>9. Complications</h2>
        <ul>
            <li><strong>Primary viral pneumonia:</strong> Direct infection of the lower respiratory tract by influenza virus.</li>
            <li><strong>Secondary bacterial pneumonia:</strong> Commonly caused by Streptococcus pneumoniae, Staphylococcus aureus or Haemophilus influenzae.</li>
            <li>Acute respiratory distress syndrome (ARDS).</li>
            <li>Exacerbation of asthma and chronic obstructive pulmonary disease.</li>
            <li>Myocarditis and, rarely, pericarditis.</li>
            <li>Encephalopathy and other neurological complications.</li>
            <li>Myositis and, rarely, rhabdomyolysis.</li>
            <li>Worsening of underlying chronic illnesses.</li>
        </ul>

        <h2>10. High-Risk Groups</h2>
        <ul>
            <li>Children younger than 5 years, particularly those younger than 2 years.</li>
            <li>Adults aged 65 years and above.</li>
            <li>Pregnant women and women during the early postpartum period.</li>
            <li>People with chronic respiratory, cardiac, renal, hepatic or metabolic diseases.</li>
            <li>Immunocompromised individuals.</li>
            <li>People with severe obesity.</li>
        </ul>

        <h2>11. Laboratory Diagnosis</h2>
        <p>Diagnosis may be based on clinical features and confirmed using laboratory tests, particularly in severe illness, hospitalized patients and situations where results influence treatment or infection control.</p>

        <h3>A. Specimen Collection</h3>
        <ul>
            <li>Nasopharyngeal swab or aspirate.</li>
            <li>Nasal swab.</li>
            <li>Combined nasal and throat swabs, depending on the testing method.</li>
            <li>Lower respiratory tract specimens may be considered in severe lower respiratory disease, especially when upper respiratory testing is negative.</li>
        </ul>

        <h3>B. Diagnostic Methods</h3>
        <ul>
            <li><strong>Reverse transcription polymerase chain reaction (RT-PCR):</strong> A highly sensitive and specific molecular method used to detect influenza viral RNA. It is a preferred method for laboratory confirmation.</li>
            <li><strong>Rapid molecular assays:</strong> Detect influenza viral genetic material and can provide results quickly.</li>
            <li><strong>Rapid influenza diagnostic tests (RIDTs):</strong> Detect viral antigens but are generally less sensitive than molecular tests.</li>
            <li><strong>Viral culture:</strong> Can isolate the virus and is useful for surveillance and further characterization, but is slower.</li>
            <li><strong>Serology:</strong> Detection of antibodies in paired serum samples may be useful in epidemiological studies but is not generally used for routine acute diagnosis.</li>
        </ul>

        <h2>12. Treatment</h2>
        <p>Treatment depends on disease severity, risk factors and the time since symptom onset.</p>

        <h3>A. Supportive Treatment</h3>
        <ul>
            <li>Adequate rest.</li>
            <li>Oral fluids to prevent dehydration.</li>
            <li>Paracetamol for fever and discomfort when appropriate.</li>
            <li>Oxygen and supportive hospital care in patients with respiratory compromise.</li>
        </ul>

        <h3>B. Antiviral Drugs</h3>
        <ul>
            <li><strong>Oseltamivir:</strong> An oral neuraminidase inhibitor active against influenza A and B.</li>
            <li><strong>Zanamivir:</strong> An inhaled neuraminidase inhibitor active against influenza A and B.</li>
            <li><strong>Peramivir:</strong> An intravenous neuraminidase inhibitor.</li>
            <li><strong>Baloxavir marboxil:</strong> Inhibits the viral cap-dependent endonuclease and interferes with viral mRNA synthesis.</li>
        </ul>
        <p>Antiviral treatment is most effective when started early, ideally within 48 hours of symptom onset. However, treatment is also recommended as soon as possible for hospitalized patients, those with severe or progressive disease, and high-risk patients even when more than 48 hours have elapsed.</p>
        <p>Antibiotics are not effective against influenza viruses and should only be used when bacterial infection is suspected or confirmed.</p>

        <h2>13. Prevention and Control</h2>
        <ul>
            <li>Annual influenza vaccination according to national and international recommendations.</li>
            <li>Frequent handwashing with soap and water or use of alcohol-based hand rub.</li>
            <li>Covering the mouth and nose when coughing or sneezing.</li>
            <li>Improving ventilation in indoor environments.</li>
            <li>Avoiding close contact with others when ill.</li>
            <li>Wearing a well-fitting mask when appropriate, particularly in healthcare settings.</li>
            <li>Isolation and infection prevention measures in healthcare facilities.</li>
        </ul>

        <h2>14. Influenza Vaccines</h2>
        <p>Influenza vaccines are updated regularly to provide protection against influenza strains expected to circulate.</p>
        <p>Major vaccine types include:</p>
        <ul>
            <li><strong>Inactivated influenza vaccines:</strong> Contain killed viral material and are commonly administered by injection.</li>
            <li><strong>Live attenuated influenza vaccines:</strong> Contain weakened viruses and are administered intranasally in eligible individuals.</li>
            <li><strong>Recombinant influenza vaccines:</strong> Produced using recombinant technology to generate influenza antigens.</li>
        </ul>
        <p>Vaccination is particularly important for high-risk groups and healthcare workers. Vaccine composition and eligibility recommendations vary by country and season.</p>

        <h2>15. Public Health Importance</h2>
        <ul>
            <li>Influenza causes substantial illness and mortality worldwide.</li>
            <li>Antigenic drift contributes to recurrent seasonal epidemics.</li>
            <li>Antigenic shift can lead to the emergence of pandemic influenza A strains.</li>
            <li>Animal influenza viruses require surveillance because some have zoonotic potential.</li>
            <li>Vaccination and surveillance are essential for reducing disease burden and detecting emerging strains.</li>
        </ul>

        <h2>16. Important Examination Points</h2>
        <ul>
            <li>Family: Orthomyxoviridae.</li>
            <li>Genome: Segmented, negative-sense, single-stranded RNA.</li>
            <li>Influenza A and B have eight genome segments.</li>
            <li>Influenza C and D have seven genome segments.</li>
            <li>Hemagglutinin mediates attachment and entry.</li>
            <li>Neuraminidase facilitates release of new viral particles.</li>
            <li>Antigenic drift occurs in influenza A and B.</li>
            <li>Antigenic shift is a major reassortment event associated with influenza A pandemics.</li>
            <li>RT-PCR is a preferred method for laboratory confirmation.</li>
            <li>Oseltamivir is a neuraminidase inhibitor.</li>
            <li>Annual vaccination is a major preventive measure.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Influenza Viruses</h2>

        <h3>1. Basic Characteristics</h3>
        <ul>
            <li>Family: Orthomyxoviridae.</li>
            <li>Enveloped, segmented, negative-sense ssRNA virus.</li>
            <li>Influenza A and B: 8 genome segments.</li>
            <li>Influenza C and D: 7 genome segments.</li>
        </ul>

        <h3>2. Important Viral Proteins</h3>
        <ul>
            <li><strong>HA:</strong> Attachment to host cell receptors and entry.</li>
            <li><strong>NA:</strong> Release of newly formed virions.</li>
            <li><strong>M2:</strong> Ion channel involved in uncoating in influenza A.</li>
            <li><strong>M1:</strong> Structural matrix protein.</li>
        </ul>

        <h3>3. Antigenic Variation</h3>
        <ul>
            <li><strong>Drift:</strong> Gradual mutations; occurs in A and B; causes seasonal epidemics.</li>
            <li><strong>Shift:</strong> Major antigenic change through reassortment; occurs in A; may cause pandemics.</li>
        </ul>

        <h3>4. Clinical Features</h3>
        <ul>
            <li>Sudden fever, chills and headache.</li>
            <li>Myalgia and fatigue.</li>
            <li>Dry cough and sore throat.</li>
            <li>Runny nose.</li>
            <li>Incubation period: approximately 1–4 days.</li>
        </ul>

        <h3>5. Complications</h3>
        <ul>
            <li>Primary viral pneumonia.</li>
            <li>Secondary bacterial pneumonia.</li>
            <li>ARDS.</li>
            <li>Myocarditis.</li>
            <li>Neurological complications.</li>
        </ul>

        <h3>6. Diagnosis</h3>
        <ul>
            <li>Specimen: Nasopharyngeal or nasal swab.</li>
            <li>Preferred confirmation method: RT-PCR or another validated molecular assay.</li>
            <li>Rapid antigen tests are less sensitive than molecular tests.</li>
        </ul>

        <h3>7. Treatment</h3>
        <ul>
            <li>Oseltamivir, zanamivir and peramivir: neuraminidase inhibitors.</li>
            <li>Baloxavir: cap-dependent endonuclease inhibitor.</li>
            <li>Supportive care and treatment of complications.</li>
        </ul>

        <h3>8. Prevention</h3>
        <ul>
            <li>Annual influenza vaccination.</li>
            <li>Hand hygiene and respiratory etiquette.</li>
            <li>Good ventilation and appropriate infection control.</li>
        </ul>

        <h3>Key Examination Facts</h3>
        <ul>
            <li>Influenza A is the type associated with pandemics.</li>
            <li>Antigenic drift causes seasonal epidemics.</li>
            <li>Antigenic shift may cause pandemics.</li>
            <li>Hemagglutinin helps the virus enter cells.</li>
            <li>Neuraminidase helps release new virions.</li>
            <li>Oseltamivir inhibits neuraminidase.</li>
        </ul>
    `
},

{
    id: "coronaviruses",
    title: "27. Coronaviruses",

    detail: `
        <h2>1. Introduction and Definition</h2>
        <p>Coronaviruses are enveloped viruses belonging to the family <strong>Coronaviridae</strong>, order <strong>Nidovirales</strong>. They possess a large, positive-sense, single-stranded RNA genome and primarily infect the respiratory and gastrointestinal tracts of humans and animals.</p>

        <p>The name coronavirus is derived from the crown-like appearance of their surface spike proteins when viewed under an electron microscope.</p>

        <p>Human coronaviruses cause illnesses ranging from mild common colds to severe respiratory diseases, including Severe Acute Respiratory Syndrome (SARS), Middle East Respiratory Syndrome (MERS) and Coronavirus Disease 2019 (COVID-19).</p>

        <h2>2. Classification of Coronaviruses</h2>
        <p>Coronaviruses belong to the family Coronaviridae, which contains several genera. Important human-infecting coronaviruses are found mainly in the genera Alphacoronavirus and Betacoronavirus.</p>

        <h3>A. Common Human Coronaviruses</h3>
        <ul>
            <li><strong>HCoV-229E:</strong> An alphacoronavirus that commonly causes mild upper respiratory tract infections.</li>
            <li><strong>HCoV-NL63:</strong> An alphacoronavirus associated with common colds, bronchiolitis and croup, particularly in children.</li>
            <li><strong>HCoV-OC43:</strong> A betacoronavirus commonly associated with mild respiratory infections.</li>
            <li><strong>HCoV-HKU1:</strong> A betacoronavirus that causes respiratory infections, occasionally severe in vulnerable individuals.</li>
        </ul>

        <h3>B. Important Epidemic and Pandemic Coronaviruses</h3>
        <ul>
            <li><strong>SARS-CoV:</strong> Causes Severe Acute Respiratory Syndrome (SARS), first recognized in 2002.</li>
            <li><strong>MERS-CoV:</strong> Causes Middle East Respiratory Syndrome (MERS), first identified in 2012.</li>
            <li><strong>SARS-CoV-2:</strong> Causes Coronavirus Disease 2019 (COVID-19), first identified in 2019.</li>
        </ul>

        <h2>3. Structure and Morphology</h2>
        <p>Coronaviruses are generally spherical or pleomorphic, enveloped viruses with a large positive-sense single-stranded RNA genome.</p>

        <p>Important structural components include:</p>
        <ul>
            <li><strong>Envelope:</strong> A lipid membrane derived from the host cell.</li>
            <li><strong>Spike (S) glycoprotein:</strong> Produces the characteristic crown-like appearance and mediates attachment and fusion with host cells.</li>
            <li><strong>Membrane (M) protein:</strong> The major structural protein responsible for viral assembly and shape.</li>
            <li><strong>Envelope (E) protein:</strong> A small membrane protein involved in viral assembly and release.</li>
            <li><strong>Nucleocapsid (N) protein:</strong> Binds and packages the viral RNA genome.</li>
            <li><strong>RNA genome:</strong> A non-segmented, positive-sense, single-stranded RNA genome, approximately 26–32 kilobases in length.</li>
        </ul>

        <h2>4. Important Viral Receptors</h2>
        <p>Different coronaviruses use different receptors to enter host cells.</p>
        <ul>
            <li><strong>SARS-CoV:</strong> Uses angiotensin-converting enzyme 2 (ACE2).</li>
            <li><strong>SARS-CoV-2:</strong> Uses ACE2 for attachment and entry.</li>
            <li><strong>MERS-CoV:</strong> Uses dipeptidyl peptidase 4 (DPP4), also known as CD26.</li>
            <li><strong>HCoV-229E:</strong> Uses aminopeptidase N (ANPEP/CD13).</li>
            <li><strong>HCoV-NL63:</strong> Uses ACE2.</li>
            <li><strong>HCoV-OC43 and HCoV-HKU1:</strong> Interact with sialic acid-containing host cell structures.</li>
        </ul>

        <h2>5. Transmission and Epidemiology</h2>
        <p>Transmission varies between coronavirus species, but respiratory transmission is particularly important for human coronaviruses.</p>
        <ul>
            <li>Respiratory particles released during breathing, speaking, coughing and sneezing.</li>
            <li>Close contact with infected individuals.</li>
            <li>Contaminated hands and surfaces may contribute to transmission, although their importance varies by virus.</li>
            <li>Zoonotic transmission occurs when animal coronaviruses cross into human populations.</li>
        </ul>

        <h3>Animal Reservoirs and Intermediate Hosts</h3>
        <ul>
            <li><strong>Bats:</strong> Important natural reservoirs for several coronavirus lineages.</li>
            <li><strong>Dromedary camels:</strong> An important source of MERS-CoV transmission to humans.</li>
            <li><strong>Other animals:</strong> Various animal species can harbour coronaviruses and may contribute to cross-species transmission.</li>
        </ul>

        <h2>6. Viral Replication Cycle</h2>
        <p>Coronaviruses replicate mainly in the cytoplasm of infected host cells.</p>
        <ol>
            <li><strong>Attachment:</strong> The viral spike protein binds to a specific receptor on the host cell.</li>
            <li><strong>Entry:</strong> The virus enters through membrane fusion or endocytosis, depending on the virus and host cell.</li>
            <li><strong>Uncoating:</strong> Viral RNA is released into the cytoplasm.</li>
            <li><strong>Translation:</strong> Host ribosomes translate viral RNA to produce large viral polyproteins.</li>
            <li><strong>Protein processing:</strong> Viral proteases cleave the polyproteins into functional non-structural proteins.</li>
            <li><strong>RNA replication:</strong> The viral replication-transcription complex produces new genomic RNA and subgenomic messenger RNAs.</li>
            <li><strong>Protein synthesis:</strong> Structural proteins are produced by host cell ribosomes.</li>
            <li><strong>Assembly:</strong> Viral RNA and structural proteins assemble mainly in the endoplasmic reticulum-Golgi intermediate compartment (ERGIC).</li>
            <li><strong>Release:</strong> Newly formed virions are transported in vesicles and released from the cell.</li>
        </ol>

        <h2>7. Pathogenesis</h2>
        <p>Coronavirus pathogenesis depends on viral characteristics, host immunity, age, underlying diseases and the extent of respiratory tract involvement.</p>
        <ul>
            <li>Viral spike proteins facilitate attachment to susceptible respiratory epithelial cells.</li>
            <li>Viral replication causes cellular injury and activates host immune responses.</li>
            <li>Inflammatory mediators contribute to fever, cough and other systemic symptoms.</li>
            <li>In severe disease, inflammation and lung injury may cause impaired gas exchange.</li>
            <li>Some patients develop widespread inflammatory responses, vascular injury and abnormalities in blood clotting.</li>
            <li>Severe disease may progress to acute respiratory distress syndrome (ARDS) and multiorgan dysfunction.</li>
        </ul>

        <h2>8. Clinical Manifestations</h2>

        <h3>A. Common Human Coronaviruses</h3>
        <p>Most infections caused by HCoV-229E, HCoV-NL63, HCoV-OC43 and HCoV-HKU1 are mild.</p>
        <ul>
            <li>Runny nose.</li>
            <li>Nasal congestion.</li>
            <li>Sore throat.</li>
            <li>Cough.</li>
            <li>Fever.</li>
            <li>Occasional bronchiolitis or pneumonia, especially in vulnerable individuals.</li>
        </ul>

        <h3>B. SARS (SARS-CoV)</h3>
        <p>Severe Acute Respiratory Syndrome is a respiratory disease caused by SARS-CoV.</p>
        <ul>
            <li>Fever.</li>
            <li>Headache and malaise.</li>
            <li>Muscle aches.</li>
            <li>Dry cough.</li>
            <li>Progressive difficulty in breathing.</li>
            <li>Severe pneumonia and respiratory failure in some patients.</li>
        </ul>

        <h3>C. MERS (MERS-CoV)</h3>
        <p>Middle East Respiratory Syndrome is caused by MERS-CoV.</p>
        <ul>
            <li>Fever and cough.</li>
            <li>Shortness of breath.</li>
            <li>Pneumonia.</li>
            <li>Gastrointestinal symptoms, including diarrhoea and vomiting.</li>
            <li>Severe respiratory failure in some patients.</li>
            <li>Renal complications may occur in severe disease.</li>
        </ul>

        <h3>D. COVID-19 (SARS-CoV-2)</h3>
        <p>COVID-19 is the disease caused by SARS-CoV-2. Clinical manifestations range from asymptomatic infection to severe and critical illness.</p>
        <ul>
            <li>Fever or chills.</li>
            <li>Cough.</li>
            <li>Sore throat.</li>
            <li>Fatigue and muscle aches.</li>
            <li>Headache.</li>
            <li>Loss or alteration of smell and taste.</li>
            <li>Shortness of breath.</li>
            <li>Gastrointestinal symptoms such as diarrhoea, nausea and vomiting.</li>
        </ul>
        <p>Some patients experience persistent symptoms after the acute infection, commonly referred to as post-COVID-19 condition or long COVID.</p>

        <h2>9. Complications</h2>
        <ul>
            <li>Viral pneumonia.</li>
            <li>Acute respiratory distress syndrome (ARDS).</li>
            <li>Respiratory failure.</li>
            <li>Acute kidney injury.</li>
            <li>Myocardial injury and other cardiovascular complications.</li>
            <li>Thromboembolic complications.</li>
            <li>Secondary bacterial infections.</li>
            <li>Multiorgan dysfunction in severe cases.</li>
            <li>Post-COVID-19 condition following SARS-CoV-2 infection.</li>
        </ul>

        <h2>10. Risk Factors for Severe Disease</h2>
        <ul>
            <li>Advanced age.</li>
            <li>Chronic respiratory diseases.</li>
            <li>Cardiovascular disease.</li>
            <li>Diabetes mellitus.</li>
            <li>Chronic kidney disease.</li>
            <li>Obesity.</li>
            <li>Immunosuppression.</li>
            <li>Pregnancy and certain other high-risk medical conditions.</li>
        </ul>

        <h2>11. Laboratory Diagnosis</h2>
        <p>Laboratory diagnosis depends on the suspected coronavirus, clinical presentation, disease stage and availability of testing facilities.</p>

        <h3>A. Specimen Collection</h3>
        <ul>
            <li>Nasopharyngeal swab.</li>
            <li>Oropharyngeal swab.</li>
            <li>Nasal swab, depending on the validated test.</li>
            <li>Sputum or lower respiratory tract specimens in selected patients with lower respiratory disease.</li>
            <li>Blood samples for selected serological investigations.</li>
        </ul>

        <h3>B. Diagnostic Methods</h3>
        <ul>
            <li><strong>RT-PCR:</strong> Detects viral RNA and is a major method for confirming acute SARS-CoV-2 infection and other coronavirus infections where validated assays are available.</li>
            <li><strong>Rapid antigen tests:</strong> Detect viral proteins and can provide quick results, but may be less sensitive than molecular tests.</li>
            <li><strong>Serology:</strong> Detects antibodies produced following infection or vaccination. It is not generally used to diagnose acute SARS-CoV-2 infection.</li>
            <li><strong>Viral sequencing:</strong> Identifies genetic characteristics and variants, supporting surveillance and epidemiological investigations.</li>
            <li><strong>Chest imaging:</strong> Chest X-ray or CT may help assess pneumonia and complications but cannot independently confirm a coronavirus infection.</li>
        </ul>

        <h2>12. Treatment and Management</h2>
        <p>Treatment depends on the particular coronavirus, severity of disease, patient risk factors and available evidence-based guidelines.</p>

        <h3>A. Supportive Management</h3>
        <ul>
            <li>Adequate rest and hydration.</li>
            <li>Paracetamol for fever and pain when appropriate.</li>
            <li>Oxygen therapy for patients with hypoxaemia.</li>
            <li>Respiratory support and intensive care when indicated.</li>
            <li>Management of associated complications and underlying diseases.</li>
        </ul>

        <h3>B. Specific Treatment for COVID-19</h3>
        <ul>
            <li><strong>Nirmatrelvir/ritonavir:</strong> An oral antiviral combination that inhibits the SARS-CoV-2 main protease. It is used early in eligible high-risk patients and has important drug interactions.</li>
            <li><strong>Remdesivir:</strong> An antiviral drug that inhibits the viral RNA-dependent RNA polymerase. It is used in selected patients according to treatment guidelines.</li>
            <li><strong>Dexamethasone:</strong> A corticosteroid used in patients with severe or critical COVID-19 who require supplemental oxygen. It is not routinely recommended for patients who do not require oxygen.</li>
            <li><strong>Other immunomodulatory drugs:</strong> Selected patients with severe disease may benefit from additional immunomodulatory treatment under appropriate clinical guidance.</li>
        </ul>

        <p>Antibiotics do not treat coronavirus infections and should only be used when bacterial coinfection or secondary bacterial infection is suspected or confirmed.</p>

        <h3>C. SARS and MERS</h3>
        <p>Management of SARS and MERS is primarily supportive, including respiratory support and management of complications. There is no universally established specific antiviral treatment for these infections.</p>

        <h2>13. Prevention and Control</h2>
        <ul>
            <li>Frequent handwashing with soap and water or use of alcohol-based hand rub.</li>
            <li>Good ventilation in indoor environments.</li>
            <li>Respiratory hygiene and cough etiquette.</li>
            <li>Avoiding close contact with infected individuals.</li>
            <li>Appropriate use of masks in healthcare settings and other situations where recommended.</li>
            <li>Isolation and infection prevention measures for suspected or confirmed cases.</li>
            <li>Appropriate personal protective equipment for healthcare workers.</li>
            <li>Vaccination against COVID-19 according to current national recommendations.</li>
        </ul>

        <h2>14. COVID-19 Vaccines</h2>
        <p>Vaccines against COVID-19 are designed to stimulate immune responses against SARS-CoV-2, particularly the spike protein.</p>

        <h3>Major Vaccine Platforms</h3>
        <ul>
            <li><strong>mRNA vaccines:</strong> Deliver messenger RNA encoding the viral spike protein, allowing host cells to produce the antigen and stimulate an immune response.</li>
            <li><strong>Viral vector vaccines:</strong> Use a modified, non-replicating viral vector to deliver genetic instructions for the spike protein.</li>
            <li><strong>Protein subunit vaccines:</strong> Contain purified viral proteins or protein components that stimulate immunity.</li>
            <li><strong>Inactivated vaccines:</strong> Contain chemically or physically inactivated whole SARS-CoV-2 virus.</li>
        </ul>
        <p>Vaccination reduces the risk of severe disease and hospitalization. Protection against infection may decrease over time and can be affected by emerging variants, so vaccine recommendations are periodically updated.</p>

        <h2>15. Differences Between SARS, MERS and COVID-19</h2>
        <table>
            <tr>
                <th>Feature</th>
                <th>SARS</th>
                <th>MERS</th>
                <th>COVID-19</th>
            </tr>
            <tr>
                <td>Causative virus</td>
                <td>SARS-CoV</td>
                <td>MERS-CoV</td>
                <td>SARS-CoV-2</td>
            </tr>
            <tr>
                <td>First recognized</td>
                <td>2002</td>
                <td>2012</td>
                <td>2019</td>
            </tr>
            <tr>
                <td>Receptor</td>
                <td>ACE2</td>
                <td>DPP4</td>
                <td>ACE2</td>
            </tr>
            <tr>
                <td>Major animal association</td>
                <td>Wildlife trade; bats are related reservoirs</td>
                <td>Dromedary camels</td>
                <td>Animal origin; exact pathway of emergence remains under investigation</td>
            </tr>
            <tr>
                <td>Human transmission</td>
                <td>Respiratory and close contact</td>
                <td>Respiratory and close contact, including healthcare-associated spread</td>
                <td>Predominantly respiratory particles</td>
            </tr>
            <tr>
                <td>Global impact</td>
                <td>Contained outbreak</td>
                <td>Repeated zoonotic cases and outbreaks</td>
                <td>Global pandemic</td>
            </tr>
        </table>

        <h2>16. Public Health Importance</h2>
        <ul>
            <li>Coronaviruses are important causes of human respiratory disease.</li>
            <li>Zoonotic transmission can introduce new coronaviruses into human populations.</li>
            <li>SARS-CoV and MERS-CoV demonstrated the potential for severe emerging respiratory infections.</li>
            <li>SARS-CoV-2 caused a global pandemic with major health, social and economic consequences.</li>
            <li>Surveillance, laboratory diagnosis, infection prevention and vaccination are essential public health measures.</li>
        </ul>

        <h2>17. Important Examination Points</h2>
        <ul>
            <li>Family: Coronaviridae.</li>
            <li>Order: Nidovirales.</li>
            <li>Genome: Enveloped, positive-sense, single-stranded, non-segmented RNA.</li>
            <li>Spike protein produces the characteristic crown-like appearance.</li>
            <li>SARS-CoV and SARS-CoV-2 use ACE2 receptors.</li>
            <li>MERS-CoV uses DPP4 (CD26).</li>
            <li>Coronaviruses replicate mainly in the cytoplasm.</li>
            <li>RT-PCR is an important method for laboratory diagnosis.</li>
            <li>COVID-19 is caused by SARS-CoV-2.</li>
            <li>MERS is associated with dromedary camels.</li>
            <li>COVID-19 vaccines include mRNA, viral vector, protein subunit and inactivated platforms.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Coronaviruses</h2>

        <h3>1. General Characteristics</h3>
        <ul>
            <li>Family: Coronaviridae.</li>
            <li>Order: Nidovirales.</li>
            <li>Enveloped, positive-sense, single-stranded RNA viruses.</li>
            <li>Non-segmented genome.</li>
            <li>Large RNA genome of approximately 26–32 kb.</li>
            <li>Crown-like appearance due to spike glycoproteins.</li>
        </ul>

        <h3>2. Important Human Coronaviruses</h3>
        <ul>
            <li>HCoV-229E.</li>
            <li>HCoV-NL63.</li>
            <li>HCoV-OC43.</li>
            <li>HCoV-HKU1.</li>
            <li>SARS-CoV.</li>
            <li>MERS-CoV.</li>
            <li>SARS-CoV-2.</li>
        </ul>

        <h3>3. Important Receptors</h3>
        <ul>
            <li>SARS-CoV: ACE2.</li>
            <li>SARS-CoV-2: ACE2.</li>
            <li>MERS-CoV: DPP4 (CD26).</li>
            <li>HCoV-229E: Aminopeptidase N.</li>
            <li>HCoV-NL63: ACE2.</li>
        </ul>

        <h3>4. Important Structural Proteins</h3>
        <ul>
            <li><strong>S:</strong> Spike protein; attachment and entry.</li>
            <li><strong>M:</strong> Membrane protein; assembly and shape.</li>
            <li><strong>E:</strong> Envelope protein; assembly and release.</li>
            <li><strong>N:</strong> Nucleocapsid protein; binds viral RNA.</li>
        </ul>

        <h3>5. Replication</h3>
        <ul>
            <li>Attachment to host cell receptors.</li>
            <li>Entry and uncoating.</li>
            <li>Translation of viral polyproteins.</li>
            <li>RNA replication in the cytoplasm.</li>
            <li>Structural protein synthesis.</li>
            <li>Assembly in the ER-Golgi intermediate compartment.</li>
            <li>Release of new virions.</li>
        </ul>

        <h3>6. Important Diseases</h3>
        <ul>
            <li>SARS-CoV causes Severe Acute Respiratory Syndrome.</li>
            <li>MERS-CoV causes Middle East Respiratory Syndrome.</li>
            <li>SARS-CoV-2 causes COVID-19.</li>
        </ul>

        <h3>7. Clinical Features</h3>
        <ul>
            <li>Fever.</li>
            <li>Cough and sore throat.</li>
            <li>Fatigue and myalgia.</li>
            <li>Shortness of breath.</li>
            <li>Loss or alteration of smell and taste in some COVID-19 patients.</li>
            <li>Diarrhoea and other gastrointestinal symptoms may occur.</li>
        </ul>

        <h3>8. Complications</h3>
        <ul>
            <li>Viral pneumonia.</li>
            <li>ARDS.</li>
            <li>Respiratory failure.</li>
            <li>Acute kidney injury.</li>
            <li>Cardiovascular and thromboembolic complications.</li>
            <li>Multiorgan dysfunction.</li>
            <li>Post-COVID-19 condition.</li>
        </ul>

        <h3>9. Laboratory Diagnosis</h3>
        <ul>
            <li>Specimens: Nasopharyngeal, nasal or selected lower respiratory tract samples.</li>
            <li>RT-PCR: Important molecular diagnostic method.</li>
            <li>Rapid antigen tests: Detect viral proteins.</li>
            <li>Serology: Detects antibodies but is not generally used to diagnose acute infection.</li>
            <li>Sequencing: Helps identify viral variants.</li>
        </ul>

        <h3>10. Treatment</h3>
        <ul>
            <li>Supportive care and oxygen when required.</li>
            <li>Nirmatrelvir/ritonavir: SARS-CoV-2 main protease inhibitor.</li>
            <li>Remdesivir: RNA-dependent RNA polymerase inhibitor.</li>
            <li>Dexamethasone: Used in selected severe or critical COVID-19 patients requiring oxygen.</li>
        </ul>

        <h3>11. Prevention</h3>
        <ul>
            <li>Hand hygiene.</li>
            <li>Good ventilation.</li>
            <li>Respiratory hygiene.</li>
            <li>Appropriate masks and infection control.</li>
            <li>COVID-19 vaccination according to current recommendations.</li>
        </ul>

        <h3>12. Key Examination Facts</h3>
        <ul>
            <li>Coronaviruses are enveloped positive-sense RNA viruses.</li>
            <li>Spike protein gives the crown-like appearance.</li>
            <li>SARS-CoV and SARS-CoV-2 use ACE2.</li>
            <li>MERS-CoV uses DPP4.</li>
            <li>MERS is associated with dromedary camels.</li>
            <li>Coronaviruses replicate mainly in the cytoplasm.</li>
            <li>COVID-19 is caused by SARS-CoV-2.</li>
        </ul>
    `
},

{
    id: "paramyxoviruses",
    title: "28. Paramyxoviruses and Related Pneumoviruses",

    detail: `
        <h2>1. Introduction and Definition</h2>
        <p>Paramyxoviruses are enveloped viruses with non-segmented, negative-sense, single-stranded RNA genomes. They belong to the family <strong>Paramyxoviridae</strong> and cause important human respiratory and systemic infections.</p>

        <p>Important human pathogens include measles virus, mumps virus and human parainfluenza viruses. Respiratory syncytial virus (RSV), although historically grouped with paramyxoviruses, is currently classified in the separate family <strong>Pneumoviridae</strong>.</p>

        <h2>2. Classification</h2>

        <h3>A. Family Paramyxoviridae</h3>
        <ul>
            <li><strong>Measles virus:</strong> Causes measles, a highly contagious febrile rash illness.</li>
            <li><strong>Mumps virus:</strong> Causes mumps, commonly characterized by painful swelling of the parotid salivary glands.</li>
            <li><strong>Human parainfluenza viruses (HPIVs):</strong> Cause respiratory infections, including croup and bronchiolitis.</li>
        </ul>

        <h3>B. Family Pneumoviridae</h3>
        <ul>
            <li><strong>Respiratory syncytial virus (RSV):</strong> An important cause of bronchiolitis and pneumonia, particularly in infants.</li>
            <li><strong>Human metapneumovirus (hMPV):</strong> Causes upper and lower respiratory tract infections, especially in young children, older adults and immunocompromised individuals.</li>
        </ul>

        <h2>3. Structure and Morphology</h2>
        <p>Members of Paramyxoviridae and Pneumoviridae are enveloped viruses with helical nucleocapsids and non-segmented, negative-sense, single-stranded RNA genomes.</p>
        <ul>
            <li><strong>Envelope:</strong> A lipid membrane derived from the host cell.</li>
            <li><strong>Fusion (F) protein:</strong> Facilitates fusion of the viral envelope with host cell membranes. It can also cause fusion of infected cells with neighbouring cells, producing syncytia in certain infections.</li>
            <li><strong>Attachment proteins:</strong> Viral surface proteins responsible for attachment to host cell receptors. Their names and functions vary among viruses.</li>
            <li><strong>Nucleocapsid:</strong> Contains viral RNA associated with nucleoprotein.</li>
            <li><strong>Matrix protein:</strong> Supports viral assembly and budding.</li>
        </ul>

        <h3>Important Surface Proteins</h3>
        <ul>
            <li><strong>Measles virus:</strong> Haemagglutinin (H) and fusion (F) proteins.</li>
            <li><strong>Mumps virus:</strong> Haemagglutinin-neuraminidase (HN) and fusion (F) proteins.</li>
            <li><strong>Parainfluenza viruses:</strong> HN and F proteins.</li>
            <li><strong>RSV:</strong> Attachment (G) and fusion (F) proteins.</li>
        </ul>

        <h2>4. General Replication Cycle</h2>
        <p>These viruses replicate mainly in the cytoplasm of infected cells.</p>
        <ol>
            <li><strong>Attachment:</strong> Viral attachment proteins bind to receptors on susceptible host cells.</li>
            <li><strong>Fusion and entry:</strong> The viral envelope fuses with the host cell membrane, releasing the nucleocapsid into the cytoplasm.</li>
            <li><strong>Transcription:</strong> Viral RNA-dependent RNA polymerase produces messenger RNA from the negative-sense genome.</li>
            <li><strong>Protein synthesis:</strong> Host ribosomes translate viral messenger RNA into viral proteins.</li>
            <li><strong>Genome replication:</strong> A full-length positive-sense antigenome is produced and serves as a template for new negative-sense genomes.</li>
            <li><strong>Assembly:</strong> Newly synthesized viral genomes and proteins assemble near the host cell membrane.</li>
            <li><strong>Budding:</strong> New enveloped viral particles are released from the host cell.</li>
        </ol>

        <h2>5. Measles Virus</h2>

        <h3>A. Definition</h3>
        <p>Measles is a highly contagious acute viral disease caused by measles virus, a member of the family Paramyxoviridae.</p>

        <h3>B. Transmission</h3>
        <ul>
            <li>Spread mainly through airborne transmission and respiratory particles.</li>
            <li>Transmission occurs when susceptible individuals inhale infectious particles released by infected persons.</li>
            <li>Measles is among the most contagious human infectious diseases.</li>
        </ul>

        <h3>C. Pathogenesis</h3>
        <ol>
            <li>The virus enters through the respiratory tract.</li>
            <li>It initially infects immune cells in the respiratory tract and associated lymphoid tissues.</li>
            <li>The virus spreads through the lymphatic system and bloodstream, producing systemic infection.</li>
            <li>It subsequently infects epithelial tissues, including the respiratory tract.</li>
            <li>The immune response contributes to the characteristic skin rash.</li>
            <li>Measles can cause temporary suppression of immune function, increasing susceptibility to other infections.</li>
        </ol>

        <h3>D. Clinical Features</h3>
        <p>The incubation period is usually approximately 10–14 days until rash onset.</p>
        <p>The illness commonly progresses through the following stages:</p>

        <h4>1. Prodromal Stage</h4>
        <ul>
            <li>High fever.</li>
            <li>Cough.</li>
            <li>Coryza (runny nose).</li>
            <li>Conjunctivitis.</li>
            <li>Malaise and loss of appetite.</li>
        </ul>

        <h4>2. Koplik Spots</h4>
        <p>Small bluish-white spots on an erythematous background, typically found on the buccal mucosa. They are a characteristic early sign of measles.</p>

        <h4>3. Rash Stage</h4>
        <ul>
            <li>A maculopapular rash begins on the face, particularly near the hairline.</li>
            <li>It spreads downwards to the trunk and extremities.</li>
            <li>The rash may become confluent.</li>
            <li>Fever may remain high during the rash stage.</li>
        </ul>

        <h3>E. Complications</h3>
        <ul>
            <li>Otitis media.</li>
            <li>Diarrhoea and dehydration.</li>
            <li>Pneumonia, an important cause of measles-related mortality.</li>
            <li>Acute encephalitis.</li>
            <li>Subacute sclerosing panencephalitis (SSPE), a rare, delayed and progressive neurological complication.</li>
            <li>Severe disease in malnourished and immunocompromised individuals.</li>
        </ul>

        <h3>F. Laboratory Diagnosis</h3>
        <ul>
            <li><strong>Measles-specific IgM:</strong> Detection of IgM antibodies supports recent infection.</li>
            <li><strong>RT-PCR:</strong> Detects measles viral RNA in appropriate respiratory or urine specimens.</li>
            <li><strong>IgG serology:</strong> Can help assess immunity or demonstrate a rise in antibody levels in paired samples.</li>
        </ul>

        <h3>G. Treatment and Prevention</h3>
        <ul>
            <li>There is no routinely recommended specific antiviral treatment for uncomplicated measles.</li>
            <li>Supportive treatment includes fluids, nutrition and management of complications.</li>
            <li>Vitamin A supplementation is recommended for children with measles according to clinical and public health guidelines.</li>
            <li>Isolation and infection prevention measures reduce transmission.</li>
            <li>Prevention is achieved mainly through measles-containing vaccines, commonly administered as measles-mumps-rubella (MMR) vaccine or other nationally recommended combinations.</li>
        </ul>

        <h2>6. Mumps Virus</h2>

        <h3>A. Definition</h3>
        <p>Mumps is an acute viral infection caused by mumps virus, a member of the family Paramyxoviridae. It primarily affects the salivary glands, particularly the parotid glands.</p>

        <h3>B. Transmission</h3>
        <ul>
            <li>Respiratory droplets and particles.</li>
            <li>Direct contact with saliva from an infected individual.</li>
            <li>Sharing contaminated items that come into contact with saliva may contribute to transmission.</li>
        </ul>

        <h3>C. Pathogenesis</h3>
        <ol>
            <li>The virus enters through the respiratory tract.</li>
            <li>It replicates in the upper respiratory tract and associated lymphoid tissues.</li>
            <li>Viraemia allows dissemination to susceptible organs.</li>
            <li>Infection of salivary gland tissue produces parotitis.</li>
            <li>In some patients, the virus may involve the central nervous system, pancreas or reproductive organs.</li>
        </ol>

        <h3>D. Clinical Features</h3>
        <ul>
            <li>Fever.</li>
            <li>Headache.</li>
            <li>Muscle aches.</li>
            <li>Malaise.</li>
            <li>Painful swelling of one or both parotid glands.</li>
            <li>Pain when chewing or swallowing.</li>
        </ul>
        <p>The incubation period is commonly around 16–18 days, although it can vary.</p>

        <h3>E. Complications</h3>
        <ul>
            <li><strong>Orchitis:</strong> Inflammation of the testes, particularly in post-pubertal males.</li>
            <li><strong>Oophoritis:</strong> Inflammation of the ovaries.</li>
            <li><strong>Aseptic meningitis:</strong> Inflammation of the meninges without typical bacterial infection.</li>
            <li><strong>Encephalitis:</strong> Rare inflammation of brain tissue.</li>
            <li><strong>Pancreatitis:</strong> Inflammation of the pancreas.</li>
            <li><strong>Hearing loss:</strong> Rarely, permanent sensorineural hearing impairment.</li>
        </ul>

        <h3>F. Laboratory Diagnosis</h3>
        <ul>
            <li><strong>RT-PCR:</strong> Detects mumps viral RNA, commonly from a buccal swab collected after massaging the parotid gland.</li>
            <li><strong>Mumps-specific IgM:</strong> Supports diagnosis, although sensitivity varies with vaccination status and timing.</li>
            <li><strong>IgG:</strong> May indicate previous infection or vaccination but is not sufficient by itself to diagnose acute infection.</li>
        </ul>

        <h3>G. Treatment and Prevention</h3>
        <ul>
            <li>Supportive treatment with rest, fluids and analgesics.</li>
            <li>Warm or cold compresses may help relieve parotid discomfort.</li>
            <li>Isolation during the recommended infectious period.</li>
            <li>Prevention through mumps-containing vaccines, commonly the MMR vaccine.</li>
        </ul>

        <h2>7. Human Parainfluenza Viruses</h2>

        <h3>A. Definition</h3>
        <p>Human parainfluenza viruses (HPIVs) are members of the family Paramyxoviridae and are important causes of respiratory tract infections in children and adults.</p>

        <h3>B. Types</h3>
        <ul>
            <li><strong>HPIV-1:</strong> An important cause of croup.</li>
            <li><strong>HPIV-2:</strong> Also associated with croup and other respiratory infections.</li>
            <li><strong>HPIV-3:</strong> Commonly associated with bronchiolitis and pneumonia in infants and young children.</li>
            <li><strong>HPIV-4:</strong> Usually causes mild respiratory illness but can occasionally cause more severe disease.</li>
        </ul>

        <h3>C. Transmission and Pathogenesis</h3>
        <ul>
            <li>Spread through respiratory particles and direct contact with respiratory secretions.</li>
            <li>The virus infects respiratory epithelial cells.</li>
            <li>Inflammation and swelling of respiratory tissues produce symptoms.</li>
            <li>Inflammation of the larynx and subglottic region may produce croup.</li>
        </ul>

        <h3>D. Clinical Manifestations</h3>
        <ul>
            <li>Common cold symptoms.</li>
            <li>Fever and cough.</li>
            <li><strong>Croup (laryngotracheobronchitis):</strong> Characterized by a barking cough, hoarseness and inspiratory stridor.</li>
            <li>Bronchiolitis.</li>
            <li>Pneumonia.</li>
        </ul>

        <h3>E. Laboratory Diagnosis</h3>
        <ul>
            <li>RT-PCR or multiplex respiratory molecular panels.</li>
            <li>Viral antigen detection in selected laboratory settings.</li>
            <li>Viral culture is possible but is less commonly used for routine diagnosis.</li>
        </ul>

        <h3>F. Treatment and Prevention</h3>
        <ul>
            <li>Treatment is mainly supportive.</li>
            <li>Management of croup may include corticosteroids and nebulized epinephrine when clinically indicated.</li>
            <li>Oxygen and hospital care may be required in severe respiratory illness.</li>
            <li>There is currently no routinely available vaccine against human parainfluenza viruses.</li>
            <li>Hand hygiene and respiratory infection control help reduce transmission.</li>
        </ul>

        <h2>8. Respiratory Syncytial Virus (RSV)</h2>

        <h3>A. Classification</h3>
        <p>Respiratory syncytial virus belongs to the family Pneumoviridae, genus Orthopneumovirus. It is an enveloped, negative-sense, non-segmented, single-stranded RNA virus.</p>

        <h3>B. Structure and Important Proteins</h3>
        <ul>
            <li><strong>G protein:</strong> Helps the virus attach to respiratory epithelial cells.</li>
            <li><strong>F protein:</strong> Mediates fusion and can produce multinucleated syncytial cells.</li>
        </ul>

        <h3>C. Transmission</h3>
        <ul>
            <li>Respiratory particles and close contact.</li>
            <li>Direct contact with infected respiratory secretions.</li>
            <li>Contaminated hands and surfaces can contribute to transmission.</li>
        </ul>

        <h3>D. Pathogenesis</h3>
        <ol>
            <li>RSV enters through the nose or mouth.</li>
            <li>It infects respiratory epithelial cells.</li>
            <li>Viral replication causes epithelial injury and inflammation.</li>
            <li>Infection of small airways causes swelling, mucus production and obstruction.</li>
            <li>Airway obstruction produces wheezing, respiratory distress and impaired ventilation.</li>
        </ol>

        <h3>E. Clinical Features</h3>
        <ul>
            <li>Runny nose and nasal congestion.</li>
            <li>Cough and fever.</li>
            <li>Wheezing.</li>
            <li>Rapid breathing.</li>
            <li>Difficulty feeding in infants.</li>
            <li>Chest retractions and respiratory distress in severe cases.</li>
        </ul>

        <h3>F. Complications</h3>
        <ul>
            <li>Bronchiolitis.</li>
            <li>Pneumonia.</li>
            <li>Apnoea, particularly in young infants.</li>
            <li>Respiratory failure in severe cases.</li>
            <li>Exacerbation of asthma or chronic respiratory disease.</li>
        </ul>

        <h3>G. High-Risk Groups</h3>
        <ul>
            <li>Premature infants.</li>
            <li>Infants younger than 6 months.</li>
            <li>Children with congenital heart disease or chronic lung disease.</li>
            <li>Older adults.</li>
            <li>Immunocompromised individuals.</li>
        </ul>

        <h3>H. Laboratory Diagnosis</h3>
        <ul>
            <li>RT-PCR or other nucleic acid amplification tests.</li>
            <li>Rapid antigen detection tests, particularly in paediatric respiratory illness.</li>
            <li>Specimens commonly include nasopharyngeal swabs or aspirates.</li>
        </ul>

        <h3>I. Treatment and Prevention</h3>
        <ul>
            <li>Supportive care, including hydration and oxygen when required.</li>
            <li>Nasal suctioning may help infants with feeding or breathing difficulties.</li>
            <li>Severe cases may require hospital admission and respiratory support.</li>
            <li>Routine use of ribavirin is not recommended for most patients; it is reserved for selected circumstances under specialist guidance.</li>
            <li>Preventive monoclonal antibodies, including nirsevimab, are available for eligible infants in settings where recommended.</li>
            <li>Maternal RSV vaccination is another preventive strategy in countries where approved and recommended.</li>
            <li>Hand hygiene and respiratory infection control are important.</li>
        </ul>

        <h2>9. Human Metapneumovirus (hMPV)</h2>
        <p>Human metapneumovirus is another member of the family Pneumoviridae and causes respiratory infections.</p>
        <ul>
            <li>It can cause cough, fever, nasal congestion and wheezing.</li>
            <li>It may cause bronchiolitis and pneumonia.</li>
            <li>Young children, older adults and immunocompromised individuals are at increased risk of severe disease.</li>
            <li>Diagnosis is commonly performed using molecular respiratory panels.</li>
            <li>Treatment is mainly supportive; there is no routinely recommended specific antiviral treatment or widely available vaccine.</li>
        </ul>

        <h2>10. Important Differences Between the Viruses</h2>
        <table>
            <tr>
                <th>Virus</th>
                <th>Family</th>
                <th>Characteristic Disease</th>
            </tr>
            <tr>
                <td>Measles</td>
                <td>Paramyxoviridae</td>
                <td>Fever, cough, coryza, conjunctivitis, Koplik spots and rash</td>
            </tr>
            <tr>
                <td>Mumps</td>
                <td>Paramyxoviridae</td>
                <td>Parotitis, orchitis and aseptic meningitis</td>
            </tr>
            <tr>
                <td>HPIV-1 and HPIV-2</td>
                <td>Paramyxoviridae</td>
                <td>Croup</td>
            </tr>
            <tr>
                <td>HPIV-3</td>
                <td>Paramyxoviridae</td>
                <td>Bronchiolitis and pneumonia</td>
            </tr>
            <tr>
                <td>RSV</td>
                <td>Pneumoviridae</td>
                <td>Bronchiolitis and pneumonia in infants</td>
            </tr>
            <tr>
                <td>hMPV</td>
                <td>Pneumoviridae</td>
                <td>Upper and lower respiratory tract infections</td>
            </tr>
        </table>

        <h2>11. Prevention and Public Health Importance</h2>
        <ul>
            <li>Measles and mumps are preventable through vaccination.</li>
            <li>Measles vaccination is essential for preventing outbreaks and severe complications.</li>
            <li>RSV prevention includes immunization strategies for eligible infants and maternal vaccination where recommended.</li>
            <li>Hand hygiene, respiratory etiquette and appropriate infection control reduce transmission.</li>
            <li>Surveillance and laboratory confirmation support outbreak detection and control.</li>
        </ul>

        <h2>12. Important Examination Points</h2>
        <ul>
            <li>Paramyxoviridae are enveloped, negative-sense, non-segmented RNA viruses.</li>
            <li>Measles virus causes Koplik spots and a characteristic maculopapular rash.</li>
            <li>Mumps virus causes painful parotid gland swelling.</li>
            <li>Orchitis is an important complication of mumps in post-pubertal males.</li>
            <li>HPIV-1 and HPIV-2 are important causes of croup.</li>
            <li>HPIV-3 is associated with bronchiolitis and pneumonia.</li>
            <li>RSV belongs to Pneumoviridae, not Paramyxoviridae.</li>
            <li>RSV is an important cause of bronchiolitis in infants.</li>
            <li>The RSV F protein mediates membrane fusion and syncytium formation.</li>
            <li>RT-PCR is an important diagnostic method for these respiratory viruses.</li>
            <li>Measles and mumps are preventable through vaccination.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Paramyxoviruses and Related Pneumoviruses</h2>

        <h3>1. General Characteristics</h3>
        <ul>
            <li>Enveloped viruses.</li>
            <li>Negative-sense, single-stranded RNA.</li>
            <li>Non-segmented genome.</li>
            <li>Helical nucleocapsid.</li>
            <li>Replication mainly occurs in the cytoplasm.</li>
        </ul>

        <h3>2. Important Viruses and Diseases</h3>
        <ul>
            <li><strong>Measles virus:</strong> Measles.</li>
            <li><strong>Mumps virus:</strong> Mumps and parotitis.</li>
            <li><strong>HPIV-1 and HPIV-2:</strong> Croup.</li>
            <li><strong>HPIV-3:</strong> Bronchiolitis and pneumonia.</li>
            <li><strong>RSV:</strong> Bronchiolitis and pneumonia in infants.</li>
            <li><strong>hMPV:</strong> Upper and lower respiratory infections.</li>
        </ul>

        <h3>3. Measles</h3>
        <ul>
            <li>Prodrome: Fever, cough, coryza and conjunctivitis.</li>
            <li>Koplik spots: Bluish-white spots on buccal mucosa.</li>
            <li>Rash: Begins on the face and spreads downwards.</li>
            <li>Complications: Pneumonia, encephalitis and SSPE.</li>
            <li>Diagnosis: IgM and RT-PCR.</li>
            <li>Prevention: Measles-containing vaccine.</li>
        </ul>

        <h3>4. Mumps</h3>
        <ul>
            <li>Characteristic feature: Painful parotitis.</li>
            <li>Complications: Orchitis, oophoritis, meningitis and pancreatitis.</li>
            <li>Diagnosis: Buccal swab RT-PCR and supportive serology.</li>
            <li>Prevention: MMR vaccine.</li>
        </ul>

        <h3>5. Parainfluenza Viruses</h3>
        <ul>
            <li>HPIV-1 and HPIV-2: Important causes of croup.</li>
            <li>HPIV-3: Bronchiolitis and pneumonia.</li>
            <li>Clinical feature of croup: Barking cough and inspiratory stridor.</li>
            <li>Diagnosis: RT-PCR.</li>
            <li>Treatment: Mainly supportive.</li>
        </ul>

        <h3>6. Respiratory Syncytial Virus</h3>
        <ul>
            <li>Family: Pneumoviridae.</li>
            <li>Important proteins: G (attachment) and F (fusion).</li>
            <li>Important disease: Bronchiolitis in infants.</li>
            <li>Complications: Apnoea, pneumonia and respiratory failure.</li>
            <li>Diagnosis: RT-PCR or antigen detection.</li>
            <li>Prevention: Eligible infant immunization and maternal vaccination where recommended.</li>
        </ul>

        <h3>7. Human Metapneumovirus</h3>
        <ul>
            <li>Family: Pneumoviridae.</li>
            <li>Causes respiratory infections and pneumonia.</li>
            <li>Diagnosis: Molecular respiratory testing.</li>
            <li>Treatment: Mainly supportive.</li>
        </ul>

        <h3>8. Key Examination Comparisons</h3>
        <ul>
            <li>Koplik spots: Measles.</li>
            <li>Parotitis: Mumps.</li>
            <li>Orchitis: Mumps complication.</li>
            <li>Barking cough: Croup, commonly caused by HPIV-1.</li>
            <li>Bronchiolitis in infants: Commonly caused by RSV.</li>
            <li>RSV F protein: Fusion and syncytium formation.</li>
            <li>SSPE: Delayed complication of measles.</li>
        </ul>
    `
},

{
    id: "enteroviruses-poliovirus",
    title: "29. Enteroviruses and Poliovirus",

    detail: `
        <h2>1. Introduction and Definition</h2>
        <p>Enteroviruses are a group of small, non-enveloped viruses belonging to the family <strong>Picornaviridae</strong>. They possess a positive-sense, single-stranded RNA genome and are important causes of respiratory, gastrointestinal, neurological, cardiac and skin diseases.</p>

        <p>They are called enteroviruses because many of them replicate initially in the gastrointestinal tract, although they can spread to other organs.</p>

        <p>Poliovirus is one of the most medically important enteroviruses because it causes poliomyelitis, a disease that can result in irreversible acute flaccid paralysis.</p>

        <h2>2. Classification of Enteroviruses</h2>
        <p>Human enteroviruses are classified into several species and types.</p>

        <h3>A. Important Enterovirus Groups</h3>
        <ul>
            <li><strong>Enterovirus A:</strong> Includes Coxsackievirus A16 and Enterovirus A71, important causes of hand, foot and mouth disease.</li>
            <li><strong>Enterovirus B:</strong> Includes several Coxsackievirus B types and echoviruses, associated with meningitis, myocarditis and other illnesses.</li>
            <li><strong>Enterovirus C:</strong> Includes polioviruses and some Coxsackievirus A types.</li>
            <li><strong>Enterovirus D:</strong> Includes Enterovirus D68, associated mainly with respiratory illness and occasionally acute flaccid myelitis.</li>
        </ul>

        <h3>B. Medically Important Enteroviruses</h3>
        <ul>
            <li>Poliovirus types 1, 2 and 3.</li>
            <li>Coxsackievirus A.</li>
            <li>Coxsackievirus B.</li>
            <li>Echoviruses.</li>
            <li>Enterovirus A71.</li>
            <li>Enterovirus D68.</li>
            <li>Other non-polio enteroviruses.</li>
        </ul>

        <h2>3. Structure and Morphology</h2>
        <p>Enteroviruses are small, non-enveloped viruses with an icosahedral capsid.</p>
        <ul>
            <li><strong>Capsid:</strong> Composed of four structural proteins: VP1, VP2, VP3 and VP4.</li>
            <li><strong>Genome:</strong> Positive-sense, single-stranded RNA.</li>
            <li><strong>Envelope:</strong> Absent, making the viruses relatively resistant to detergents and environmental conditions compared with enveloped viruses.</li>
            <li><strong>Replication site:</strong> Mainly the cytoplasm of infected cells.</li>
        </ul>

        <h2>4. General Properties</h2>
        <ul>
            <li>Belong to the family Picornaviridae.</li>
            <li>Small, non-enveloped viruses.</li>
            <li>Possess positive-sense single-stranded RNA.</li>
            <li>Have an icosahedral capsid.</li>
            <li>Resistant to acid conditions, allowing many enteroviruses to survive passage through the stomach.</li>
            <li>Spread commonly through the faecal-oral route, although respiratory transmission occurs with some types.</li>
            <li>Can cause both asymptomatic infection and severe disease.</li>
        </ul>

        <h2>5. Replication Cycle</h2>
        <p>Enteroviruses replicate mainly in the cytoplasm of susceptible host cells.</p>
        <ol>
            <li><strong>Attachment:</strong> Viral capsid proteins bind to specific receptors on the host cell surface.</li>
            <li><strong>Entry:</strong> The virus enters the cell through receptor-mediated mechanisms.</li>
            <li><strong>Uncoating:</strong> Viral RNA is released into the cytoplasm.</li>
            <li><strong>Translation:</strong> The positive-sense RNA acts directly as messenger RNA and is translated into a large viral polyprotein.</li>
            <li><strong>Polyprotein processing:</strong> Viral proteases cleave the polyprotein into structural and non-structural proteins.</li>
            <li><strong>RNA replication:</strong> Viral RNA-dependent RNA polymerase produces a negative-sense intermediate that serves as a template for new positive-sense RNA genomes.</li>
            <li><strong>Assembly:</strong> Newly produced RNA genomes are packaged into capsids.</li>
            <li><strong>Release:</strong> New viral particles are released, commonly through cell lysis.</li>
        </ol>

        <h2>6. Transmission and Epidemiology</h2>
        <ul>
            <li><strong>Faecal-oral transmission:</strong> Ingestion of contaminated food or water is an important route.</li>
            <li><strong>Respiratory transmission:</strong> Can occur with certain enteroviruses through respiratory secretions.</li>
            <li><strong>Direct contact:</strong> Transmission may occur through contact with contaminated hands and surfaces.</li>
            <li><strong>Vertical transmission:</strong> Some enteroviruses can be transmitted from an infected mother to her infant around the time of birth.</li>
        </ul>
        <p>Enteroviruses circulate worldwide and are particularly common among children. Outbreaks may occur in settings such as schools, childcare centres and households.</p>

        <h2>7. Poliovirus and Poliomyelitis</h2>

        <h3>A. Definition</h3>
        <p>Poliomyelitis is an infectious disease caused by poliovirus. It primarily affects the gastrointestinal tract and, in a small proportion of infections, the central nervous system, where it can destroy motor neurons and cause acute flaccid paralysis.</p>

        <h3>B. Types of Poliovirus</h3>
        <ul>
            <li><strong>Type 1:</strong> Historically responsible for most wild poliovirus cases and remains the only wild poliovirus serotype circulating globally.</li>
            <li><strong>Type 2:</strong> Wild poliovirus type 2 was certified eradicated in 2015.</li>
            <li><strong>Type 3:</strong> Wild poliovirus type 3 was certified eradicated in 2019.</li>
        </ul>

        <h3>C. Transmission</h3>
        <ul>
            <li>Primarily through the faecal-oral route.</li>
            <li>Contaminated drinking water and food.</li>
            <li>Person-to-person transmission through contaminated hands.</li>
            <li>Oropharyngeal transmission may also occur.</li>
        </ul>

        <h3>D. Pathogenesis</h3>
        <ol>
            <li>Poliovirus enters the body through the mouth.</li>
            <li>It initially replicates in the oropharynx and intestinal tract.</li>
            <li>The virus may spread to regional lymphoid tissues.</li>
            <li>In some individuals, viraemia allows the virus to spread to other tissues.</li>
            <li>In a small proportion of infections, the virus enters the central nervous system.</li>
            <li>It infects and destroys motor neurons, particularly in the anterior horn of the spinal cord.</li>
            <li>Loss of motor neuron function results in muscle weakness and potentially permanent paralysis.</li>
        </ol>

        <h3>E. Clinical Manifestations</h3>

        <h4>1. Asymptomatic Infection</h4>
        <p>Most poliovirus infections do not produce noticeable symptoms. However, infected individuals may still transmit the virus.</p>

        <h4>2. Abortive Poliomyelitis</h4>
        <p>A mild, non-paralytic illness characterized by:</p>
        <ul>
            <li>Fever.</li>
            <li>Headache.</li>
            <li>Sore throat.</li>
            <li>Malaise.</li>
            <li>Nausea and vomiting.</li>
        </ul>

        <h4>3. Non-Paralytic Poliomyelitis</h4>
        <p>Characterized by aseptic meningitis without paralysis.</p>
        <ul>
            <li>Neck stiffness.</li>
            <li>Back pain.</li>
            <li>Headache.</li>
            <li>Muscle pain and spasms.</li>
        </ul>

        <h4>4. Paralytic Poliomyelitis</h4>
        <p>The most severe form, characterized by acute flaccid paralysis.</p>
        <ul>
            <li>Sudden onset of asymmetric muscle weakness.</li>
            <li>Reduced or absent deep tendon reflexes in affected limbs.</li>
            <li>Muscle pain and tenderness.</li>
            <li>Sensation is generally preserved.</li>
            <li>Severe cases may involve respiratory muscles and cause respiratory failure.</li>
        </ul>

        <h3>F. Complications</h3>
        <ul>
            <li>Permanent limb paralysis.</li>
            <li>Respiratory muscle paralysis and respiratory failure.</li>
            <li>Difficulty swallowing when bulbar muscles are affected.</li>
            <li>Muscle atrophy and skeletal deformities.</li>
            <li>Post-polio syndrome, which may cause new muscle weakness, fatigue and pain many years after the initial infection.</li>
        </ul>

        <h3>G. Laboratory Diagnosis</h3>
        <ul>
            <li><strong>Stool examination:</strong> Stool specimens are particularly important for detecting poliovirus.</li>
            <li><strong>RT-PCR:</strong> Detects poliovirus RNA and supports molecular characterization.</li>
            <li><strong>Virus isolation:</strong> Poliovirus can be isolated in specialized cell culture laboratories.</li>
            <li><strong>Throat swabs:</strong> May be useful early in infection but are less important than stool specimens for poliovirus surveillance.</li>
            <li><strong>CSF examination:</strong> May show lymphocytic pleocytosis and mildly elevated protein in patients with neurological involvement, but poliovirus is not routinely detected in CSF.</li>
        </ul>

        <h3>H. Treatment</h3>
        <p>There is no specific antiviral treatment for poliomyelitis.</p>
        <ul>
            <li>Supportive medical care.</li>
            <li>Pain relief.</li>
            <li>Physiotherapy and rehabilitation.</li>
            <li>Respiratory support when respiratory muscles are affected.</li>
            <li>Management of swallowing and nutritional difficulties.</li>
            <li>Orthopaedic support for long-term disability when required.</li>
        </ul>

        <h2>8. Poliovirus Vaccines</h2>
        <p>Vaccination is the most effective method of preventing poliomyelitis.</p>

        <h3>A. Inactivated Poliovirus Vaccine (IPV)</h3>
        <ul>
            <li>Contains killed poliovirus particles.</li>
            <li>Administered by injection.</li>
            <li>Produces strong serum antibody responses.</li>
            <li>Provides excellent protection against paralytic poliomyelitis.</li>
            <li>Does not produce the same intestinal immunity as oral poliovirus vaccine.</li>
            <li>Cannot cause vaccine-associated paralytic poliomyelitis because it contains inactivated virus.</li>
        </ul>

        <h3>B. Oral Poliovirus Vaccine (OPV)</h3>
        <ul>
            <li>Contains live attenuated poliovirus.</li>
            <li>Administered orally.</li>
            <li>Produces intestinal and systemic immune responses.</li>
            <li>Helps reduce intestinal viral replication and transmission.</li>
            <li>Rarely, vaccine-derived polioviruses can emerge in populations with low vaccination coverage.</li>
            <li>Very rarely, vaccine-associated paralytic poliomyelitis can occur.</li>
        </ul>

        <h3>C. Vaccine Comparison</h3>
        <table>
            <tr>
                <th>Feature</th>
                <th>IPV</th>
                <th>OPV</th>
            </tr>
            <tr>
                <td>Type</td>
                <td>Inactivated vaccine</td>
                <td>Live attenuated vaccine</td>
            </tr>
            <tr>
                <td>Route</td>
                <td>Injection</td>
                <td>Oral</td>
            </tr>
            <tr>
                <td>Intestinal immunity</td>
                <td>Limited compared with OPV</td>
                <td>Strong</td>
            </tr>
            <tr>
                <td>Risk of vaccine-associated paralysis</td>
                <td>No</td>
                <td>Very rare</td>
            </tr>
            <tr>
                <td>Use</td>
                <td>Routine immunization and outbreak prevention strategies</td>
                <td>Used in selected immunization and outbreak response programmes</td>
            </tr>
        </table>

        <h2>9. Coxsackieviruses</h2>
        <p>Coxsackieviruses are enteroviruses associated with a variety of human diseases.</p>

        <h3>A. Coxsackievirus A</h3>
        <p>Important diseases include:</p>
        <ul>
            <li><strong>Hand, foot and mouth disease:</strong> Fever, oral ulcers and vesicular lesions on the hands and feet.</li>
            <li><strong>Herpangina:</strong> Fever and painful vesicles or ulcers involving the soft palate and posterior oropharynx.</li>
            <li>Acute haemorrhagic conjunctivitis with certain types.</li>
        </ul>

        <h3>B. Coxsackievirus B</h3>
        <p>Important diseases include:</p>
        <ul>
            <li><strong>Myocarditis:</strong> Inflammation of the heart muscle.</li>
            <li><strong>Pericarditis:</strong> Inflammation of the pericardium.</li>
            <li><strong>Pleurodynia:</strong> Also known as Bornholm disease, characterized by sudden chest or upper abdominal muscle pain.</li>
            <li>Aseptic meningitis.</li>
            <li>Neonatal systemic infection, which may be severe.</li>
        </ul>

        <h2>10. Echoviruses</h2>
        <p>Echoviruses are non-polio enteroviruses that commonly cause infection in children.</p>
        <p>Important clinical manifestations include:</p>
        <ul>
            <li>Aseptic meningitis.</li>
            <li>Febrile illness with rash.</li>
            <li>Respiratory infections.</li>
            <li>Neonatal sepsis-like illness.</li>
            <li>Encephalitis in selected cases.</li>
        </ul>

        <h2>11. Other Medically Important Enteroviruses</h2>

        <h3>A. Enterovirus A71</h3>
        <ul>
            <li>Important cause of hand, foot and mouth disease.</li>
            <li>May cause severe neurological complications.</li>
            <li>Can cause brainstem encephalitis, aseptic meningitis and acute flaccid paralysis.</li>
            <li>Outbreaks have been reported particularly in children.</li>
        </ul>

        <h3>B. Enterovirus D68</h3>
        <ul>
            <li>Primarily associated with respiratory infections.</li>
            <li>Can cause wheezing and severe respiratory disease, particularly in children with underlying conditions.</li>
            <li>Has been associated with acute flaccid myelitis, a rare neurological condition.</li>
        </ul>

        <h2>12. Laboratory Diagnosis of Non-Polio Enteroviruses</h2>
        <ul>
            <li><strong>RT-PCR:</strong> A major diagnostic method for detecting enterovirus RNA.</li>
            <li><strong>CSF testing:</strong> Important when meningitis or encephalitis is suspected.</li>
            <li><strong>Stool specimens:</strong> Useful in selected neurological and gastrointestinal presentations.</li>
            <li><strong>Respiratory specimens:</strong> Useful when respiratory enterovirus infection is suspected.</li>
            <li><strong>Viral culture:</strong> Can be used in specialized laboratories but is slower than molecular methods.</li>
            <li><strong>Sequencing:</strong> Helps identify the specific enterovirus type and supports surveillance.</li>
        </ul>

        <h2>13. Treatment and Prevention of Enterovirus Infections</h2>

        <h3>A. Treatment</h3>
        <p>There is no routinely approved specific antiviral treatment for most enterovirus infections.</p>
        <ul>
            <li>Supportive treatment and adequate hydration.</li>
            <li>Management of fever and pain.</li>
            <li>Hospital care for severe neurological, cardiac or respiratory complications.</li>
            <li>Appropriate management of myocarditis, meningitis and encephalitis.</li>
        </ul>

        <h3>B. Prevention</h3>
        <ul>
            <li>Handwashing with soap and clean water.</li>
            <li>Safe drinking water and proper sanitation.</li>
            <li>Proper disposal of human waste.</li>
            <li>Cleaning and disinfection of contaminated surfaces.</li>
            <li>Respiratory hygiene.</li>
            <li>Poliovirus vaccination using nationally recommended schedules.</li>
            <li>Isolation and infection prevention measures during outbreaks.</li>
        </ul>

        <h2>14. Public Health Importance</h2>
        <ul>
            <li>Poliovirus remains a major global eradication concern.</li>
            <li>Non-polio enteroviruses cause outbreaks of hand, foot and mouth disease and viral meningitis.</li>
            <li>Enterovirus infections are common among children.</li>
            <li>Good sanitation and vaccination are essential for preventing enterovirus-associated disease.</li>
            <li>Acute flaccid paralysis surveillance is important for detecting possible poliovirus transmission.</li>
        </ul>

        <h2>15. Important Examination Points</h2>
        <ul>
            <li>Family: Picornaviridae.</li>
            <li>Genome: Positive-sense, single-stranded RNA.</li>
            <li>Structure: Non-enveloped, icosahedral capsid.</li>
            <li>Replication: Mainly in the cytoplasm.</li>
            <li>Poliovirus causes poliomyelitis.</li>
            <li>Poliovirus destroys anterior horn motor neurons.</li>
            <li>Paralytic polio causes asymmetric flaccid paralysis with preserved sensation.</li>
            <li>IPV is an inactivated injectable vaccine.</li>
            <li>OPV is a live attenuated oral vaccine.</li>
            <li>Coxsackievirus A16 and Enterovirus A71 are important causes of hand, foot and mouth disease.</li>
            <li>Coxsackievirus B is associated with myocarditis and pleurodynia.</li>
            <li>Echoviruses commonly cause aseptic meningitis.</li>
            <li>Enterovirus D68 is associated with respiratory disease and acute flaccid myelitis.</li>
            <li>RT-PCR is an important laboratory diagnostic method.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Enteroviruses and Poliovirus</h2>

        <h3>1. General Characteristics</h3>
        <ul>
            <li>Family: Picornaviridae.</li>
            <li>Small, non-enveloped viruses.</li>
            <li>Positive-sense, single-stranded RNA.</li>
            <li>Icosahedral capsid.</li>
            <li>Resistant to acidic conditions.</li>
            <li>Replication occurs in the cytoplasm.</li>
        </ul>

        <h3>2. Major Enterovirus Groups</h3>
        <ul>
            <li>Enterovirus A.</li>
            <li>Enterovirus B.</li>
            <li>Enterovirus C.</li>
            <li>Enterovirus D.</li>
        </ul>

        <h3>3. Important Enteroviruses</h3>
        <ul>
            <li>Poliovirus types 1, 2 and 3.</li>
            <li>Coxsackievirus A and B.</li>
            <li>Echoviruses.</li>
            <li>Enterovirus A71.</li>
            <li>Enterovirus D68.</li>
        </ul>

        <h3>4. Poliomyelitis</h3>
        <ul>
            <li>Caused by poliovirus.</li>
            <li>Transmission: Mainly faecal-oral.</li>
            <li>Most infections are asymptomatic.</li>
            <li>Severe disease affects anterior horn motor neurons.</li>
            <li>Clinical feature: Acute asymmetric flaccid paralysis.</li>
            <li>Sensation is generally preserved.</li>
            <li>Complication: Permanent paralysis and respiratory failure.</li>
        </ul>

        <h3>5. Poliovirus Diagnosis</h3>
        <ul>
            <li>Stool specimens are particularly important.</li>
            <li>RT-PCR detects viral RNA.</li>
            <li>Virus isolation and molecular characterization are performed in specialized laboratories.</li>
        </ul>

        <h3>6. Poliovirus Vaccines</h3>
        <ul>
            <li><strong>IPV:</strong> Inactivated injectable vaccine.</li>
            <li><strong>OPV:</strong> Live attenuated oral vaccine.</li>
            <li>IPV produces strong systemic immunity.</li>
            <li>OPV produces strong intestinal immunity.</li>
            <li>OPV has a rare risk of vaccine-associated paralytic poliomyelitis and vaccine-derived poliovirus emergence.</li>
        </ul>

        <h3>7. Coxsackieviruses</h3>
        <ul>
            <li><strong>Coxsackievirus A:</strong> Hand, foot and mouth disease and herpangina.</li>
            <li><strong>Coxsackievirus B:</strong> Myocarditis, pericarditis and pleurodynia.</li>
        </ul>

        <h3>8. Echoviruses</h3>
        <ul>
            <li>Aseptic meningitis.</li>
            <li>Febrile rash illness.</li>
            <li>Neonatal sepsis-like disease.</li>
        </ul>

        <h3>9. Other Enteroviruses</h3>
        <ul>
            <li><strong>EV-A71:</strong> Hand, foot and mouth disease and neurological complications.</li>
            <li><strong>EV-D68:</strong> Respiratory disease and association with acute flaccid myelitis.</li>
        </ul>

        <h3>10. Diagnosis and Treatment</h3>
        <ul>
            <li>RT-PCR is an important diagnostic method.</li>
            <li>CSF testing is important in suspected enteroviral meningitis.</li>
            <li>Stool testing is particularly important in poliovirus surveillance.</li>
            <li>Most infections receive supportive treatment.</li>
            <li>No routinely approved specific antiviral treatment exists for most enterovirus infections.</li>
        </ul>

        <h3>11. Key Examination Facts</h3>
        <ul>
            <li>Poliovirus: Anterior horn motor neuron destruction.</li>
            <li>Paralytic polio: Asymmetric flaccid paralysis.</li>
            <li>IPV: Inactivated, injectable.</li>
            <li>OPV: Live attenuated, oral.</li>
            <li>Coxsackievirus A16: Hand, foot and mouth disease.</li>
            <li>Coxsackievirus B: Myocarditis.</li>
            <li>Echovirus: Aseptic meningitis.</li>
            <li>EV-A71: Neurological complications.</li>
            <li>EV-D68: Respiratory illness and acute flaccid myelitis association.</li>
        </ul>
    `
},

{
    id: "adenoviruses",
    title: "30. Adenoviruses",

    detail: `
        <h2>1. Introduction and Definition</h2>
        <p>Adenoviruses are non-enveloped, double-stranded DNA viruses belonging to the family <strong>Adenoviridae</strong>. They cause a wide range of human infections involving the respiratory tract, eyes, gastrointestinal tract and urinary tract.</p>

        <p>Adenovirus infections occur worldwide and are particularly common among children. Most infections are self-limiting, although severe disease may occur in immunocompromised individuals.</p>

        <h2>2. Classification</h2>
        <p>Human adenoviruses are classified into seven species, designated Human Mastadenovirus A to G.</p>
        <ul>
            <li><strong>Species A:</strong> Includes types associated with gastrointestinal disease and other infections.</li>
            <li><strong>Species B:</strong> Associated with respiratory infections, urinary tract infections and other illnesses.</li>
            <li><strong>Species C:</strong> Commonly associated with respiratory infections, especially in children.</li>
            <li><strong>Species D:</strong> Includes many types associated with eye infections, particularly epidemic keratoconjunctivitis.</li>
            <li><strong>Species E:</strong> Associated mainly with respiratory disease.</li>
            <li><strong>Species F:</strong> Includes types 40 and 41, important causes of childhood gastroenteritis.</li>
            <li><strong>Species G:</strong> Includes type 52, which has been associated with gastroenteritis.</li>
        </ul>

        <h2>3. Structure and Morphology</h2>
        <p>Adenoviruses have distinctive structural features.</p>
        <ul>
            <li><strong>Shape:</strong> Icosahedral symmetry.</li>
            <li><strong>Envelope:</strong> Absent.</li>
            <li><strong>Genome:</strong> Linear, double-stranded DNA.</li>
            <li><strong>Capsid:</strong> Composed mainly of hexon, penton base and fibre proteins.</li>
            <li><strong>Surface projections:</strong> Fibre proteins extend from the vertices of the capsid and help the virus attach to host cells.</li>
            <li><strong>Replication site:</strong> Nucleus of the infected cell.</li>
        </ul>

        <h3>Important Structural Proteins</h3>
        <ul>
            <li><strong>Hexon:</strong> Major capsid protein and important antigen used in viral classification.</li>
            <li><strong>Penton base:</strong> Forms part of the capsid vertices and assists viral entry.</li>
            <li><strong>Fibre protein:</strong> Responsible for attachment to host-cell receptors.</li>
        </ul>

        <h2>4. General Properties</h2>
        <ul>
            <li>Non-enveloped viruses.</li>
            <li>Linear double-stranded DNA genome.</li>
            <li>Icosahedral capsid.</li>
            <li>Replicate in the nucleus.</li>
            <li>Relatively resistant to environmental conditions because they lack a lipid envelope.</li>
            <li>Can infect epithelial cells of the respiratory, gastrointestinal, ocular and urinary tracts.</li>
            <li>Some types can establish persistent or latent infections in lymphoid tissues.</li>
        </ul>

        <h2>5. Replication Cycle</h2>
        <p>Adenoviruses replicate within the nucleus of susceptible host cells.</p>
        <ol>
            <li><strong>Attachment:</strong> Viral fibre proteins bind to specific receptors on the host cell surface. Receptor usage varies among adenovirus types.</li>
            <li><strong>Entry:</strong> The virus enters the cell through receptor-mediated endocytosis or related mechanisms.</li>
            <li><strong>Uncoating:</strong> The viral capsid is progressively disassembled, allowing the DNA genome to reach the nucleus.</li>
            <li><strong>Early gene expression:</strong> Early viral proteins regulate the host cell and prepare it for viral DNA replication.</li>
            <li><strong>DNA replication:</strong> Viral DNA is replicated in the nucleus using viral and host cellular machinery.</li>
            <li><strong>Late gene expression:</strong> Structural proteins required for new viral particles are produced.</li>
            <li><strong>Assembly:</strong> New viral particles are assembled in the nucleus.</li>
            <li><strong>Release:</strong> Mature virions are commonly released through cell lysis.</li>
        </ol>

        <h2>6. Transmission and Epidemiology</h2>
        <p>Adenoviruses spread through several routes:</p>
        <ul>
            <li><strong>Respiratory droplets:</strong> Coughing and sneezing can spread respiratory adenoviruses.</li>
            <li><strong>Direct contact:</strong> Contact with infected respiratory secretions or contaminated hands.</li>
            <li><strong>Fomites:</strong> Contact with contaminated surfaces and objects.</li>
            <li><strong>Faecal-oral transmission:</strong> Important for adenovirus types associated with gastroenteritis.</li>
            <li><strong>Waterborne transmission:</strong> Inadequately disinfected swimming pools may contribute to outbreaks of conjunctivitis.</li>
        </ul>

        <p>Adenoviruses are common worldwide. Outbreaks may occur in schools, childcare facilities, healthcare institutions, military settings and other crowded environments.</p>

        <h2>7. Pathogenesis</h2>
        <ol>
            <li>The virus enters through the respiratory tract, conjunctiva or gastrointestinal tract.</li>
            <li>It attaches to susceptible epithelial cells.</li>
            <li>The virus enters the cells and replicates in their nuclei.</li>
            <li>Viral replication damages infected cells and causes inflammation.</li>
            <li>In some infections, the virus spreads to regional lymphoid tissues or other organs.</li>
            <li>Clinical manifestations depend on the adenovirus type and the organ affected.</li>
        </ol>

        <h2>8. Clinical Manifestations</h2>

        <h3>A. Respiratory Tract Infections</h3>
        <p>Adenoviruses are important causes of upper and lower respiratory tract infections.</p>
        <p>Clinical features include:</p>
        <ul>
            <li>Fever.</li>
            <li>Runny nose.</li>
            <li>Sore throat.</li>
            <li>Cough.</li>
            <li>Tonsillitis and pharyngitis.</li>
            <li>Bronchitis.</li>
            <li>Pneumonia, particularly in young children and immunocompromised individuals.</li>
        </ul>

        <h3>B. Pharyngoconjunctival Fever</h3>
        <p>This is a characteristic adenovirus syndrome involving inflammation of the pharynx and conjunctiva.</p>
        <p>Clinical features include:</p>
        <ul>
            <li>Fever.</li>
            <li>Sore throat.</li>
            <li>Conjunctivitis.</li>
            <li>Enlarged cervical lymph nodes.</li>
            <li>Respiratory symptoms.</li>
        </ul>
        <p>It is classically associated with adenovirus types 3 and 7, among others.</p>

        <h3>C. Epidemic Keratoconjunctivitis</h3>
        <p>Epidemic keratoconjunctivitis is a highly contagious eye infection involving the conjunctiva and cornea.</p>
        <p>Clinical features include:</p>
        <ul>
            <li>Redness of the eyes.</li>
            <li>Excessive tearing.</li>
            <li>Eye discomfort and irritation.</li>
            <li>Photophobia.</li>
            <li>Corneal inflammation, which may cause blurred vision.</li>
        </ul>
        <p>It is commonly associated with certain adenovirus types in species D.</p>

        <h3>D. Gastroenteritis</h3>
        <p>Adenovirus types 40 and 41 are important causes of viral gastroenteritis, particularly in young children.</p>
        <p>Clinical features include:</p>
        <ul>
            <li>Watery diarrhoea.</li>
            <li>Vomiting.</li>
            <li>Fever.</li>
            <li>Abdominal discomfort.</li>
            <li>Dehydration in severe cases.</li>
        </ul>

        <h3>E. Haemorrhagic Cystitis</h3>
        <p>Certain adenovirus types, especially types 11 and 21, can cause acute haemorrhagic cystitis.</p>
        <p>Clinical features include:</p>
        <ul>
            <li>Blood in the urine.</li>
            <li>Painful urination.</li>
            <li>Frequent urination.</li>
            <li>Lower abdominal discomfort.</li>
        </ul>
        <p>It may occur in otherwise healthy children and can be more severe in immunocompromised patients.</p>

        <h3>F. Disseminated Adenovirus Infection</h3>
        <p>In immunocompromised individuals, particularly transplant recipients, adenoviruses may cause severe systemic disease.</p>
        <p>Possible manifestations include:</p>
        <ul>
            <li>Pneumonia.</li>
            <li>Hepatitis.</li>
            <li>Nephritis.</li>
            <li>Gastroenteritis.</li>
            <li>Disseminated infection involving multiple organs.</li>
        </ul>

        <h2>9. Important Adenovirus Syndromes and Types</h2>
        <table>
            <tr>
                <th>Adenovirus type or group</th>
                <th>Important association</th>
            </tr>
            <tr>
                <td>Types 3 and 7</td>
                <td>Respiratory infections and pharyngoconjunctival fever</td>
            </tr>
            <tr>
                <td>Types 8, 19 and 37</td>
                <td>Epidemic keratoconjunctivitis</td>
            </tr>
            <tr>
                <td>Types 40 and 41</td>
                <td>Childhood gastroenteritis</td>
            </tr>
            <tr>
                <td>Types 11 and 21</td>
                <td>Haemorrhagic cystitis</td>
            </tr>
            <tr>
                <td>Types 4 and 7</td>
                <td>Respiratory outbreaks, particularly in crowded settings</td>
            </tr>
        </table>

        <h2>10. Laboratory Diagnosis</h2>

        <h3>A. Specimen Collection</h3>
        <p>The specimen depends on the clinical presentation.</p>
        <ul>
            <li><strong>Respiratory infection:</strong> Nasopharyngeal swab or aspirate.</li>
            <li><strong>Conjunctivitis:</strong> Conjunctival swab or scraping.</li>
            <li><strong>Gastroenteritis:</strong> Stool specimen.</li>
            <li><strong>Haemorrhagic cystitis:</strong> Urine specimen.</li>
            <li><strong>Disseminated infection:</strong> Blood or specimens from affected organs, depending on the clinical situation.</li>
        </ul>

        <h3>B. Diagnostic Methods</h3>
        <ul>
            <li><strong>PCR or real-time PCR:</strong> Detects adenovirus DNA and is widely used for diagnosis.</li>
            <li><strong>Antigen detection:</strong> Rapid tests are available for selected clinical specimens and settings.</li>
            <li><strong>Viral culture:</strong> Adenoviruses can be isolated in suitable cell cultures, although this is slower than molecular testing.</li>
            <li><strong>Histopathology:</strong> In tissue specimens, infected cells may show characteristic intranuclear inclusion bodies.</li>
            <li><strong>Sequencing:</strong> Can help identify the adenovirus type during outbreak investigations.</li>
        </ul>

        <h2>11. Treatment</h2>
        <p>Most adenovirus infections are self-limiting and require supportive treatment.</p>
        <ul>
            <li>Adequate fluid intake and hydration.</li>
            <li>Rest.</li>
            <li>Antipyretics for fever.</li>
            <li>Symptomatic treatment of respiratory and eye symptoms.</li>
            <li>Management of dehydration in children with gastroenteritis.</li>
        </ul>
        <p>Severe infections in immunocompromised patients may require specialist management. Cidofovir has been used in selected severe adenovirus infections, but its use is limited by potential kidney toxicity and the evidence for treatment varies. It is not routine treatment for uncomplicated infection.</p>

        <h2>12. Prevention and Control</h2>
        <ul>
            <li>Frequent handwashing with soap and water.</li>
            <li>Cleaning and disinfection of contaminated surfaces.</li>
            <li>Avoiding close contact with infected individuals when possible.</li>
            <li>Respiratory hygiene and cough etiquette.</li>
            <li>Proper handling of respiratory and eye secretions.</li>
            <li>Appropriate infection prevention measures in healthcare facilities.</li>
            <li>Proper disinfection and maintenance of swimming pools.</li>
        </ul>

        <h2>13. Adenovirus Vaccines</h2>
        <p>Live oral adenovirus vaccines against types 4 and 7 are used in certain military populations in the United States to reduce respiratory disease outbreaks.</p>
        <ul>
            <li>They are not routinely used in the general civilian population.</li>
            <li>They are not generally available as routine childhood vaccines worldwide.</li>
            <li>Prevention in the general population relies mainly on hygiene and infection control.</li>
        </ul>

        <h2>14. Important Differential Diagnoses</h2>
        <p>Adenovirus infections may resemble other viral or bacterial diseases.</p>
        <ul>
            <li>Influenza and other respiratory viral infections.</li>
            <li>Respiratory syncytial virus infection.</li>
            <li>Other causes of viral conjunctivitis.</li>
            <li>Rotavirus and norovirus gastroenteritis.</li>
            <li>Bacterial pharyngitis.</li>
            <li>Other causes of haemorrhagic cystitis.</li>
        </ul>

        <h2>15. Important Examination Points</h2>
        <ul>
            <li>Family: Adenoviridae.</li>
            <li>Genome: Linear double-stranded DNA.</li>
            <li>Structure: Non-enveloped, icosahedral capsid.</li>
            <li>Replication: Nucleus.</li>
            <li>Important capsid proteins: Hexon, penton base and fibre.</li>
            <li>Types 40 and 41 cause childhood gastroenteritis.</li>
            <li>Types 3 and 7 are associated with pharyngoconjunctival fever.</li>
            <li>Types 8, 19 and 37 are associated with epidemic keratoconjunctivitis.</li>
            <li>Types 11 and 21 are associated with haemorrhagic cystitis.</li>
            <li>PCR is an important diagnostic method.</li>
            <li>Most infections are treated supportively.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Adenoviruses</h2>

        <h3>1. General Characteristics</h3>
        <ul>
            <li>Family: Adenoviridae.</li>
            <li>Non-enveloped viruses.</li>
            <li>Linear double-stranded DNA genome.</li>
            <li>Icosahedral capsid.</li>
            <li>Replicate in the nucleus.</li>
            <li>Capsid proteins: Hexon, penton base and fibre.</li>
        </ul>

        <h3>2. Transmission</h3>
        <ul>
            <li>Respiratory droplets.</li>
            <li>Direct contact and contaminated surfaces.</li>
            <li>Faecal-oral transmission.</li>
            <li>Contaminated swimming pools in some outbreaks.</li>
        </ul>

        <h3>3. Important Clinical Manifestations</h3>
        <ul>
            <li>Respiratory tract infections.</li>
            <li>Pharyngoconjunctival fever.</li>
            <li>Epidemic keratoconjunctivitis.</li>
            <li>Gastroenteritis.</li>
            <li>Haemorrhagic cystitis.</li>
            <li>Disseminated infection in immunocompromised patients.</li>
        </ul>

        <h3>4. Important Adenovirus Types</h3>
        <ul>
            <li><strong>Types 3 and 7:</strong> Respiratory disease and pharyngoconjunctival fever.</li>
            <li><strong>Types 8, 19 and 37:</strong> Epidemic keratoconjunctivitis.</li>
            <li><strong>Types 40 and 41:</strong> Childhood gastroenteritis.</li>
            <li><strong>Types 11 and 21:</strong> Haemorrhagic cystitis.</li>
        </ul>

        <h3>5. Laboratory Diagnosis</h3>
        <ul>
            <li>PCR and real-time PCR.</li>
            <li>Antigen detection in selected settings.</li>
            <li>Viral culture.</li>
            <li>Histopathology may show intranuclear inclusion bodies.</li>
        </ul>

        <h3>6. Treatment</h3>
        <ul>
            <li>Most infections require supportive treatment.</li>
            <li>Maintain adequate hydration.</li>
            <li>Manage fever and other symptoms.</li>
            <li>Selected severe infections in immunocompromised patients may require specialist antiviral management.</li>
        </ul>

        <h3>7. Prevention</h3>
        <ul>
            <li>Hand hygiene.</li>
            <li>Surface disinfection.</li>
            <li>Respiratory hygiene.</li>
            <li>Appropriate infection control.</li>
            <li>Oral vaccines against types 4 and 7 are used in certain military populations in the United States.</li>
        </ul>

        <h3>8. High-Yield Examination Facts</h3>
        <ul>
            <li>Adenoviruses are non-enveloped double-stranded DNA viruses.</li>
            <li>They replicate in the nucleus.</li>
            <li>Hexon is the major capsid protein.</li>
            <li>Types 40 and 41 cause childhood gastroenteritis.</li>
            <li>Pharyngoconjunctival fever is a characteristic adenovirus syndrome.</li>
            <li>Epidemic keratoconjunctivitis is a highly contagious eye infection.</li>
            <li>Haemorrhagic cystitis is associated with certain adenovirus types, particularly type 11.</li>
            <li>PCR is widely used for laboratory diagnosis.</li>
        </ul>
    `
},

{
    id: "parvoviruses",
    title: "31. Parvoviruses",

    detail: `
        <h2>1. Introduction and Definition</h2>
        <p>Parvoviruses are small, non-enveloped viruses containing a single-stranded DNA genome. They belong to the family <strong>Parvoviridae</strong>.</p>

        <p>The most important human parvovirus is <strong>Parvovirus B19</strong>, which primarily infects erythroid precursor cells in the bone marrow and can cause several haematological and dermatological conditions.</p>

        <p>Parvovirus B19 is associated with erythema infectiosum, aplastic crisis, chronic anaemia and fetal complications during pregnancy.</p>

        <h2>2. Classification</h2>
        <p>The family Parvoviridae contains several genera. Important groups include:</p>
        <ul>
            <li><strong>Erythroparvovirus:</strong> Includes primate erythroparvovirus 1, commonly known as human Parvovirus B19.</li>
            <li><strong>Dependoparvovirus:</strong> Includes adeno-associated viruses, which require helper viruses for productive replication.</li>
            <li><strong>Protoparvovirus:</strong> Includes parvoviruses that infect various animal species.</li>
        </ul>
        <p>Parvovirus B19 is the major established human pathogen in this family.</p>

        <h2>3. Structure and Morphology</h2>
        <ul>
            <li><strong>Size:</strong> Approximately 18–26 nm in diameter.</li>
            <li><strong>Shape:</strong> Icosahedral symmetry.</li>
            <li><strong>Envelope:</strong> Absent.</li>
            <li><strong>Genome:</strong> Linear single-stranded DNA.</li>
            <li><strong>Capsid proteins:</strong> Mainly VP1 and VP2.</li>
            <li><strong>Replication site:</strong> Nucleus of susceptible host cells.</li>
        </ul>
        <p>Parvoviruses are among the smallest DNA viruses capable of infecting humans.</p>

        <h2>4. General Properties</h2>
        <ul>
            <li>Small, non-enveloped viruses.</li>
            <li>Contain a single-stranded DNA genome.</li>
            <li>Have an icosahedral capsid.</li>
            <li>Replicate in the nucleus.</li>
            <li>Require host-cell machinery for DNA replication.</li>
            <li>Preferentially infect rapidly dividing cells.</li>
            <li>Parvovirus B19 has a particular tropism for erythroid precursor cells.</li>
        </ul>

        <h2>5. Parvovirus B19</h2>
        <h3>A. Important Characteristics</h3>
        <p>Parvovirus B19 is a human pathogen that targets erythroid progenitor cells, especially in the bone marrow.</p>
        <p>It attaches to the <strong>globoside (P antigen)</strong> on susceptible cells. This receptor helps explain its tropism for erythroid cells.</p>

        <h3>B. Transmission</h3>
        <ul>
            <li><strong>Respiratory droplets:</strong> An important route of person-to-person transmission.</li>
            <li><strong>Vertical transmission:</strong> Transmission from an infected pregnant woman to the fetus through the placenta.</li>
            <li><strong>Blood products:</strong> Transmission can occur through contaminated blood or blood products.</li>
        </ul>

        <h2>6. Pathogenesis</h2>
        <ol>
            <li>The virus enters the body, commonly through respiratory secretions.</li>
            <li>It initially replicates in susceptible tissues.</li>
            <li>Viraemia develops, allowing the virus to reach the bone marrow.</li>
            <li>The virus infects erythroid precursor cells through the P antigen receptor.</li>
            <li>Viral replication damages and destroys infected erythroid cells.</li>
            <li>Red blood cell production temporarily decreases.</li>
            <li>In healthy individuals, the bone marrow usually recovers after the infection is controlled.</li>
            <li>In patients with underlying haemolytic disorders or impaired immunity, severe or prolonged anaemia may develop.</li>
        </ol>

        <h2>7. Clinical Manifestations</h2>

        <h3>A. Erythema Infectiosum (Fifth Disease)</h3>
        <p>This is the classic childhood illness caused by Parvovirus B19.</p>
        <p>It is characterized by a distinctive skin rash that develops after the initial viraemic phase.</p>

        <h4>Clinical Features</h4>
        <ul>
            <li>Mild fever.</li>
            <li>Headache and malaise.</li>
            <li>Characteristic bright-red cheeks known as a <strong>slapped-cheek rash</strong>.</li>
            <li>A lacy or reticular rash on the arms, trunk and legs.</li>
            <li>The rash may recur following heat, exercise or sunlight.</li>
        </ul>
        <p>The illness is usually mild and self-limiting in otherwise healthy children.</p>

        <h3>B. Aplastic Crisis</h3>
        <p>Parvovirus B19 can cause a transient aplastic crisis, particularly in individuals with underlying haemolytic disorders.</p>

        <h4>High-Risk Conditions</h4>
        <ul>
            <li>Sickle cell disease.</li>
            <li>Thalassaemia.</li>
            <li>Hereditary spherocytosis.</li>
            <li>Other chronic haemolytic anaemias.</li>
        </ul>

        <h4>Clinical Features</h4>
        <ul>
            <li>Sudden severe anaemia.</li>
            <li>Pallor and fatigue.</li>
            <li>Weakness and dizziness.</li>
            <li>Reticulocytopenia due to temporary suppression of red blood cell production.</li>
        </ul>
        <p>Patients with chronic haemolytic anaemia are particularly vulnerable because their red blood cells are already being destroyed at an increased rate.</p>

        <h3>C. Chronic Pure Red Cell Aplasia</h3>
        <p>In immunocompromised individuals, Parvovirus B19 may persist because the immune system cannot adequately eliminate the infection.</p>
        <p>This may result in chronic suppression of erythropoiesis and persistent anaemia.</p>
        <p>It may occur in:</p>
        <ul>
            <li>Patients with HIV infection.</li>
            <li>Organ transplant recipients.</li>
            <li>Patients receiving immunosuppressive treatment.</li>
        </ul>

        <h3>D. Pregnancy and Fetal Complications</h3>
        <p>Parvovirus B19 infection during pregnancy may cross the placenta and infect fetal erythroid precursor cells.</p>
        <p>Because the fetus has a high requirement for red blood cell production, severe anaemia may develop.</p>
        <p>Possible complications include:</p>
        <ul>
            <li>Fetal anaemia.</li>
            <li>Non-immune hydrops fetalis.</li>
            <li>Fetal heart failure due to severe anaemia.</li>
            <li>Fetal loss in severe cases.</li>
        </ul>
        <p>Parvovirus B19 is not considered a major cause of congenital structural abnormalities.</p>

        <h3>E. Arthropathy</h3>
        <p>Parvovirus B19 can cause acute or persistent joint pain and swelling, particularly in adults.</p>
        <ul>
            <li>Joint pain commonly affects the hands, wrists, knees and ankles.</li>
            <li>It is more frequently symptomatic in adult women.</li>
            <li>It may resemble rheumatoid arthritis.</li>
            <li>Symptoms are usually self-limiting, although they can persist for weeks or occasionally longer.</li>
        </ul>

        <h2>8. Laboratory Diagnosis</h2>

        <h3>A. Serological Testing</h3>
        <ul>
            <li><strong>Parvovirus B19 IgM:</strong> Indicates recent or current infection.</li>
            <li><strong>Parvovirus B19 IgG:</strong> Indicates previous exposure or developing immunity.</li>
        </ul>

        <h3>B. Molecular Testing</h3>
        <ul>
            <li><strong>PCR:</strong> Detects Parvovirus B19 DNA in blood or other appropriate specimens.</li>
            <li>Particularly useful in immunocompromised patients who may not produce detectable antibodies.</li>
            <li>Useful in selected cases of fetal infection and persistent infection.</li>
        </ul>

        <h3>C. Full Blood Count and Reticulocyte Count</h3>
        <ul>
            <li>Haemoglobin may be markedly reduced during aplastic crisis.</li>
            <li>Reticulocyte count is characteristically low.</li>
            <li>Other blood cell lines are often relatively preserved in uncomplicated pure red cell aplasia.</li>
        </ul>

        <h3>D. Bone Marrow Examination</h3>
        <p>In selected cases, bone marrow examination may reveal giant pronormoblasts with characteristic intranuclear inclusions. However, bone marrow examination is not routinely required for diagnosis.</p>

        <h2>9. Treatment</h2>
        <p>Treatment depends on the clinical presentation and the patient's immune status.</p>

        <h3>A. Uncomplicated Erythema Infectiosum</h3>
        <ul>
            <li>Usually requires no specific antiviral treatment.</li>
            <li>Rest and adequate hydration.</li>
            <li>Symptomatic treatment for fever and joint discomfort.</li>
        </ul>

        <h3>B. Aplastic Crisis</h3>
        <ul>
            <li>Hospital assessment and monitoring.</li>
            <li>Blood transfusion when clinically indicated.</li>
            <li>Monitoring of haemoglobin and reticulocyte recovery.</li>
            <li>Supportive management of the underlying haemolytic disorder.</li>
        </ul>

        <h3>C. Persistent Infection</h3>
        <ul>
            <li>Intravenous immunoglobulin (IVIG) may be used in selected patients with persistent Parvovirus B19 infection, particularly those with immunodeficiency.</li>
            <li>Reduction of immunosuppression may be considered where clinically appropriate.</li>
            <li>Monitoring for recurrence may be necessary.</li>
        </ul>

        <h3>D. Pregnancy</h3>
        <ul>
            <li>Maternal assessment and appropriate serological testing.</li>
            <li>Ultrasound monitoring for fetal anaemia and hydrops when indicated.</li>
            <li>Specialist fetal assessment.</li>
            <li>Intrauterine blood transfusion may be required for severe fetal anaemia.</li>
        </ul>

        <h2>10. Prevention and Control</h2>
        <ul>
            <li>Regular handwashing with soap and water.</li>
            <li>Respiratory hygiene and cough etiquette.</li>
            <li>Avoiding close contact with infected individuals when possible.</li>
            <li>Appropriate infection prevention measures in healthcare settings.</li>
            <li>Blood product screening and safety measures according to local policies.</li>
        </ul>
        <p>There is currently no routinely licensed Parvovirus B19 vaccine for general human use.</p>

        <h2>11. Important Differential Diagnoses</h2>
        <ul>
            <li>Rubella, which may also cause a rash in children.</li>
            <li>Measles and other viral exanthems.</li>
            <li>Drug-related skin eruptions.</li>
            <li>Other causes of aplastic crisis and severe anaemia.</li>
            <li>Rheumatoid arthritis and other causes of polyarthritis.</li>
        </ul>

        <h2>12. Important Examination Points</h2>
        <ul>
            <li>Family: Parvoviridae.</li>
            <li>Genome: Single-stranded DNA.</li>
            <li>Structure: Small, non-enveloped, icosahedral virus.</li>
            <li>Important human pathogen: Parvovirus B19.</li>
            <li>Target cells: Erythroid precursor cells.</li>
            <li>Cell receptor: P antigen (globoside).</li>
            <li>Classic disease: Erythema infectiosum (fifth disease).</li>
            <li>Characteristic rash: Slapped-cheek appearance followed by a lacy rash.</li>
            <li>Important complication: Aplastic crisis in patients with chronic haemolytic anaemia.</li>
            <li>Pregnancy complication: Fetal anaemia and hydrops fetalis.</li>
            <li>Laboratory diagnosis: B19-specific IgM and PCR.</li>
            <li>Reticulocyte count is low during aplastic crisis.</li>
            <li>IVIG may be useful in selected persistent infections in immunocompromised patients.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Parvoviruses</h2>

        <h3>1. General Characteristics</h3>
        <ul>
            <li>Family: Parvoviridae.</li>
            <li>Smallest major group of DNA viruses infecting humans.</li>
            <li>Non-enveloped.</li>
            <li>Icosahedral capsid.</li>
            <li>Single-stranded DNA genome.</li>
            <li>Replicate in the nucleus.</li>
            <li>Preferentially infect rapidly dividing cells.</li>
        </ul>

        <h3>2. Important Human Parvovirus</h3>
        <ul>
            <li>Parvovirus B19.</li>
            <li>Targets erythroid precursor cells.</li>
            <li>Uses the P antigen (globoside) as an important cellular receptor.</li>
        </ul>

        <h3>3. Transmission</h3>
        <ul>
            <li>Respiratory droplets.</li>
            <li>Vertical transmission through the placenta.</li>
            <li>Contaminated blood products.</li>
        </ul>

        <h3>4. Major Clinical Manifestations</h3>
        <ul>
            <li><strong>Erythema infectiosum:</strong> Fifth disease with slapped-cheek rash and lacy body rash.</li>
            <li><strong>Aplastic crisis:</strong> Especially in sickle cell disease and other haemolytic anaemias.</li>
            <li><strong>Chronic anaemia:</strong> Particularly in immunocompromised individuals.</li>
            <li><strong>Pregnancy:</strong> Fetal anaemia and hydrops fetalis.</li>
            <li><strong>Arthropathy:</strong> Joint pain and swelling, particularly in adults.</li>
        </ul>

        <h3>5. Laboratory Diagnosis</h3>
        <ul>
            <li>IgM indicates recent infection.</li>
            <li>IgG indicates previous exposure or developing immunity.</li>
            <li>PCR detects viral DNA.</li>
            <li>Full blood count may show anaemia.</li>
            <li>Reticulocyte count is low during aplastic crisis.</li>
            <li>Giant pronormoblasts may be seen in bone marrow in selected cases.</li>
        </ul>

        <h3>6. Treatment</h3>
        <ul>
            <li>Most uncomplicated infections require supportive treatment.</li>
            <li>Blood transfusion may be required in severe aplastic crisis.</li>
            <li>IVIG may be used in selected persistent infections in immunocompromised patients.</li>
            <li>Severe fetal anaemia may require intrauterine transfusion.</li>
        </ul>

        <h3>7. Prevention</h3>
        <ul>
            <li>Hand hygiene.</li>
            <li>Respiratory hygiene.</li>
            <li>Appropriate infection control.</li>
            <li>No routinely licensed vaccine for general human use.</li>
        </ul>

        <h3>8. High-Yield Examination Facts</h3>
        <ul>
            <li>Parvovirus B19 is a single-stranded DNA virus.</li>
            <li>It infects erythroid precursor cells.</li>
            <li>It causes erythema infectiosum (fifth disease).</li>
            <li>Slapped-cheek rash is a classic clinical feature.</li>
            <li>It can cause aplastic crisis in sickle cell disease.</li>
            <li>It can cause fetal anaemia and hydrops fetalis.</li>
            <li>Reticulocytopenia is an important finding in aplastic crisis.</li>
            <li>IgM and PCR are important diagnostic tests.</li>
        </ul>
    `
},

{
    id: "parvoviruses",
    title: "31. Parvoviruses",

    detail: `
        <h2>1. Introduction and Definition</h2>
        <p>Parvoviruses are small, non-enveloped viruses containing a single-stranded DNA genome. They belong to the family <strong>Parvoviridae</strong>.</p>

        <p>The most important human parvovirus is <strong>Parvovirus B19</strong>, which primarily infects erythroid precursor cells in the bone marrow and can cause several haematological and dermatological conditions.</p>

        <p>Parvovirus B19 is associated with erythema infectiosum, aplastic crisis, chronic anaemia and fetal complications during pregnancy.</p>

        <h2>2. Classification</h2>
        <p>The family Parvoviridae contains several genera. Important groups include:</p>
        <ul>
            <li><strong>Erythroparvovirus:</strong> Includes primate erythroparvovirus 1, commonly known as human Parvovirus B19.</li>
            <li><strong>Dependoparvovirus:</strong> Includes adeno-associated viruses, which require helper viruses for productive replication.</li>
            <li><strong>Protoparvovirus:</strong> Includes parvoviruses that infect various animal species.</li>
        </ul>
        <p>Parvovirus B19 is the major established human pathogen in this family.</p>

        <h2>3. Structure and Morphology</h2>
        <ul>
            <li><strong>Size:</strong> Approximately 18–26 nm in diameter.</li>
            <li><strong>Shape:</strong> Icosahedral symmetry.</li>
            <li><strong>Envelope:</strong> Absent.</li>
            <li><strong>Genome:</strong> Linear single-stranded DNA.</li>
            <li><strong>Capsid proteins:</strong> Mainly VP1 and VP2.</li>
            <li><strong>Replication site:</strong> Nucleus of susceptible host cells.</li>
        </ul>
        <p>Parvoviruses are among the smallest DNA viruses capable of infecting humans.</p>

        <h2>4. General Properties</h2>
        <ul>
            <li>Small, non-enveloped viruses.</li>
            <li>Contain a single-stranded DNA genome.</li>
            <li>Have an icosahedral capsid.</li>
            <li>Replicate in the nucleus.</li>
            <li>Require host-cell machinery for DNA replication.</li>
            <li>Preferentially infect rapidly dividing cells.</li>
            <li>Parvovirus B19 has a particular tropism for erythroid precursor cells.</li>
        </ul>

        <h2>5. Parvovirus B19</h2>
        <h3>A. Important Characteristics</h3>
        <p>Parvovirus B19 is a human pathogen that targets erythroid progenitor cells, especially in the bone marrow.</p>
        <p>It attaches to the <strong>globoside (P antigen)</strong> on susceptible cells. This receptor helps explain its tropism for erythroid cells.</p>

        <h3>B. Transmission</h3>
        <ul>
            <li><strong>Respiratory droplets:</strong> An important route of person-to-person transmission.</li>
            <li><strong>Vertical transmission:</strong> Transmission from an infected pregnant woman to the fetus through the placenta.</li>
            <li><strong>Blood products:</strong> Transmission can occur through contaminated blood or blood products.</li>
        </ul>

        <h2>6. Pathogenesis</h2>
        <ol>
            <li>The virus enters the body, commonly through respiratory secretions.</li>
            <li>It initially replicates in susceptible tissues.</li>
            <li>Viraemia develops, allowing the virus to reach the bone marrow.</li>
            <li>The virus infects erythroid precursor cells through the P antigen receptor.</li>
            <li>Viral replication damages and destroys infected erythroid cells.</li>
            <li>Red blood cell production temporarily decreases.</li>
            <li>In healthy individuals, the bone marrow usually recovers after the infection is controlled.</li>
            <li>In patients with underlying haemolytic disorders or impaired immunity, severe or prolonged anaemia may develop.</li>
        </ol>

        <h2>7. Clinical Manifestations</h2>

        <h3>A. Erythema Infectiosum (Fifth Disease)</h3>
        <p>This is the classic childhood illness caused by Parvovirus B19.</p>
        <p>It is characterized by a distinctive skin rash that develops after the initial viraemic phase.</p>

        <h4>Clinical Features</h4>
        <ul>
            <li>Mild fever.</li>
            <li>Headache and malaise.</li>
            <li>Characteristic bright-red cheeks known as a <strong>slapped-cheek rash</strong>.</li>
            <li>A lacy or reticular rash on the arms, trunk and legs.</li>
            <li>The rash may recur following heat, exercise or sunlight.</li>
        </ul>
        <p>The illness is usually mild and self-limiting in otherwise healthy children.</p>

        <h3>B. Aplastic Crisis</h3>
        <p>Parvovirus B19 can cause a transient aplastic crisis, particularly in individuals with underlying haemolytic disorders.</p>

        <h4>High-Risk Conditions</h4>
        <ul>
            <li>Sickle cell disease.</li>
            <li>Thalassaemia.</li>
            <li>Hereditary spherocytosis.</li>
            <li>Other chronic haemolytic anaemias.</li>
        </ul>

        <h4>Clinical Features</h4>
        <ul>
            <li>Sudden severe anaemia.</li>
            <li>Pallor and fatigue.</li>
            <li>Weakness and dizziness.</li>
            <li>Reticulocytopenia due to temporary suppression of red blood cell production.</li>
        </ul>
        <p>Patients with chronic haemolytic anaemia are particularly vulnerable because their red blood cells are already being destroyed at an increased rate.</p>

        <h3>C. Chronic Pure Red Cell Aplasia</h3>
        <p>In immunocompromised individuals, Parvovirus B19 may persist because the immune system cannot adequately eliminate the infection.</p>
        <p>This may result in chronic suppression of erythropoiesis and persistent anaemia.</p>
        <p>It may occur in:</p>
        <ul>
            <li>Patients with HIV infection.</li>
            <li>Organ transplant recipients.</li>
            <li>Patients receiving immunosuppressive treatment.</li>
        </ul>

        <h3>D. Pregnancy and Fetal Complications</h3>
        <p>Parvovirus B19 infection during pregnancy may cross the placenta and infect fetal erythroid precursor cells.</p>
        <p>Because the fetus has a high requirement for red blood cell production, severe anaemia may develop.</p>
        <p>Possible complications include:</p>
        <ul>
            <li>Fetal anaemia.</li>
            <li>Non-immune hydrops fetalis.</li>
            <li>Fetal heart failure due to severe anaemia.</li>
            <li>Fetal loss in severe cases.</li>
        </ul>
        <p>Parvovirus B19 is not considered a major cause of congenital structural abnormalities.</p>

        <h3>E. Arthropathy</h3>
        <p>Parvovirus B19 can cause acute or persistent joint pain and swelling, particularly in adults.</p>
        <ul>
            <li>Joint pain commonly affects the hands, wrists, knees and ankles.</li>
            <li>It is more frequently symptomatic in adult women.</li>
            <li>It may resemble rheumatoid arthritis.</li>
            <li>Symptoms are usually self-limiting, although they can persist for weeks or occasionally longer.</li>
        </ul>

        <h2>8. Laboratory Diagnosis</h2>

        <h3>A. Serological Testing</h3>
        <ul>
            <li><strong>Parvovirus B19 IgM:</strong> Indicates recent or current infection.</li>
            <li><strong>Parvovirus B19 IgG:</strong> Indicates previous exposure or developing immunity.</li>
        </ul>

        <h3>B. Molecular Testing</h3>
        <ul>
            <li><strong>PCR:</strong> Detects Parvovirus B19 DNA in blood or other appropriate specimens.</li>
            <li>Particularly useful in immunocompromised patients who may not produce detectable antibodies.</li>
            <li>Useful in selected cases of fetal infection and persistent infection.</li>
        </ul>

        <h3>C. Full Blood Count and Reticulocyte Count</h3>
        <ul>
            <li>Haemoglobin may be markedly reduced during aplastic crisis.</li>
            <li>Reticulocyte count is characteristically low.</li>
            <li>Other blood cell lines are often relatively preserved in uncomplicated pure red cell aplasia.</li>
        </ul>

        <h3>D. Bone Marrow Examination</h3>
        <p>In selected cases, bone marrow examination may reveal giant pronormoblasts with characteristic intranuclear inclusions. However, bone marrow examination is not routinely required for diagnosis.</p>

        <h2>9. Treatment</h2>
        <p>Treatment depends on the clinical presentation and the patient's immune status.</p>

        <h3>A. Uncomplicated Erythema Infectiosum</h3>
        <ul>
            <li>Usually requires no specific antiviral treatment.</li>
            <li>Rest and adequate hydration.</li>
            <li>Symptomatic treatment for fever and joint discomfort.</li>
        </ul>

        <h3>B. Aplastic Crisis</h3>
        <ul>
            <li>Hospital assessment and monitoring.</li>
            <li>Blood transfusion when clinically indicated.</li>
            <li>Monitoring of haemoglobin and reticulocyte recovery.</li>
            <li>Supportive management of the underlying haemolytic disorder.</li>
        </ul>

        <h3>C. Persistent Infection</h3>
        <ul>
            <li>Intravenous immunoglobulin (IVIG) may be used in selected patients with persistent Parvovirus B19 infection, particularly those with immunodeficiency.</li>
            <li>Reduction of immunosuppression may be considered where clinically appropriate.</li>
            <li>Monitoring for recurrence may be necessary.</li>
        </ul>

        <h3>D. Pregnancy</h3>
        <ul>
            <li>Maternal assessment and appropriate serological testing.</li>
            <li>Ultrasound monitoring for fetal anaemia and hydrops when indicated.</li>
            <li>Specialist fetal assessment.</li>
            <li>Intrauterine blood transfusion may be required for severe fetal anaemia.</li>
        </ul>

        <h2>10. Prevention and Control</h2>
        <ul>
            <li>Regular handwashing with soap and water.</li>
            <li>Respiratory hygiene and cough etiquette.</li>
            <li>Avoiding close contact with infected individuals when possible.</li>
            <li>Appropriate infection prevention measures in healthcare settings.</li>
            <li>Blood product screening and safety measures according to local policies.</li>
        </ul>
        <p>There is currently no routinely licensed Parvovirus B19 vaccine for general human use.</p>

        <h2>11. Important Differential Diagnoses</h2>
        <ul>
            <li>Rubella, which may also cause a rash in children.</li>
            <li>Measles and other viral exanthems.</li>
            <li>Drug-related skin eruptions.</li>
            <li>Other causes of aplastic crisis and severe anaemia.</li>
            <li>Rheumatoid arthritis and other causes of polyarthritis.</li>
        </ul>

        <h2>12. Important Examination Points</h2>
        <ul>
            <li>Family: Parvoviridae.</li>
            <li>Genome: Single-stranded DNA.</li>
            <li>Structure: Small, non-enveloped, icosahedral virus.</li>
            <li>Important human pathogen: Parvovirus B19.</li>
            <li>Target cells: Erythroid precursor cells.</li>
            <li>Cell receptor: P antigen (globoside).</li>
            <li>Classic disease: Erythema infectiosum (fifth disease).</li>
            <li>Characteristic rash: Slapped-cheek appearance followed by a lacy rash.</li>
            <li>Important complication: Aplastic crisis in patients with chronic haemolytic anaemia.</li>
            <li>Pregnancy complication: Fetal anaemia and hydrops fetalis.</li>
            <li>Laboratory diagnosis: B19-specific IgM and PCR.</li>
            <li>Reticulocyte count is low during aplastic crisis.</li>
            <li>IVIG may be useful in selected persistent infections in immunocompromised patients.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Parvoviruses</h2>

        <h3>1. General Characteristics</h3>
        <ul>
            <li>Family: Parvoviridae.</li>
            <li>Smallest major group of DNA viruses infecting humans.</li>
            <li>Non-enveloped.</li>
            <li>Icosahedral capsid.</li>
            <li>Single-stranded DNA genome.</li>
            <li>Replicate in the nucleus.</li>
            <li>Preferentially infect rapidly dividing cells.</li>
        </ul>

        <h3>2. Important Human Parvovirus</h3>
        <ul>
            <li>Parvovirus B19.</li>
            <li>Targets erythroid precursor cells.</li>
            <li>Uses the P antigen (globoside) as an important cellular receptor.</li>
        </ul>

        <h3>3. Transmission</h3>
        <ul>
            <li>Respiratory droplets.</li>
            <li>Vertical transmission through the placenta.</li>
            <li>Contaminated blood products.</li>
        </ul>

        <h3>4. Major Clinical Manifestations</h3>
        <ul>
            <li><strong>Erythema infectiosum:</strong> Fifth disease with slapped-cheek rash and lacy body rash.</li>
            <li><strong>Aplastic crisis:</strong> Especially in sickle cell disease and other haemolytic anaemias.</li>
            <li><strong>Chronic anaemia:</strong> Particularly in immunocompromised individuals.</li>
            <li><strong>Pregnancy:</strong> Fetal anaemia and hydrops fetalis.</li>
            <li><strong>Arthropathy:</strong> Joint pain and swelling, particularly in adults.</li>
        </ul>

        <h3>5. Laboratory Diagnosis</h3>
        <ul>
            <li>IgM indicates recent infection.</li>
            <li>IgG indicates previous exposure or developing immunity.</li>
            <li>PCR detects viral DNA.</li>
            <li>Full blood count may show anaemia.</li>
            <li>Reticulocyte count is low during aplastic crisis.</li>
            <li>Giant pronormoblasts may be seen in bone marrow in selected cases.</li>
        </ul>

        <h3>6. Treatment</h3>
        <ul>
            <li>Most uncomplicated infections require supportive treatment.</li>
            <li>Blood transfusion may be required in severe aplastic crisis.</li>
            <li>IVIG may be used in selected persistent infections in immunocompromised patients.</li>
            <li>Severe fetal anaemia may require intrauterine transfusion.</li>
        </ul>

        <h3>7. Prevention</h3>
        <ul>
            <li>Hand hygiene.</li>
            <li>Respiratory hygiene.</li>
            <li>Appropriate infection control.</li>
            <li>No routinely licensed vaccine for general human use.</li>
        </ul>

        <h3>8. High-Yield Examination Facts</h3>
        <ul>
            <li>Parvovirus B19 is a single-stranded DNA virus.</li>
            <li>It infects erythroid precursor cells.</li>
            <li>It causes erythema infectiosum (fifth disease).</li>
            <li>Slapped-cheek rash is a classic clinical feature.</li>
            <li>It can cause aplastic crisis in sickle cell disease.</li>
            <li>It can cause fetal anaemia and hydrops fetalis.</li>
            <li>Reticulocytopenia is an important finding in aplastic crisis.</li>
            <li>IgM and PCR are important diagnostic tests.</li>
        </ul>
    `
},

{
    id: "rhabdoviruses-rabies",
    title: "32. Rhabdoviruses and Rabies Virus",

    detail: `
        <h2>1. Introduction and Definition</h2>
        <p>Rhabdoviruses are a group of enveloped viruses belonging to the family <strong>Rhabdoviridae</strong>. They possess a characteristic bullet-shaped or rod-shaped appearance and contain a negative-sense, single-stranded RNA genome.</p>

        <p>The most medically important member is <strong>Rabies virus</strong>, which causes rabies, an acute progressive viral encephalitis transmitted mainly through the bite or saliva of infected mammals.</p>

        <p>Rabies is almost invariably fatal once clinical symptoms develop. However, prompt and appropriate post-exposure prophylaxis can prevent the disease.</p>

        <h2>2. Classification</h2>
        <p>The family Rhabdoviridae contains several genera that infect mammals, fish, insects and plants.</p>

        <h3>Important Genera</h3>
        <ul>
            <li><strong>Lyssavirus:</strong> Includes rabies virus and other rabies-related viruses.</li>
            <li><strong>Vesiculovirus:</strong> Includes vesicular stomatitis virus.</li>
            <li><strong>Ephemerovirus:</strong> Includes viruses associated with bovine ephemeral fever.</li>
            <li><strong>Novirhabdovirus:</strong> Includes important fish pathogens.</li>
        </ul>
        <p>Rabies virus belongs to the genus <strong>Lyssavirus</strong>.</p>

        <h2>3. Structure and Morphology</h2>
        <p>Rabies virus has distinctive morphological and structural features.</p>
        <ul>
            <li><strong>Shape:</strong> Characteristic bullet-shaped virion.</li>
            <li><strong>Envelope:</strong> Present.</li>
            <li><strong>Genome:</strong> Negative-sense, single-stranded RNA.</li>
            <li><strong>Capsid:</strong> Helical nucleocapsid.</li>
            <li><strong>Surface projections:</strong> Glycoprotein spikes on the viral envelope.</li>
            <li><strong>Replication site:</strong> Cytoplasm of infected cells.</li>
        </ul>

        <h3>Important Viral Proteins</h3>
        <ul>
            <li><strong>N protein:</strong> Encapsidates the viral RNA genome.</li>
            <li><strong>P protein:</strong> Participates in viral RNA synthesis and interferes with host antiviral responses.</li>
            <li><strong>M protein:</strong> Helps viral assembly and budding.</li>
            <li><strong>G protein:</strong> Surface glycoprotein responsible for attachment and entry into host cells. It is also an important target of neutralizing antibodies.</li>
            <li><strong>L protein:</strong> Viral RNA-dependent RNA polymerase.</li>
        </ul>

        <h2>4. General Properties</h2>
        <ul>
            <li>Enveloped viruses.</li>
            <li>Negative-sense, single-stranded RNA genome.</li>
            <li>Helical nucleocapsid.</li>
            <li>Characteristic bullet-shaped morphology.</li>
            <li>Replicate in the cytoplasm.</li>
            <li>Contain their own RNA-dependent RNA polymerase.</li>
            <li>Rabies virus has a strong affinity for nervous tissue.</li>
        </ul>

        <h2>5. Rabies Virus</h2>

        <h3>A. Definition</h3>
        <p>Rabies is an acute, progressive viral encephalitis caused by rabies virus and related lyssaviruses. It is a zoonotic disease transmitted mainly through the saliva of infected animals.</p>

        <h3>B. Reservoirs and Epidemiology</h3>
        <p>Different mammals may act as reservoirs of rabies virus.</p>
        <ul>
            <li><strong>Dogs:</strong> The major source of human rabies transmission in many parts of Africa and Asia.</li>
            <li><strong>Bats:</strong> Important reservoirs in several regions of the world.</li>
            <li><strong>Wild carnivores:</strong> Foxes, raccoons, skunks and other mammals may maintain rabies transmission in particular regions.</li>
            <li><strong>Other mammals:</strong> Cats and other infected mammals can transmit the virus through bites.</li>
        </ul>
        <p>Human rabies is preventable through animal vaccination, responsible animal management and prompt post-exposure prophylaxis.</p>

        <h2>6. Transmission</h2>
        <ul>
            <li><strong>Animal bites:</strong> The most common route of transmission.</li>
            <li><strong>Scratches:</strong> Transmission may occur when infected saliva contaminates broken skin.</li>
            <li><strong>Saliva exposure:</strong> Contact of infected saliva with mucous membranes or broken skin can transmit infection.</li>
            <li><strong>Organ transplantation:</strong> Rare transmission has occurred through infected transplanted organs or tissues.</li>
        </ul>
        <p>Rabies is not normally transmitted through casual contact, touching an infected animal or contact with intact skin.</p>

        <h2>7. Pathogenesis</h2>
        <p>Rabies virus enters the body through an infected animal's saliva, usually following a bite.</p>

        <ol>
            <li><strong>Entry:</strong> Virus is introduced into tissue through a bite or other infectious exposure.</li>
            <li><strong>Local replication:</strong> The virus may replicate in muscle or other local tissues near the entry site.</li>
            <li><strong>Neuromuscular entry:</strong> Viral particles interact with receptors associated with peripheral nerves and enter nerve endings.</li>
            <li><strong>Retrograde axonal transport:</strong> The virus travels along peripheral nerves towards the central nervous system.</li>
            <li><strong>Central nervous system infection:</strong> Viral replication in neurons causes encephalitis.</li>
            <li><strong>Centrifugal spread:</strong> The virus spreads from the central nervous system to tissues such as the salivary glands.</li>
            <li><strong>Transmission:</strong> Viral shedding in saliva allows transmission to another host.</li>
        </ol>

        <h3>Incubation Period</h3>
        <p>The incubation period is commonly about 1–3 months, although it varies considerably.</p>
        <p>It may be shorter or longer depending on factors such as:</p>
        <ul>
            <li>Site and severity of the exposure.</li>
            <li>Amount of virus introduced.</li>
            <li>Distance between the exposure site and the central nervous system.</li>
            <li>Innervation of the affected tissue.</li>
        </ul>

        <h2>8. Clinical Manifestations of Rabies</h2>
        <p>Clinical rabies is a progressive neurological illness. The major stages are described below.</p>

        <h3>A. Prodromal Stage</h3>
        <p>This is the initial symptomatic stage.</p>
        <ul>
            <li>Fever.</li>
            <li>Headache.</li>
            <li>Malaise.</li>
            <li>Nausea and vomiting.</li>
            <li>Anxiety and irritability.</li>
            <li>Pain, itching or tingling at the original bite site.</li>
        </ul>

        <h3>B. Acute Neurological Stage</h3>
        <p>Two major clinical forms may occur.</p>

        <h4>1. Furious Rabies (Encephalitic Form)</h4>
        <ul>
            <li>Agitation and hyperactivity.</li>
            <li>Confusion and abnormal behaviour.</li>
            <li>Episodes of intense excitement.</li>
            <li>Hydrophobia.</li>
            <li>Aerophobia.</li>
            <li>Excessive salivation.</li>
            <li>Difficulty swallowing.</li>
            <li>Autonomic dysfunction.</li>
        </ul>

        <h4>2. Paralytic Rabies (Dumb Form)</h4>
        <ul>
            <li>Progressive muscle weakness.</li>
            <li>Flaccid paralysis.</li>
            <li>Weakness that may begin near the exposure site.</li>
            <li>Reduced reflexes.</li>
            <li>Progressive respiratory and neurological impairment.</li>
        </ul>

        <h3>C. Coma and Death</h3>
        <p>As the disease progresses, patients may develop:</p>
        <ul>
            <li>Severe encephalopathy.</li>
            <li>Coma.</li>
            <li>Respiratory failure.</li>
            <li>Cardiovascular instability.</li>
            <li>Death.</li>
        </ul>

        <h2>9. Characteristic Clinical Features</h2>

        <h3>A. Hydrophobia</h3>
        <p>Hydrophobia is a characteristic feature of furious rabies.</p>
        <p>It refers to painful involuntary pharyngeal and inspiratory muscle spasms triggered by attempts to drink water or sometimes by the sight or sound of water.</p>

        <h3>B. Aerophobia</h3>
        <p>Aerophobia refers to painful spasms triggered by air currents or blowing air across the skin.</p>

        <h3>C. Negri Bodies</h3>
        <p>Negri bodies are eosinophilic intracytoplasmic inclusion bodies found in infected neurons.</p>
        <ul>
            <li>Classically described in hippocampal pyramidal neurons.</li>
            <li>Also found in cerebellar Purkinje cells.</li>
            <li>Historically important in rabies diagnosis.</li>
            <li>They are not present in every infected brain and their absence does not exclude rabies.</li>
        </ul>

        <h2>10. Laboratory Diagnosis</h2>
        <p>Laboratory confirmation is important in suspected human rabies. Testing is performed using specialized laboratories and appropriate infection control procedures.</p>

        <h3>A. Ante-mortem Diagnosis</h3>
        <ul>
            <li><strong>Saliva RT-PCR:</strong> Detects rabies viral RNA in saliva. Serial specimens may be required.</li>
            <li><strong>Nuchal skin biopsy:</strong> A skin specimen from the posterior neck may be tested for viral antigen or RNA in nerve endings around hair follicles.</li>
            <li><strong>Serology:</strong> Rabies virus-neutralizing antibodies may be detected in serum or cerebrospinal fluid. Interpretation depends on vaccination history and clinical context.</li>
            <li><strong>CSF examination:</strong> May show inflammatory changes, although findings are not specific.</li>
        </ul>

        <h3>B. Post-mortem Diagnosis</h3>
        <ul>
            <li><strong>Direct fluorescent antibody test:</strong> Detects rabies viral antigen in brain tissue and is an important reference method.</li>
            <li><strong>RT-PCR:</strong> Detects viral RNA in brain tissue.</li>
            <li><strong>Immunohistochemistry:</strong> May demonstrate viral antigen in tissue.</li>
            <li><strong>Histopathology:</strong> May reveal Negri bodies in infected neurons.</li>
        </ul>

        <h2>11. Management of Animal Bites and Post-Exposure Prophylaxis</h2>
        <p><strong>Post-exposure prophylaxis (PEP)</strong> is the emergency preventive treatment given after a possible rabies exposure.</p>
        <p>It must be initiated promptly and should not be delayed while waiting for symptoms or laboratory confirmation in an exposed person.</p>

        <h3>A. Immediate Wound Care</h3>
        <ol>
            <li>Wash and flush the wound thoroughly with soap and running water for approximately 15 minutes.</li>
            <li>Apply an appropriate virucidal antiseptic, such as povidone-iodine, if available.</li>
            <li>Avoid unnecessary wound closure. If closure is required, it should be performed by a clinician after appropriate assessment and infiltration of rabies immunoglobulin when indicated.</li>
            <li>Assess the need for tetanus prevention and antibacterial treatment.</li>
            <li>Seek urgent medical assessment at an appropriate health facility.</li>
        </ol>

        <h3>B. WHO Exposure Categories</h3>
        <table>
            <tr>
                <th>Category</th>
                <th>Exposure</th>
                <th>Recommended response</th>
            </tr>
            <tr>
                <td>Category I</td>
                <td>Touching or feeding animals, or licks on intact skin</td>
                <td>No PEP required if the exposure history is reliable</td>
            </tr>
            <tr>
                <td>Category II</td>
                <td>Nibbling of uncovered skin or minor scratches or abrasions without bleeding</td>
                <td>Wound care and immediate rabies vaccination</td>
            </tr>
            <tr>
                <td>Category III</td>
                <td>Transdermal bites or scratches, saliva contamination of broken skin or mucous membranes, or direct bat exposure</td>
                <td>Wound care, immediate vaccination and rabies immunoglobulin or an approved monoclonal antibody when indicated</td>
            </tr>
        </table>

        <h3>C. Rabies Vaccination</h3>
        <p>Modern rabies vaccines are inactivated vaccines. They stimulate the production of neutralizing antibodies against rabies virus.</p>
        <p>Vaccination schedules vary according to the vaccine, route of administration, previous vaccination status and national guidelines.</p>

        <h3>D. Rabies Immunoglobulin (RIG)</h3>
        <p>Rabies immunoglobulin provides immediate passive antibodies at the site of exposure.</p>
        <ul>
            <li>Indicated for eligible previously unvaccinated individuals with Category III exposure.</li>
            <li>Should be infiltrated into and around all wounds as anatomically feasible.</li>
            <li>It is given in addition to rabies vaccination, not as a replacement for it.</li>
            <li>It should be administered as soon as possible and is generally not recommended beyond seven days after the first rabies vaccine dose.</li>
        </ul>
        <p>Previously vaccinated individuals generally require booster vaccine doses according to guidelines and do not receive rabies immunoglobulin.</p>

        <h2>12. Pre-Exposure Prophylaxis</h2>
        <p>Pre-exposure prophylaxis (PrEP) involves vaccination before a possible rabies exposure.</p>
        <p>It may be recommended for:</p>
        <ul>
            <li>Veterinarians.</li>
            <li>Animal handlers.</li>
            <li>Laboratory workers handling rabies virus.</li>
            <li>People at increased occupational risk.</li>
            <li>Selected travellers visiting areas where rabies is common and access to PEP may be limited.</li>
        </ul>
        <p>PrEP does not eliminate the need for wound care and medical assessment after an exposure. Additional vaccine doses are still required after exposure, but rabies immunoglobulin is generally not required in previously vaccinated individuals.</p>

        <h2>13. Treatment of Clinical Rabies</h2>
        <p>Once clinical rabies develops, there is no reliably effective curative treatment.</p>
        <ul>
            <li>Intensive supportive medical care.</li>
            <li>Management of seizures and agitation.</li>
            <li>Respiratory and cardiovascular support when required.</li>
            <li>Comfort-focused and palliative care where appropriate.</li>
        </ul>
        <p>Survival after symptomatic rabies is exceptionally rare. Prevention through prompt PEP is therefore essential.</p>

        <h2>14. Prevention and Control</h2>
        <ul>
            <li>Mass vaccination of domestic dogs.</li>
            <li>Responsible animal ownership and management.</li>
            <li>Prompt wound washing after animal bites.</li>
            <li>Immediate access to rabies vaccines and immunoglobulin.</li>
            <li>Pre-exposure vaccination for selected high-risk groups.</li>
            <li>Public education on avoiding contact with unfamiliar or potentially rabid animals.</li>
            <li>Surveillance and reporting of suspected animal and human rabies cases.</li>
        </ul>

        <h2>15. Important Examination Points</h2>
        <ul>
            <li>Family: Rhabdoviridae.</li>
            <li>Genus: Lyssavirus.</li>
            <li>Shape: Bullet-shaped.</li>
            <li>Envelope: Present.</li>
            <li>Genome: Negative-sense single-stranded RNA.</li>
            <li>Replication: Cytoplasm.</li>
            <li>Transmission: Mainly through bites from infected mammals.</li>
            <li>Target organ: Central nervous system.</li>
            <li>Characteristic symptom: Hydrophobia.</li>
            <li>Other characteristic feature: Aerophobia.</li>
            <li>Histological finding: Negri bodies.</li>
            <li>Important prevention: Immediate wound washing, vaccination and immunoglobulin when indicated.</li>
            <li>Rabies is almost invariably fatal after clinical symptoms develop.</li>
            <li>Timely PEP can prevent clinical rabies.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Rhabdoviruses and Rabies Virus</h2>

        <h3>1. General Characteristics</h3>
        <ul>
            <li>Family: Rhabdoviridae.</li>
            <li>Genus: Lyssavirus.</li>
            <li>Enveloped virus.</li>
            <li>Bullet-shaped morphology.</li>
            <li>Negative-sense single-stranded RNA.</li>
            <li>Helical nucleocapsid.</li>
            <li>Replication occurs in the cytoplasm.</li>
        </ul>

        <h3>2. Transmission</h3>
        <ul>
            <li>Primarily through bites from infected animals.</li>
            <li>Infectious saliva contaminating broken skin.</li>
            <li>Saliva contacting mucous membranes.</li>
            <li>Dogs are the major source of human rabies transmission in many parts of Africa and Asia.</li>
            <li>Bats are important reservoirs in several regions.</li>
        </ul>

        <h3>3. Pathogenesis</h3>
        <ul>
            <li>Virus enters through infected saliva.</li>
            <li>May replicate locally in muscle tissue.</li>
            <li>Enters peripheral nerves.</li>
            <li>Travels by retrograde axonal transport.</li>
            <li>Infects the central nervous system.</li>
            <li>May spread to salivary glands.</li>
        </ul>

        <h3>4. Clinical Manifestations</h3>
        <ul>
            <li><strong>Prodromal stage:</strong> Fever, headache, malaise and abnormal sensations at the bite site.</li>
            <li><strong>Furious rabies:</strong> Agitation, hydrophobia, aerophobia and excessive salivation.</li>
            <li><strong>Paralytic rabies:</strong> Progressive flaccid paralysis.</li>
            <li><strong>Late stage:</strong> Coma, respiratory failure and death.</li>
        </ul>

        <h3>5. Important Diagnostic Features</h3>
        <ul>
            <li>Saliva RT-PCR.</li>
            <li>Nuchal skin biopsy.</li>
            <li>Rabies virus-neutralizing antibodies.</li>
            <li>Direct fluorescent antibody testing of brain tissue after death.</li>
            <li>Negri bodies are eosinophilic intracytoplasmic inclusions in neurons.</li>
        </ul>

        <h3>6. Post-Exposure Prophylaxis</h3>
        <ul>
            <li>Wash wounds with soap and running water for approximately 15 minutes.</li>
            <li>Apply an appropriate antiseptic.</li>
            <li>Seek urgent medical assessment.</li>
            <li>Category I: No PEP if exposure history is reliable.</li>
            <li>Category II: Wound care and rabies vaccination.</li>
            <li>Category III: Wound care, vaccination and rabies immunoglobulin or an approved monoclonal antibody when indicated.</li>
        </ul>

        <h3>7. Pre-Exposure Prophylaxis</h3>
        <ul>
            <li>Recommended for selected high-risk individuals.</li>
            <li>Examples include veterinarians, animal handlers and laboratory workers.</li>
            <li>Previously vaccinated people still require post-exposure assessment and booster vaccination after exposure.</li>
            <li>Rabies immunoglobulin is generally not required in previously vaccinated individuals.</li>
        </ul>

        <h3>8. Treatment and Prevention</h3>
        <ul>
            <li>No reliably effective curative treatment after clinical rabies develops.</li>
            <li>Intensive supportive and palliative care may be provided.</li>
            <li>Vaccination of dogs is essential for controlling transmission.</li>
            <li>Prompt PEP prevents disease after exposure.</li>
        </ul>

        <h3>9. High-Yield Examination Facts</h3>
        <ul>
            <li>Rabies virus belongs to Rhabdoviridae.</li>
            <li>Genus: Lyssavirus.</li>
            <li>Bullet-shaped, enveloped virus.</li>
            <li>Negative-sense RNA genome.</li>
            <li>Replication occurs in the cytoplasm.</li>
            <li>Hydrophobia is a characteristic feature of furious rabies.</li>
            <li>Negri bodies are intracytoplasmic neuronal inclusions.</li>
            <li>Rabies travels to the CNS through peripheral nerves.</li>
            <li>Immediate wound washing is essential after possible exposure.</li>
            <li>Category III exposure requires vaccine and rabies immunoglobulin or an approved monoclonal antibody when indicated.</li>
            <li>Clinical rabies is almost invariably fatal.</li>
        </ul>
    `
},

{
    id: "filoviruses",
    title: "33. Filoviruses (Ebola and Marburg Viruses)",

    detail: `
        <h2>1. Introduction and Definition</h2>
        <p>Filoviruses are enveloped, negative-sense, single-stranded RNA viruses belonging to the family <strong>Filoviridae</strong>. They are responsible for severe viral haemorrhagic fevers in humans and other primates.</p>

        <p>The two medically important groups are Ebola viruses and Marburg viruses. These infections can cause severe systemic illness, bleeding abnormalities, shock and multiorgan dysfunction.</p>

        <h2>2. Classification</h2>
        <p>The family Filoviridae contains several genera, including:</p>
        <ul>
            <li><strong>Ebolavirus:</strong> Includes Ebola virus species such as Zaire ebolavirus, Sudan virus and Bundibugyo virus.</li>
            <li><strong>Marburgvirus:</strong> Includes Marburg virus and Ravn virus.</li>
            <li><strong>Cuevavirus:</strong> Includes viruses identified in bats.</li>
            <li><strong>Striavirus:</strong> Includes recently classified filoviruses.</li>
            <li><strong>Thamnovirus:</strong> Another recognized filovirus genus.</li>
        </ul>

        <h3>Important Human Pathogens</h3>
        <ul>
            <li>Ebola virus (EBOV), particularly Zaire ebolavirus.</li>
            <li>Sudan virus.</li>
            <li>Bundibugyo virus.</li>
            <li>Marburg virus (MARV).</li>
            <li>Ravn virus.</li>
        </ul>
        <p>Not every filovirus is known to cause human disease.</p>

        <h2>3. Structure and Morphology</h2>
        <p>Filoviruses have distinctive filamentous structures, giving the family its name.</p>
        <ul>
            <li><strong>Shape:</strong> Long, filamentous, sometimes branched or looped particles.</li>
            <li><strong>Envelope:</strong> Present, derived from host cell membranes.</li>
            <li><strong>Genome:</strong> Negative-sense single-stranded RNA.</li>
            <li><strong>Nucleocapsid:</strong> Helical.</li>
            <li><strong>Replication site:</strong> Cytoplasm.</li>
            <li><strong>Surface glycoprotein:</strong> Important for attachment and entry into host cells.</li>
        </ul>

        <h2>4. Viral Genome and Proteins</h2>
        <p>Filoviruses possess a non-segmented, negative-sense RNA genome. Their genome encodes several structural and functional proteins.</p>

        <ul>
            <li><strong>NP (nucleoprotein):</strong> Encapsidates the viral RNA.</li>
            <li><strong>VP35:</strong> Participates in viral RNA synthesis and suppresses host interferon responses.</li>
            <li><strong>VP40:</strong> Matrix protein involved in viral assembly and budding.</li>
            <li><strong>GP (glycoprotein):</strong> Mediates attachment and entry into host cells and is an important target of neutralizing antibodies.</li>
            <li><strong>VP30:</strong> Supports viral transcription.</li>
            <li><strong>VP24:</strong> Contributes to viral assembly and interferes with interferon signalling.</li>
            <li><strong>L protein:</strong> RNA-dependent RNA polymerase responsible for viral RNA synthesis.</li>
        </ul>

        <h2>5. General Properties</h2>
        <ul>
            <li>Enveloped viruses.</li>
            <li>Filamentous morphology.</li>
            <li>Negative-sense single-stranded RNA genome.</li>
            <li>Non-segmented genome.</li>
            <li>Helical nucleocapsid.</li>
            <li>Replication occurs in the cytoplasm.</li>
            <li>Can cause severe viral haemorrhagic fever.</li>
            <li>Some members are associated with high case-fatality rates.</li>
        </ul>

        <h2>6. Reservoirs and Epidemiology</h2>
        <p>Fruit bats are considered important natural reservoirs for filoviruses, particularly Marburg virus and some Ebola viruses. The precise reservoir ecology of all filovirus species is not completely understood.</p>

        <h3>Transmission to Humans</h3>
        <ul>
            <li>Direct contact with infected wildlife, including bats and non-human primates.</li>
            <li>Contact with blood, secretions and other body fluids of infected individuals.</li>
            <li>Contact with contaminated materials such as needles, bedding and medical equipment.</li>
            <li>Exposure during unsafe burial practices involving the bodies of infected individuals.</li>
        </ul>

        <p>Human-to-human transmission occurs mainly through direct contact with infectious body fluids or contaminated materials. Ebola and Marburg viruses are not generally spread through ordinary casual contact or through the air like common respiratory viruses.</p>

        <h2>7. Pathogenesis</h2>
        <p>Filoviruses cause severe systemic infection through viral replication, immune dysregulation and damage to vascular and other organ systems.</p>

        <ol>
            <li><strong>Entry:</strong> Virus enters through broken skin or mucous membranes following exposure to infected body fluids.</li>
            <li><strong>Initial infection:</strong> Monocytes, macrophages and dendritic cells are among the early target cells.</li>
            <li><strong>Viral replication:</strong> Extensive viral replication occurs in infected tissues.</li>
            <li><strong>Immune suppression:</strong> Viral proteins interfere with innate immune responses, including interferon signalling.</li>
            <li><strong>Inflammatory response:</strong> Dysregulated inflammatory responses contribute to tissue injury.</li>
            <li><strong>Endothelial and vascular dysfunction:</strong> Vascular leakage and coagulation abnormalities may develop.</li>
            <li><strong>Multiorgan involvement:</strong> Severe disease may result in shock and failure of multiple organs.</li>
        </ol>

        <h2>8. Clinical Manifestations</h2>
        <p>The incubation period is generally 2–21 days.</p>

        <h3>A. Early Symptoms</h3>
        <ul>
            <li>Sudden onset of fever.</li>
            <li>Severe headache.</li>
            <li>Muscle and joint pains.</li>
            <li>Marked weakness and fatigue.</li>
            <li>Sore throat.</li>
        </ul>

        <h3>B. Gastrointestinal Symptoms</h3>
        <ul>
            <li>Nausea and vomiting.</li>
            <li>Severe diarrhoea.</li>
            <li>Abdominal pain.</li>
            <li>Loss of appetite.</li>
        </ul>

        <h3>C. Severe Disease</h3>
        <ul>
            <li>Dehydration.</li>
            <li>Electrolyte disturbances.</li>
            <li>Bleeding manifestations in some patients.</li>
            <li>Coagulation abnormalities.</li>
            <li>Hypotension and shock.</li>
            <li>Hepatic and renal dysfunction.</li>
            <li>Multiorgan failure.</li>
        </ul>

        <p><strong>Important:</strong> Despite the term viral haemorrhagic fever, visible bleeding does not occur in every patient. Gastrointestinal illness, dehydration and shock are important causes of severe disease.</p>

        <h2>9. Laboratory Diagnosis</h2>
        <p>Suspected filovirus infection requires urgent assessment and testing in an appropriately equipped reference laboratory. Strict infection prevention and control procedures are essential.</p>

        <h3>A. Molecular Diagnosis</h3>
        <ul>
            <li><strong>RT-PCR:</strong> Detects viral RNA and is a key method for diagnosing acute infection.</li>
            <li><strong>Real-time RT-PCR:</strong> Commonly used for rapid molecular detection.</li>
        </ul>

        <h3>B. Antigen Detection</h3>
        <ul>
            <li>Antigen detection assays may identify viral proteins in blood or other suitable specimens.</li>
            <li>Some rapid diagnostic tests may be used in specific settings, but confirmatory testing is important.</li>
        </ul>

        <h3>C. Serology</h3>
        <ul>
            <li>IgM antibodies may indicate recent infection.</li>
            <li>IgG antibodies may indicate previous infection or an evolving immune response.</li>
            <li>Antibody testing is interpreted according to the stage of illness and clinical context.</li>
        </ul>

        <h3>D. Other Laboratory Findings</h3>
        <ul>
            <li>Thrombocytopenia.</li>
            <li>Elevated liver enzymes.</li>
            <li>Electrolyte abnormalities.</li>
            <li>Evidence of renal dysfunction.</li>
            <li>Coagulation abnormalities.</li>
        </ul>

        <h2>10. Differential Diagnosis</h2>
        <p>Filovirus infection may resemble several other infectious diseases, especially during the early stages.</p>
        <ul>
            <li>Malaria.</li>
            <li>Typhoid fever.</li>
            <li>Severe bacterial sepsis.</li>
            <li>Lassa fever.</li>
            <li>Yellow fever.</li>
            <li>Dengue fever.</li>
            <li>Other viral haemorrhagic fevers.</li>
        </ul>
        <p>In regions where malaria and other febrile illnesses are common, clinical assessment and appropriate testing are essential. A possible filovirus exposure must not be overlooked.</p>

        <h2>11. Treatment and Management</h2>
        <p>Early supportive treatment significantly improves the chance of survival.</p>

        <h3>A. Supportive Care</h3>
        <ul>
            <li>Careful fluid and electrolyte replacement.</li>
            <li>Management of shock and hypotension.</li>
            <li>Oxygen therapy and respiratory support when necessary.</li>
            <li>Management of pain, fever, nausea and vomiting.</li>
            <li>Monitoring and management of renal and hepatic complications.</li>
            <li>Blood products when clinically indicated.</li>
            <li>Management of secondary infections and other complications.</li>
        </ul>

        <h3>B. Specific Treatment for Ebola</h3>
        <p>For eligible patients with disease caused by <strong>Zaire ebolavirus</strong>, approved monoclonal antibody treatments include:</p>
        <ul>
            <li><strong>Inmazeb:</strong> A combination of three monoclonal antibodies.</li>
            <li><strong>Ebanga:</strong> A monoclonal antibody treatment.</li>
        </ul>
        <p>These treatments are specific to Zaire ebolavirus and should not be assumed to be effective against every Ebola virus species or Marburg virus.</p>

        <h3>C. Marburg Virus Treatment</h3>
        <p>There is no established, specifically approved antiviral treatment for Marburg virus disease. Management relies mainly on intensive supportive care and appropriate clinical monitoring.</p>

        <h2>12. Prevention and Control</h2>
        <ul>
            <li>Early identification and isolation of suspected cases.</li>
            <li>Strict infection prevention and control in healthcare facilities.</li>
            <li>Appropriate personal protective equipment for healthcare workers.</li>
            <li>Safe handling and disposal of contaminated materials.</li>
            <li>Safe and dignified burial practices.</li>
            <li>Contact tracing and monitoring.</li>
            <li>Community education and risk communication.</li>
            <li>Avoidance of contact with infected wildlife and their body fluids.</li>
        </ul>

        <h3>Vaccination</h3>
        <p>A vaccine is available for prevention of disease caused by Zaire ebolavirus in certain settings. It is used in outbreak response and other approved public health programmes.</p>
        <p>This vaccine should not be assumed to protect against all Ebola virus species or Marburg virus. There is currently no widely licensed vaccine for Marburg virus disease.</p>

        <h2>13. Ebola Virus versus Marburg Virus</h2>
        <table>
            <tr>
                <th>Feature</th>
                <th>Ebola Virus</th>
                <th>Marburg Virus</th>
            </tr>
            <tr>
                <td>Family</td>
                <td>Filoviridae</td>
                <td>Filoviridae</td>
            </tr>
            <tr>
                <td>Genus</td>
                <td>Ebolavirus</td>
                <td>Marburgvirus</td>
            </tr>
            <tr>
                <td>Genome</td>
                <td>Negative-sense ssRNA</td>
                <td>Negative-sense ssRNA</td>
            </tr>
            <tr>
                <td>Morphology</td>
                <td>Filamentous</td>
                <td>Filamentous</td>
            </tr>
            <tr>
                <td>Disease</td>
                <td>Ebola virus disease</td>
                <td>Marburg virus disease</td>
            </tr>
            <tr>
                <td>Transmission</td>
                <td>Contact with infected body fluids</td>
                <td>Contact with infected body fluids</td>
            </tr>
            <tr>
                <td>Specific treatment</td>
                <td>Approved monoclonal antibodies for eligible Zaire ebolavirus cases</td>
                <td>No established specifically approved antiviral treatment</td>
            </tr>
        </table>

        <h2>14. Important Examination Points</h2>
        <ul>
            <li>Family: Filoviridae.</li>
            <li>Important genera: Ebolavirus and Marburgvirus.</li>
            <li>Shape: Filamentous.</li>
            <li>Envelope: Present.</li>
            <li>Genome: Negative-sense, single-stranded, non-segmented RNA.</li>
            <li>Replication: Cytoplasm.</li>
            <li>Important reservoirs: Fruit bats are implicated in the ecology of important filoviruses.</li>
            <li>Transmission: Direct contact with infected body fluids.</li>
            <li>Incubation period: 2–21 days.</li>
            <li>Major complications: Shock, coagulation abnormalities and multiorgan failure.</li>
            <li>Diagnosis: RT-PCR is a key method.</li>
            <li>Treatment: Supportive care; specific monoclonal antibodies are available for eligible Zaire ebolavirus cases.</li>
            <li>Prevention: Isolation, infection control, contact tracing and safe burial practices.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Filoviruses</h2>

        <h3>1. General Characteristics</h3>
        <ul>
            <li>Family: Filoviridae.</li>
            <li>Important genera: Ebolavirus and Marburgvirus.</li>
            <li>Filamentous morphology.</li>
            <li>Enveloped viruses.</li>
            <li>Negative-sense single-stranded RNA.</li>
            <li>Non-segmented genome.</li>
            <li>Helical nucleocapsid.</li>
            <li>Replication occurs in the cytoplasm.</li>
        </ul>

        <h3>2. Important Members</h3>
        <ul>
            <li>Ebola virus.</li>
            <li>Sudan virus.</li>
            <li>Bundibugyo virus.</li>
            <li>Marburg virus.</li>
            <li>Ravn virus.</li>
        </ul>

        <h3>3. Transmission</h3>
        <ul>
            <li>Exposure to infected wildlife.</li>
            <li>Direct contact with infected blood and body fluids.</li>
            <li>Contaminated medical equipment and materials.</li>
            <li>Unsafe burial practices.</li>
            <li>Fruit bats are important natural reservoirs for some filoviruses.</li>
        </ul>

        <h3>4. Pathogenesis</h3>
        <ul>
            <li>Entry through broken skin or mucous membranes.</li>
            <li>Early infection of monocytes, macrophages and dendritic cells.</li>
            <li>Extensive viral replication.</li>
            <li>Suppression of innate antiviral responses.</li>
            <li>Inflammatory dysregulation and vascular dysfunction.</li>
            <li>Shock and multiorgan failure in severe cases.</li>
        </ul>

        <h3>5. Clinical Manifestations</h3>
        <ul>
            <li>Incubation: 2–21 days.</li>
            <li>Fever and severe headache.</li>
            <li>Muscle pains and weakness.</li>
            <li>Vomiting and severe diarrhoea.</li>
            <li>Bleeding may occur but is not present in every patient.</li>
            <li>Shock and multiorgan failure in severe disease.</li>
        </ul>

        <h3>6. Laboratory Diagnosis</h3>
        <ul>
            <li>RT-PCR: Key method for detecting viral RNA.</li>
            <li>Antigen detection assays.</li>
            <li>IgM and IgG antibody testing.</li>
            <li>Thrombocytopenia and elevated liver enzymes may occur.</li>
        </ul>

        <h3>7. Treatment</h3>
        <ul>
            <li>Early supportive care.</li>
            <li>Fluid and electrolyte replacement.</li>
            <li>Management of shock and organ complications.</li>
            <li>Inmazeb and Ebanga are approved treatments for eligible Zaire ebolavirus cases.</li>
            <li>No established specifically approved antiviral treatment for Marburg virus disease.</li>
        </ul>

        <h3>8. Prevention</h3>
        <ul>
            <li>Early identification and isolation.</li>
            <li>Personal protective equipment.</li>
            <li>Contact tracing.</li>
            <li>Safe burial practices.</li>
            <li>Community education.</li>
            <li>Vaccination against Zaire ebolavirus in appropriate settings.</li>
        </ul>

        <h3>9. High-Yield Examination Facts</h3>
        <ul>
            <li>Filoviruses are filamentous, enveloped RNA viruses.</li>
            <li>Ebola and Marburg viruses belong to Filoviridae.</li>
            <li>Their genome is negative-sense, single-stranded and non-segmented.</li>
            <li>Replication occurs in the cytoplasm.</li>
            <li>Fruit bats are important reservoirs for some filoviruses.</li>
            <li>Transmission occurs mainly through direct contact with infectious body fluids.</li>
            <li>Incubation period is 2–21 days.</li>
            <li>RT-PCR is a key diagnostic method.</li>
            <li>Severe disease may cause shock and multiorgan failure.</li>
            <li>Approved monoclonal antibodies are available for eligible Zaire ebolavirus cases.</li>
        </ul>
    `
},

{
    id: "arenaviruses",
    title: "34. Arenaviruses and Lassa Fever",

    detail: `
        <h2>1. Introduction and Definition</h2>
        <p>Arenaviruses are enveloped RNA viruses belonging to the family <strong>Arenaviridae</strong>. They are primarily associated with rodents and may cause severe human diseases, including viral haemorrhagic fevers and neurological infections.</p>

        <p>The name Arenavirus comes from the Latin word <em>arena</em>, meaning sand, referring to the sandy appearance of some viral particles under electron microscopy due to incorporated host-cell ribosomes.</p>

        <p>The most medically important arenavirus in Africa is <strong>Lassa virus</strong>, which causes Lassa fever.</p>

        <h2>2. Classification</h2>
        <p>The family Arenaviridae contains several genera, including:</p>
        <ul>
            <li><strong>Mammarenavirus:</strong> Includes arenaviruses that infect mammals and cause important human diseases.</li>
            <li><strong>Reptarenavirus:</strong> Associated mainly with reptiles, particularly snakes.</li>
            <li><strong>Hartmanivirus:</strong> Includes viruses associated with reptiles.</li>
            <li><strong>Antennavirus:</strong> Includes viruses identified in fish.</li>
        </ul>

        <h3>Important Human Pathogenic Arenaviruses</h3>
        <ul>
            <li><strong>Lassa virus:</strong> Causes Lassa fever, particularly in West Africa.</li>
            <li><strong>Junin virus:</strong> Causes Argentine haemorrhagic fever.</li>
            <li><strong>Machupo virus:</strong> Causes Bolivian haemorrhagic fever.</li>
            <li><strong>Guanarito virus:</strong> Causes Venezuelan haemorrhagic fever.</li>
            <li><strong>Sabia virus:</strong> Associated with Brazilian haemorrhagic fever.</li>
            <li><strong>LCMV:</strong> Lymphocytic choriomeningitis virus, which can cause meningitis and congenital infection.</li>
        </ul>

        <h2>3. Structure and Morphology</h2>
        <ul>
            <li><strong>Shape:</strong> Generally spherical or pleomorphic.</li>
            <li><strong>Envelope:</strong> Present.</li>
            <li><strong>Genome:</strong> Ambisense, single-stranded RNA.</li>
            <li><strong>Capsid:</strong> Helical nucleocapsid.</li>
            <li><strong>Size:</strong> Approximately 50–300 nm, depending on the virus and particle.</li>
            <li><strong>Special feature:</strong> Viral particles may contain host-cell ribosomes, producing a sandy appearance.</li>
            <li><strong>Replication site:</strong> Cytoplasm.</li>
        </ul>

        <h2>4. Genome Organization</h2>
        <p>Arenaviruses have a bi-segmented RNA genome consisting of:</p>
        <ul>
            <li><strong>L segment:</strong> Encodes the viral RNA-dependent RNA polymerase and Z matrix protein.</li>
            <li><strong>S segment:</strong> Encodes the nucleoprotein and glycoprotein precursor.</li>
        </ul>

        <p>The genome uses an <strong>ambisense coding strategy</strong>, meaning that genes are encoded in opposite orientations on different portions of the RNA segments.</p>

        <h2>5. Important Viral Proteins</h2>
        <ul>
            <li><strong>Glycoproteins:</strong> Mediate attachment and entry into host cells.</li>
            <li><strong>Nucleoprotein:</strong> Binds and protects viral RNA.</li>
            <li><strong>L protein:</strong> Functions as the viral RNA-dependent RNA polymerase.</li>
            <li><strong>Z protein:</strong> Matrix protein involved in viral assembly and budding.</li>
        </ul>

        <h2>6. General Properties</h2>
        <ul>
            <li>Enveloped viruses.</li>
            <li>Generally spherical or pleomorphic.</li>
            <li>Bi-segmented RNA genome.</li>
            <li>Ambisense genome organization.</li>
            <li>Contain host-cell ribosomes within viral particles.</li>
            <li>Replicate in the cytoplasm.</li>
            <li>Many are maintained in rodent reservoirs.</li>
        </ul>

        <h2>7. Transmission and Epidemiology</h2>
        <p>Most medically important arenaviruses are maintained in specific rodent populations. Humans become infected through exposure to infected rodents or their excretions.</p>

        <h3>Routes of Transmission</h3>
        <ul>
            <li><strong>Inhalation:</strong> Breathing in dust contaminated with infected rodent urine, faeces or saliva.</li>
            <li><strong>Food contamination:</strong> Eating food contaminated by infected rodents.</li>
            <li><strong>Direct contact:</strong> Contact of infected rodent excretions with broken skin or mucous membranes.</li>
            <li><strong>Human-to-human transmission:</strong> Certain arenaviruses, especially Lassa virus, may spread through direct contact with infected blood, secretions and other body fluids.</li>
            <li><strong>Healthcare-associated transmission:</strong> May occur through unsafe medical procedures or contaminated equipment.</li>
        </ul>

        <h2>8. Lassa Fever</h2>

        <h3>A. Definition</h3>
        <p>Lassa fever is an acute viral haemorrhagic illness caused by Lassa virus, a member of the family Arenaviridae.</p>

        <h3>B. Geographic Distribution</h3>
        <p>Lassa fever is endemic in parts of West Africa, particularly Nigeria, Sierra Leone, Liberia and Guinea. Cases may also occur in travellers returning from endemic areas.</p>

        <h3>C. Reservoir</h3>
        <p>The principal reservoir is the multimammate rat, particularly <strong>Mastomys natalensis</strong>.</p>
        <p>These rodents may shed the virus in urine and faeces, contaminating food and the household environment.</p>

        <h2>9. Pathogenesis of Lassa Fever</h2>
        <ol>
            <li><strong>Entry:</strong> Virus enters through inhalation, ingestion or contact with contaminated material.</li>
            <li><strong>Initial infection:</strong> The virus infects susceptible cells, including antigen-presenting cells.</li>
            <li><strong>Viral replication:</strong> Replication occurs in the cytoplasm.</li>
            <li><strong>Immune response disruption:</strong> Lassa virus interferes with effective innate immune responses, including interferon signalling.</li>
            <li><strong>Systemic spread:</strong> The virus spreads to multiple organs and tissues.</li>
            <li><strong>Vascular and organ dysfunction:</strong> Severe disease may involve endothelial dysfunction, fluid imbalance and impaired organ function.</li>
            <li><strong>Severe complications:</strong> Shock, bleeding abnormalities and multiorgan failure may develop.</li>
        </ol>

        <h2>10. Clinical Manifestations</h2>
        <p>The incubation period of Lassa fever is generally 2–21 days.</p>

        <h3>A. Mild or Early Disease</h3>
        <ul>
            <li>Fever.</li>
            <li>General weakness.</li>
            <li>Malaise.</li>
            <li>Headache.</li>
            <li>Muscle pain.</li>
            <li>Sore throat.</li>
            <li>Cough.</li>
        </ul>

        <h3>B. Moderate Disease</h3>
        <ul>
            <li>Chest pain.</li>
            <li>Abdominal pain.</li>
            <li>Nausea and vomiting.</li>
            <li>Diarrhoea.</li>
            <li>Facial swelling.</li>
            <li>Conjunctival redness.</li>
        </ul>

        <h3>C. Severe Disease</h3>
        <ul>
            <li>Bleeding from mucosal surfaces in some patients.</li>
            <li>Hypotension.</li>
            <li>Shock.</li>
            <li>Respiratory distress.</li>
            <li>Encephalopathy.</li>
            <li>Seizures.</li>
            <li>Multiorgan failure.</li>
        </ul>

        <p>Many infections are mild or asymptomatic, while a smaller proportion develop severe disease.</p>

        <h2>11. Important Complications</h2>

        <h3>A. Sensorineural Hearing Loss</h3>
        <p>Sensorineural hearing loss is an important complication of Lassa fever.</p>
        <ul>
            <li>May occur during acute illness or after recovery.</li>
            <li>Can be unilateral or bilateral.</li>
            <li>May be permanent.</li>
        </ul>

        <h3>B. Pregnancy Complications</h3>
        <ul>
            <li>Severe maternal illness.</li>
            <li>Fetal loss, particularly in advanced pregnancy.</li>
            <li>Increased maternal and fetal risk in severe disease.</li>
        </ul>

        <h3>C. Other Complications</h3>
        <ul>
            <li>Shock.</li>
            <li>Hepatitis.</li>
            <li>Renal impairment.</li>
            <li>Neurological complications.</li>
            <li>Multiorgan failure.</li>
        </ul>

        <h2>12. Laboratory Diagnosis</h2>
        <p>Diagnosis requires appropriate laboratory testing in facilities equipped to handle high-consequence infectious specimens.</p>

        <h3>A. Molecular Diagnosis</h3>
        <ul>
            <li><strong>RT-PCR:</strong> Detects Lassa viral RNA and is an important method for confirming acute infection.</li>
        </ul>

        <h3>B. Antigen Detection</h3>
        <ul>
            <li>Detection of viral antigens in blood or other suitable specimens.</li>
        </ul>

        <h3>C. Serology</h3>
        <ul>
            <li>Detection of Lassa virus-specific IgM antibodies.</li>
            <li>Detection of IgG antibodies, interpreted in relation to the clinical stage.</li>
        </ul>

        <h3>D. Other Laboratory Findings</h3>
        <ul>
            <li>Elevated liver enzymes.</li>
            <li>Thrombocytopenia in some patients.</li>
            <li>Proteinuria.</li>
            <li>Electrolyte abnormalities.</li>
        </ul>

        <h2>13. Treatment and Management</h2>

        <h3>A. Supportive Treatment</h3>
        <ul>
            <li>Careful fluid and electrolyte management.</li>
            <li>Management of shock.</li>
            <li>Oxygen and respiratory support when necessary.</li>
            <li>Management of renal and hepatic complications.</li>
            <li>Monitoring for bleeding and neurological complications.</li>
            <li>Appropriate nutritional and general supportive care.</li>
        </ul>

        <h3>B. Ribavirin</h3>
        <p>Ribavirin has historically been used in the treatment of Lassa fever, particularly when given early in the illness.</p>
        <p>However, the quality of evidence supporting its effectiveness is uncertain, and its role remains under review. Treatment decisions should follow current specialist and public health guidance.</p>

        <h2>14. Prevention and Control</h2>
        <ul>
            <li>Rodent control in homes and communities.</li>
            <li>Safe storage of food in rodent-proof containers.</li>
            <li>Proper disposal of household waste.</li>
            <li>Maintaining clean living environments.</li>
            <li>Avoiding contact with rodents and their excretions.</li>
            <li>Early identification and isolation of suspected cases.</li>
            <li>Use of appropriate personal protective equipment by healthcare workers.</li>
            <li>Safe handling of blood and other body fluids.</li>
            <li>Contact tracing and community health education.</li>
        </ul>

        <p>There is currently no widely licensed vaccine for routine prevention of Lassa fever.</p>

        <h2>15. Other Important Arenavirus Diseases</h2>

        <h3>A. Argentine Haemorrhagic Fever</h3>
        <ul>
            <li>Caused by Junin virus.</li>
            <li>Reservoir: Rodents.</li>
            <li>Occurs mainly in Argentina.</li>
            <li>May cause fever, bleeding and neurological manifestations.</li>
            <li>A vaccine is available for use in eligible populations in Argentina.</li>
        </ul>

        <h3>B. Bolivian Haemorrhagic Fever</h3>
        <ul>
            <li>Caused by Machupo virus.</li>
            <li>Associated with rodents.</li>
            <li>Occurs in Bolivia.</li>
            <li>Can cause severe haemorrhagic disease.</li>
        </ul>

        <h3>C. Lymphocytic Choriomeningitis</h3>
        <ul>
            <li>Caused by lymphocytic choriomeningitis virus (LCMV).</li>
            <li>Associated mainly with house mice.</li>
            <li>May cause aseptic meningitis.</li>
            <li>Infection during pregnancy can cause congenital abnormalities, including hydrocephalus and chorioretinitis.</li>
        </ul>

        <h2>16. Important Examination Points</h2>
        <ul>
            <li>Family: Arenaviridae.</li>
            <li>Important genus: Mammarenavirus.</li>
            <li>Shape: Generally spherical or pleomorphic.</li>
            <li>Envelope: Present.</li>
            <li>Genome: Bi-segmented ambisense RNA.</li>
            <li>Replication: Cytoplasm.</li>
            <li>Special feature: Host ribosomes may produce a sandy appearance.</li>
            <li>Major African pathogen: Lassa virus.</li>
            <li>Lassa fever reservoir: Mastomys natalensis.</li>
            <li>Transmission: Rodent excretions and, for Lassa virus, infectious human body fluids.</li>
            <li>Incubation period: 2–21 days.</li>
            <li>Important complication: Sensorineural hearing loss.</li>
            <li>Diagnosis: RT-PCR.</li>
            <li>Ribavirin has historically been used, but evidence of benefit remains uncertain.</li>
            <li>No widely licensed Lassa fever vaccine is currently available.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Arenaviruses and Lassa Fever</h2>

        <h3>1. General Characteristics</h3>
        <ul>
            <li>Family: Arenaviridae.</li>
            <li>Enveloped viruses.</li>
            <li>Generally spherical or pleomorphic.</li>
            <li>Bi-segmented RNA genome.</li>
            <li>Ambisense genome organization.</li>
            <li>Replication occurs in the cytoplasm.</li>
            <li>Host ribosomes give some particles a sandy appearance.</li>
        </ul>

        <h3>2. Important Members</h3>
        <ul>
            <li>Lassa virus: Lassa fever.</li>
            <li>Junin virus: Argentine haemorrhagic fever.</li>
            <li>Machupo virus: Bolivian haemorrhagic fever.</li>
            <li>Guanarito virus: Venezuelan haemorrhagic fever.</li>
            <li>Sabia virus: Brazilian haemorrhagic fever.</li>
            <li>LCMV: Lymphocytic choriomeningitis.</li>
        </ul>

        <h3>3. Lassa Fever</h3>
        <ul>
            <li>Caused by Lassa virus.</li>
            <li>Endemic in parts of West Africa.</li>
            <li>Reservoir: Mastomys natalensis.</li>
            <li>Incubation period: 2–21 days.</li>
            <li>Transmission through contaminated food, inhalation of contaminated dust and contact with infectious body fluids.</li>
        </ul>

        <h3>4. Clinical Manifestations</h3>
        <ul>
            <li>Fever and weakness.</li>
            <li>Headache and muscle pain.</li>
            <li>Sore throat.</li>
            <li>Vomiting and diarrhoea.</li>
            <li>Facial swelling.</li>
            <li>Bleeding may occur in severe disease.</li>
            <li>Shock and multiorgan failure in severe cases.</li>
        </ul>

        <h3>5. Important Complications</h3>
        <ul>
            <li>Sensorineural hearing loss.</li>
            <li>Maternal and fetal complications.</li>
            <li>Shock.</li>
            <li>Renal and hepatic impairment.</li>
            <li>Neurological complications.</li>
        </ul>

        <h3>6. Laboratory Diagnosis</h3>
        <ul>
            <li>RT-PCR for viral RNA.</li>
            <li>Antigen detection.</li>
            <li>IgM and IgG serology.</li>
            <li>Elevated liver enzymes may occur.</li>
        </ul>

        <h3>7. Treatment</h3>
        <ul>
            <li>Supportive management is essential.</li>
            <li>Careful fluid and electrolyte replacement.</li>
            <li>Management of shock and organ complications.</li>
            <li>Ribavirin has historically been used, but evidence supporting its effectiveness remains uncertain.</li>
        </ul>

        <h3>8. Prevention</h3>
        <ul>
            <li>Rodent control.</li>
            <li>Proper food storage.</li>
            <li>Environmental sanitation.</li>
            <li>Early isolation of suspected cases.</li>
            <li>Personal protective equipment.</li>
            <li>Safe handling of infectious body fluids.</li>
        </ul>

        <h3>9. High-Yield Examination Facts</h3>
        <ul>
            <li>Arenaviruses have a bi-segmented ambisense RNA genome.</li>
            <li>Host ribosomes produce their characteristic sandy appearance.</li>
            <li>Lassa virus causes Lassa fever.</li>
            <li>Mastomys natalensis is the principal Lassa virus reservoir.</li>
            <li>Lassa fever is endemic in parts of West Africa.</li>
            <li>Incubation period is 2–21 days.</li>
            <li>Sensorineural hearing loss is an important complication.</li>
            <li>RT-PCR is a key diagnostic method.</li>
            <li>Ribavirin's effectiveness remains uncertain.</li>
            <li>There is no widely licensed Lassa fever vaccine.</li>
        </ul>
    `
},

{
    id: "bunyaviruses-hantaviruses",
    title: "35. Bunyaviruses and Hantaviruses",

    detail: `
        <h2>1. Introduction and Definition</h2>
        <p>Bunyaviruses are a historically recognized group of enveloped RNA viruses associated with infections in humans, animals and other organisms. Many medically important members are transmitted by arthropods or rodents.</p>

        <p>In modern viral taxonomy, the former family <strong>Bunyaviridae</strong> was reorganized into several families within the class <strong>Bunyaviricetes</strong>. The historical term "bunyaviruses" is still commonly used in medical microbiology textbooks.</p>

        <p>Important human pathogens traditionally studied in this group include Crimean-Congo haemorrhagic fever virus, Rift Valley fever virus and hantaviruses.</p>

        <h2>2. Modern Classification</h2>
        <p>Several families within Bunyaviricetes contain medically important viruses.</p>

        <h3>Important Families and Genera</h3>
        <ul>
            <li><strong>Hantaviridae:</strong> Includes Orthohantavirus, which contains viruses causing haemorrhagic fever with renal syndrome and hantavirus cardiopulmonary syndrome.</li>
            <li><strong>Nairoviridae:</strong> Includes Orthonairovirus, which contains Crimean-Congo haemorrhagic fever virus.</li>
            <li><strong>Phenuiviridae:</strong> Includes Phlebovirus, which contains Rift Valley fever virus and other medically important viruses.</li>
            <li><strong>Peribunyaviridae:</strong> Includes Orthobunyavirus, containing viruses such as Oropouche virus and California encephalitis virus.</li>
        </ul>

        <p><strong>Important taxonomic distinction:</strong> Arenaviruses, discussed in Topic 34, belong to the family Arenaviridae and are not members of the former family Bunyaviridae. Modern classification places Arenaviridae within the broader class Bunyaviricetes.</p>

        <h2>3. Structure and Morphology</h2>
        <ul>
            <li><strong>Shape:</strong> Usually spherical or pleomorphic.</li>
            <li><strong>Envelope:</strong> Present.</li>
            <li><strong>Genome:</strong> Usually segmented, negative-sense or ambisense single-stranded RNA.</li>
            <li><strong>Capsid:</strong> Helical nucleocapsid.</li>
            <li><strong>Surface projections:</strong> Viral glycoproteins embedded in the envelope.</li>
            <li><strong>Replication site:</strong> Mainly the cytoplasm.</li>
        </ul>

        <h2>4. Genome Organization</h2>
        <p>Many medically important traditional bunyaviruses possess three separate RNA genome segments.</p>

        <h3>A. Large Segment (L)</h3>
        <ul>
            <li>Encodes the viral RNA-dependent RNA polymerase.</li>
            <li>Responsible for viral genome transcription and replication.</li>
        </ul>

        <h3>B. Medium Segment (M)</h3>
        <ul>
            <li>Encodes a glycoprotein precursor.</li>
            <li>Produces viral envelope glycoproteins involved in attachment and entry into host cells.</li>
        </ul>

        <h3>C. Small Segment (S)</h3>
        <ul>
            <li>Usually encodes the nucleoprotein.</li>
            <li>Some viruses have ambisense coding strategies and additional proteins encoded by this segment.</li>
        </ul>

        <p><strong>Important:</strong> Genome organization varies across the broader group. Hantaviruses have three RNA segments, while other related viruses may have different coding strategies.</p>

        <h2>5. General Properties</h2>
        <ul>
            <li>Enveloped viruses.</li>
            <li>RNA genomes, commonly segmented.</li>
            <li>Helical nucleocapsids.</li>
            <li>Most medically important members replicate in the cytoplasm.</li>
            <li>Many are transmitted by ticks, mosquitoes or other arthropods.</li>
            <li>Hantaviruses are primarily transmitted through exposure to infected rodent excreta.</li>
            <li>Some members cause haemorrhagic fever, renal disease, respiratory failure or encephalitis.</li>
        </ul>

        <h2>6. Important Human Diseases</h2>
        <table>
            <tr>
                <th>Virus</th>
                <th>Family</th>
                <th>Disease</th>
                <th>Main transmission</th>
            </tr>
            <tr>
                <td>Crimean-Congo haemorrhagic fever virus</td>
                <td>Nairoviridae</td>
                <td>CCHF</td>
                <td>Hyalomma ticks and infected animal or human blood</td>
            </tr>
            <tr>
                <td>Rift Valley fever virus</td>
                <td>Phenuiviridae</td>
                <td>Rift Valley fever</td>
                <td>Mosquitoes and infected animal tissues</td>
            </tr>
            <tr>
                <td>Hantaan virus</td>
                <td>Hantaviridae</td>
                <td>Haemorrhagic fever with renal syndrome</td>
                <td>Rodent excreta</td>
            </tr>
            <tr>
                <td>Seoul virus</td>
                <td>Hantaviridae</td>
                <td>Haemorrhagic fever with renal syndrome</td>
                <td>Rodent excreta</td>
            </tr>
            <tr>
                <td>Sin Nombre virus</td>
                <td>Hantaviridae</td>
                <td>Hantavirus cardiopulmonary syndrome</td>
                <td>Rodent excreta</td>
            </tr>
            <tr>
                <td>Puumala virus</td>
                <td>Hantaviridae</td>
                <td>Nephropathia epidemica</td>
                <td>Rodent excreta</td>
            </tr>
            <tr>
                <td>Oropouche virus</td>
                <td>Peribunyaviridae</td>
                <td>Oropouche fever</td>
                <td>Primarily biting midges</td>
            </tr>
        </table>

        <h2>7. Crimean-Congo Haemorrhagic Fever (CCHF)</h2>

        <h3>A. Definition</h3>
        <p>Crimean-Congo haemorrhagic fever is a severe tick-borne viral disease caused by Crimean-Congo haemorrhagic fever virus, an orthonairovirus belonging to the family Nairoviridae.</p>

        <h3>B. Geographic Distribution</h3>
        <p>CCHF occurs in parts of Africa, the Balkans, the Middle East and Asia. It is an important zoonotic infection in several African countries, including Kenya.</p>

        <h3>C. Reservoirs and Vectors</h3>
        <ul>
            <li><strong>Vector:</strong> Hard ticks, particularly ticks of the genus Hyalomma.</li>
            <li><strong>Animal hosts:</strong> Cattle, sheep, goats and other domestic or wild animals.</li>
            <li><strong>Human infection:</strong> Usually follows a tick bite or contact with infected animal blood and tissues.</li>
        </ul>

        <h3>D. Transmission</h3>
        <ul>
            <li>Bites from infected Hyalomma ticks.</li>
            <li>Crushing or handling infected ticks without appropriate protection.</li>
            <li>Contact with blood or tissues of infected livestock, particularly during slaughter.</li>
            <li>Exposure to infected human blood and body fluids.</li>
            <li>Healthcare-associated transmission following inadequate infection prevention and control.</li>
        </ul>

        <h2>8. Pathogenesis of CCHF</h2>
        <ol>
            <li><strong>Entry:</strong> Virus enters through a tick bite or contact with infected animal or human blood.</li>
            <li><strong>Initial infection:</strong> Infection involves susceptible cells, including macrophages and other immune cells.</li>
            <li><strong>Viral replication:</strong> The virus replicates and spreads through the bloodstream.</li>
            <li><strong>Immune and vascular dysfunction:</strong> Inflammatory responses and endothelial dysfunction contribute to disease severity.</li>
            <li><strong>Coagulation abnormalities:</strong> Platelet dysfunction, thrombocytopenia and disturbed coagulation may develop.</li>
            <li><strong>Organ injury:</strong> Severe disease may result in haemorrhage, shock and multiorgan dysfunction.</li>
        </ol>

        <h2>9. Clinical Manifestations of CCHF</h2>
        <p>The incubation period is usually about 1–3 days following a tick bite, but may be longer after exposure to infected blood or tissues.</p>

        <h3>A. Early Stage</h3>
        <ul>
            <li>Sudden onset of fever.</li>
            <li>Severe headache.</li>
            <li>Muscle and joint pains.</li>
            <li>Dizziness.</li>
            <li>Weakness and fatigue.</li>
            <li>Nausea and vomiting.</li>
            <li>Abdominal pain.</li>
        </ul>

        <h3>B. Haemorrhagic Stage</h3>
        <ul>
            <li>Bruising and petechiae.</li>
            <li>Bleeding from the nose or gums.</li>
            <li>Gastrointestinal bleeding.</li>
            <li>Blood in urine.</li>
            <li>Bleeding from injection or puncture sites.</li>
            <li>Severe thrombocytopenia and coagulation abnormalities.</li>
        </ul>

        <h3>C. Severe Disease</h3>
        <ul>
            <li>Hypotension and shock.</li>
            <li>Hepatic dysfunction.</li>
            <li>Renal impairment.</li>
            <li>Neurological complications.</li>
            <li>Multiorgan failure.</li>
        </ul>

        <h2>10. Laboratory Diagnosis of CCHF</h2>
        <p>Suspected CCHF requires urgent notification of public health authorities and testing through an appropriately equipped reference laboratory.</p>

        <ul>
            <li><strong>RT-PCR:</strong> Detects viral RNA and is particularly useful during the acute phase.</li>
            <li><strong>Antigen detection:</strong> Viral antigens may be detected in suitable specimens.</li>
            <li><strong>IgM antibodies:</strong> May be detected as the immune response develops.</li>
            <li><strong>IgG antibodies:</strong> May indicate a later immune response or previous exposure.</li>
            <li><strong>Full blood count:</strong> Thrombocytopenia and leukopenia may occur.</li>
            <li><strong>Liver function tests:</strong> Elevated AST and ALT are common in severe disease.</li>
            <li><strong>Coagulation profile:</strong> May demonstrate abnormal clotting parameters.</li>
        </ul>

        <h2>11. Treatment and Prevention of CCHF</h2>

        <h3>A. Treatment</h3>
        <ul>
            <li>Supportive treatment and careful fluid management.</li>
            <li>Management of shock and organ dysfunction.</li>
            <li>Blood products when clinically indicated.</li>
            <li>Management of bleeding and coagulation abnormalities.</li>
            <li>Strict infection prevention and control.</li>
        </ul>
        <p>Ribavirin has been used in some settings, but its clinical benefit remains uncertain. Treatment decisions should follow current specialist and public health guidance.</p>

        <h3>B. Prevention</h3>
        <ul>
            <li>Use protective clothing when working with livestock or in tick-infested areas.</li>
            <li>Use appropriate tick repellents and tick-control measures.</li>
            <li>Inspect the skin and remove attached ticks safely.</li>
            <li>Wear gloves and protective clothing when handling animal blood and tissues.</li>
            <li>Apply appropriate infection prevention measures in healthcare facilities.</li>
            <li>Avoid unprotected contact with suspected human cases.</li>
        </ul>
        <p>There is no widely available, routinely licensed vaccine for CCHF.</p>

        <h2>12. Rift Valley Fever (RVF)</h2>

        <h3>A. Definition</h3>
        <p>Rift Valley fever is a mosquito-borne zoonotic disease caused by Rift Valley fever virus, a member of the family Phenuiviridae.</p>

        <h3>B. Geographic Distribution</h3>
        <p>The disease occurs mainly in sub-Saharan Africa and parts of the Arabian Peninsula. Outbreaks are associated with livestock disease and periods of increased mosquito activity, sometimes following heavy rainfall and flooding.</p>

        <h3>C. Reservoirs and Vectors</h3>
        <ul>
            <li><strong>Animals:</strong> Sheep, goats, cattle and other ruminants.</li>
            <li><strong>Vectors:</strong> Several mosquito species, including Aedes and Culex mosquitoes.</li>
            <li><strong>Humans:</strong> Usually infected through mosquito bites or contact with infected animal blood, tissues or body fluids.</li>
        </ul>

        <h2>13. Transmission of Rift Valley Fever</h2>
        <ul>
            <li>Bites from infected mosquitoes.</li>
            <li>Handling blood or tissues from infected animals.</li>
            <li>Exposure during slaughtering or assisting animals during birth.</li>
            <li>Inhalation of aerosols generated during handling of infected animal tissues may occur in occupational settings.</li>
        </ul>
        <p>Human-to-human transmission has not been established as a usual route of spread.</p>

        <h2>14. Clinical Manifestations of Rift Valley Fever</h2>
        <p>The incubation period is generally 2–6 days.</p>

        <h3>A. Uncomplicated Disease</h3>
        <ul>
            <li>Fever.</li>
            <li>Headache.</li>
            <li>Muscle and joint pain.</li>
            <li>Weakness.</li>
            <li>Dizziness.</li>
            <li>Nausea and vomiting.</li>
        </ul>

        <h3>B. Severe Complications</h3>
        <ul>
            <li><strong>Ocular disease:</strong> Retinitis and visual impairment, sometimes with permanent loss of vision.</li>
            <li><strong>Encephalitis:</strong> Confusion, seizures and other neurological manifestations.</li>
            <li><strong>Haemorrhagic disease:</strong> Severe liver dysfunction and bleeding abnormalities.</li>
        </ul>
        <p>Most human infections are mild or self-limiting, but a small proportion develop severe complications.</p>

        <h2>15. Diagnosis and Management of Rift Valley Fever</h2>

        <h3>Laboratory Diagnosis</h3>
        <ul>
            <li><strong>RT-PCR:</strong> Detects viral RNA, particularly during early infection.</li>
            <li><strong>IgM antibodies:</strong> Help identify recent infection.</li>
            <li><strong>IgG antibodies:</strong> May indicate previous exposure or a later immune response.</li>
            <li><strong>Antigen detection:</strong> May be used in appropriately equipped laboratories.</li>
        </ul>

        <h3>Treatment</h3>
        <ul>
            <li>Supportive treatment.</li>
            <li>Fluid and electrolyte replacement.</li>
            <li>Management of ocular and neurological complications.</li>
            <li>Monitoring for haemorrhagic disease and organ dysfunction.</li>
        </ul>

        <h3>Prevention</h3>
        <ul>
            <li>Mosquito control.</li>
            <li>Use of insect repellents and protective clothing.</li>
            <li>Protective equipment when handling animal tissues.</li>
            <li>Livestock vaccination programmes where recommended.</li>
            <li>Animal disease surveillance and outbreak control.</li>
        </ul>
        <p>Human vaccines are not routinely available for general public use.</p>

        <h2>16. Hantaviruses</h2>

        <h3>A. Definition</h3>
        <p>Hantaviruses are enveloped, segmented RNA viruses belonging to the family Hantaviridae. They are maintained in specific rodent host populations and may cause serious human disease.</p>

        <h3>B. Important Hantaviruses</h3>
        <ul>
            <li><strong>Hantaan virus:</strong> Causes haemorrhagic fever with renal syndrome.</li>
            <li><strong>Seoul virus:</strong> Causes haemorrhagic fever with renal syndrome and is associated with rats.</li>
            <li><strong>Puumala virus:</strong> Causes nephropathia epidemica, a generally milder form of renal disease.</li>
            <li><strong>Dobrava-Belgrade virus:</strong> May cause severe haemorrhagic fever with renal syndrome.</li>
            <li><strong>Sin Nombre virus:</strong> Causes hantavirus cardiopulmonary syndrome.</li>
            <li><strong>Andes virus:</strong> Causes hantavirus cardiopulmonary syndrome and has documented person-to-person transmission in certain outbreaks.</li>
        </ul>

        <h2>17. Transmission and Epidemiology of Hantaviruses</h2>
        <p>Hantaviruses are maintained in particular rodent species. Each virus is usually associated with a specific rodent host.</p>

        <h3>Routes of Transmission</h3>
        <ul>
            <li>Inhalation of aerosols contaminated with infected rodent urine, faeces or saliva.</li>
            <li>Contact of contaminated materials with broken skin or mucous membranes.</li>
            <li>Rodent bites, which are a less common route.</li>
        </ul>
        <p>Person-to-person transmission is unusual but has been documented with Andes virus. It is not the typical transmission route for most hantaviruses.</p>

        <h2>18. Haemorrhagic Fever with Renal Syndrome (HFRS)</h2>
        <p>HFRS is a disease caused by certain Old World hantaviruses, particularly in Europe and Asia.</p>

        <h3>Clinical Manifestations</h3>
        <ul>
            <li>Fever and severe headache.</li>
            <li>Back and abdominal pain.</li>
            <li>Facial flushing.</li>
            <li>Thrombocytopenia.</li>
            <li>Hypotension in severe disease.</li>
            <li>Acute kidney injury.</li>
            <li>Proteinuria and haematuria.</li>
            <li>Haemorrhagic manifestations in severe cases.</li>
        </ul>

        <h3>Clinical Phases</h3>
        <ol>
            <li><strong>Febrile phase:</strong> Fever, headache and muscle pain.</li>
            <li><strong>Hypotensive phase:</strong> Hypotension and possible shock.</li>
            <li><strong>Oliguric phase:</strong> Reduced urine output and acute kidney injury.</li>
            <li><strong>Diuretic phase:</strong> Increased urine output during recovery of renal function.</li>
            <li><strong>Convalescent phase:</strong> Gradual recovery.</li>
        </ol>

        <h2>19. Hantavirus Cardiopulmonary Syndrome (HCPS)</h2>
        <p>HCPS is caused mainly by New World hantaviruses, including Sin Nombre virus and Andes virus.</p>

        <h3>Clinical Manifestations</h3>
        <ul>
            <li>Early fever and muscle pain.</li>
            <li>Headache and fatigue.</li>
            <li>Nausea, vomiting and abdominal symptoms.</li>
            <li>Rapid development of breathing difficulty.</li>
            <li>Pulmonary oedema.</li>
            <li>Hypotension and shock.</li>
            <li>Severe respiratory and cardiovascular failure.</li>
        </ul>
        <p>HCPS is a medical emergency requiring intensive supportive care.</p>

        <h2>20. Laboratory Diagnosis of Hantavirus Infection</h2>
        <ul>
            <li><strong>Serology:</strong> Detection of hantavirus-specific IgM and IgG antibodies.</li>
            <li><strong>RT-PCR:</strong> Detection of viral RNA in appropriate specimens.</li>
            <li><strong>Full blood count:</strong> Thrombocytopenia may occur.</li>
            <li><strong>Renal function tests:</strong> Important in HFRS.</li>
            <li><strong>Chest imaging:</strong> May demonstrate pulmonary oedema in HCPS.</li>
            <li><strong>Urinalysis:</strong> May reveal proteinuria or haematuria in HFRS.</li>
        </ul>

        <h2>21. Treatment and Prevention of Hantavirus Infection</h2>

        <h3>Treatment</h3>
        <ul>
            <li>Early hospital assessment and close monitoring.</li>
            <li>Careful fluid management.</li>
            <li>Oxygen and respiratory support.</li>
            <li>Intensive care for severe cardiopulmonary disease.</li>
            <li>Dialysis when severe renal failure develops.</li>
            <li>Management of shock and other complications.</li>
        </ul>
        <p>There is no universally established specific antiviral treatment for hantavirus cardiopulmonary syndrome. Ribavirin has been used in selected HFRS settings, but effectiveness depends on the disease and timing, and it is not a universal treatment.</p>

        <h3>Prevention</h3>
        <ul>
            <li>Control rodent populations around homes and workplaces.</li>
            <li>Seal holes and entry points in buildings.</li>
            <li>Store food in rodent-proof containers.</li>
            <li>Use appropriate precautions when cleaning rodent-infested spaces.</li>
            <li>Wet contaminated areas with suitable disinfectant before cleaning rather than sweeping or vacuuming dry droppings.</li>
            <li>Wear appropriate protective equipment when exposure is possible.</li>
        </ul>

        <h2>22. Comparison of Important Diseases</h2>
        <table>
            <tr>
                <th>Disease</th>
                <th>Causative virus</th>
                <th>Major organ system</th>
                <th>Important feature</th>
            </tr>
            <tr>
                <td>CCHF</td>
                <td>Crimean-Congo haemorrhagic fever virus</td>
                <td>Vascular, hepatic and systemic</td>
                <td>Tick-borne haemorrhagic fever</td>
            </tr>
            <tr>
                <td>Rift Valley fever</td>
                <td>Rift Valley fever virus</td>
                <td>Ocular, neurological and hepatic</td>
                <td>Mosquito-borne zoonosis</td>
            </tr>
            <tr>
                <td>HFRS</td>
                <td>Old World hantaviruses</td>
                <td>Kidneys</td>
                <td>Acute kidney injury</td>
            </tr>
            <tr>
                <td>HCPS</td>
                <td>New World hantaviruses</td>
                <td>Lungs and cardiovascular system</td>
                <td>Pulmonary oedema and shock</td>
            </tr>
        </table>

        <h2>23. Important Examination Points</h2>
        <ul>
            <li>Modern taxonomy places these viruses in several families within Bunyaviricetes.</li>
            <li>Many traditional bunyaviruses have three RNA segments: L, M and S.</li>
            <li>They are generally enveloped viruses with helical nucleocapsids.</li>
            <li>CCHF virus belongs to Nairoviridae and is transmitted mainly by Hyalomma ticks.</li>
            <li>Rift Valley fever virus belongs to Phenuiviridae and is transmitted mainly by mosquitoes or exposure to infected animal tissues.</li>
            <li>Hantaviruses belong to Hantaviridae and are primarily transmitted through rodent excreta.</li>
            <li>HFRS mainly affects the kidneys.</li>
            <li>HCPS mainly affects the lungs and cardiovascular system.</li>
            <li>Sin Nombre virus causes hantavirus cardiopulmonary syndrome.</li>
            <li>Hantaan and Seoul viruses cause haemorrhagic fever with renal syndrome.</li>
            <li>Andes virus is an important exception because person-to-person transmission has been documented.</li>
            <li>RT-PCR and serology are important diagnostic methods.</li>
            <li>Supportive care and infection prevention are central to management.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Bunyaviruses and Hantaviruses</h2>

        <h3>1. Classification</h3>
        <ul>
            <li>Modern higher taxon: Class Bunyaviricetes.</li>
            <li>Hantaviruses: Family Hantaviridae.</li>
            <li>CCHF virus: Family Nairoviridae.</li>
            <li>Rift Valley fever virus: Family Phenuiviridae.</li>
            <li>Orthobunyaviruses: Family Peribunyaviridae.</li>
        </ul>

        <h3>2. General Characteristics</h3>
        <ul>
            <li>Enveloped RNA viruses.</li>
            <li>Usually segmented genomes.</li>
            <li>Helical nucleocapsids.</li>
            <li>Replication mainly in the cytoplasm.</li>
            <li>Many are transmitted by arthropods or rodents.</li>
        </ul>

        <h3>3. Genome Organization</h3>
        <ul>
            <li><strong>L segment:</strong> RNA-dependent RNA polymerase.</li>
            <li><strong>M segment:</strong> Glycoprotein precursor.</li>
            <li><strong>S segment:</strong> Nucleoprotein and, in some viruses, additional proteins.</li>
            <li>Some members use ambisense coding strategies.</li>
        </ul>

        <h3>4. Crimean-Congo Haemorrhagic Fever</h3>
        <ul>
            <li>Virus: Crimean-Congo haemorrhagic fever virus.</li>
            <li>Family: Nairoviridae.</li>
            <li>Vector: Hyalomma ticks.</li>
            <li>Animal hosts: Cattle, sheep and goats.</li>
            <li>Transmission: Tick bites and contact with infected blood or tissues.</li>
            <li>Symptoms: Fever, headache, muscle pain and bleeding in severe disease.</li>
            <li>Diagnosis: RT-PCR and serology.</li>
            <li>Treatment: Mainly supportive care.</li>
        </ul>

        <h3>5. Rift Valley Fever</h3>
        <ul>
            <li>Virus: Rift Valley fever virus.</li>
            <li>Family: Phenuiviridae.</li>
            <li>Vectors: Aedes and Culex mosquitoes, among others.</li>
            <li>Animal hosts: Sheep, goats and cattle.</li>
            <li>Transmission: Mosquito bites and infected animal tissues.</li>
            <li>Incubation: Approximately 2–6 days.</li>
            <li>Complications: Retinitis, encephalitis and haemorrhagic disease.</li>
            <li>Treatment: Supportive care.</li>
        </ul>

        <h3>6. Hantaviruses</h3>
        <ul>
            <li>Family: Hantaviridae.</li>
            <li>Reservoir: Specific rodent species.</li>
            <li>Transmission: Inhalation of contaminated rodent excreta.</li>
            <li>Hantaan virus: HFRS.</li>
            <li>Seoul virus: HFRS.</li>
            <li>Puumala virus: Nephropathia epidemica.</li>
            <li>Sin Nombre virus: HCPS.</li>
            <li>Andes virus: HCPS and documented person-to-person transmission.</li>
        </ul>

        <h3>7. HFRS versus HCPS</h3>
        <ul>
            <li><strong>HFRS:</strong> Mainly affects the kidneys, causing proteinuria, haematuria and acute kidney injury.</li>
            <li><strong>HCPS:</strong> Mainly affects the lungs and cardiovascular system, causing pulmonary oedema and shock.</li>
        </ul>

        <h3>8. Laboratory Diagnosis</h3>
        <ul>
            <li>RT-PCR for viral RNA.</li>
            <li>IgM and IgG serology.</li>
            <li>Full blood count.</li>
            <li>Renal and liver function tests.</li>
            <li>Coagulation studies when indicated.</li>
        </ul>

        <h3>9. Treatment and Prevention</h3>
        <ul>
            <li>Supportive treatment is essential.</li>
            <li>Manage shock and organ complications.</li>
            <li>Control tick and mosquito vectors where appropriate.</li>
            <li>Prevent rodent infestation.</li>
            <li>Use protective equipment when handling animals or suspected infectious material.</li>
            <li>Follow appropriate infection prevention and control procedures.</li>
        </ul>

        <h3>10. High-Yield Examination Facts</h3>
        <ul>
            <li>Traditional bunyaviruses commonly have L, M and S RNA segments.</li>
            <li>CCHF is transmitted mainly by Hyalomma ticks.</li>
            <li>Rift Valley fever is associated with mosquitoes and infected livestock.</li>
            <li>Hantaviruses are associated with rodent reservoirs.</li>
            <li>HFRS affects the kidneys.</li>
            <li>HCPS affects the lungs and cardiovascular system.</li>
            <li>Sin Nombre virus causes HCPS.</li>
            <li>Hantaan virus causes HFRS.</li>
            <li>RT-PCR is important in acute viral diagnosis.</li>
            <li>Supportive care is central to treatment.</li>
        </ul>
    `
},

{
    id: "reoviruses-rotavirus",
    title: "36. Reoviruses and Rotavirus",

    detail: `
        <h2>1. Introduction</h2>
        <p>Reoviruses are members of the family <strong>Reoviridae</strong>. They are non-enveloped viruses with a segmented, double-stranded RNA (dsRNA) genome. The family includes medically important viruses such as rotavirus, which is a major cause of acute gastroenteritis in infants and young children.</p>

        <p>The name REO was historically derived from "Respiratory Enteric Orphan" because some early isolates were obtained from respiratory and intestinal samples without a clearly established disease association.</p>

        <h2>2. Classification</h2>
        <p>Important members of the family Reoviridae include:</p>
        <ul>
            <li><strong>Rotavirus:</strong> Causes acute gastroenteritis, particularly in young children.</li>
            <li><strong>Orthoreovirus:</strong> Includes mammalian reoviruses, which are generally associated with mild or asymptomatic infections in humans.</li>
            <li><strong>Coltivirus:</strong> Includes Colorado tick fever virus.</li>
            <li><strong>Orbivirus:</strong> Includes several animal and arthropod-associated viruses.</li>
        </ul>

        <h2>3. General Properties</h2>
        <ul>
            <li>Non-enveloped viruses.</li>
            <li>Icosahedral capsid symmetry.</li>
            <li>Segmented double-stranded RNA genome.</li>
            <li>Replication occurs in the cytoplasm.</li>
            <li>Relatively resistant to environmental conditions compared with many enveloped viruses.</li>
            <li>Rotavirus is transmitted mainly by the faecal–oral route.</li>
        </ul>

        <h2>4. Structure of Rotavirus</h2>
        <p>Rotavirus particles have a characteristic triple-layered capsid, giving them a wheel-like appearance under electron microscopy.</p>
        <ul>
            <li><strong>Outer capsid:</strong> Contains VP7, a glycoprotein, and VP4, a spike protein.</li>
            <li><strong>Middle capsid:</strong> Mainly composed of VP6, which is an important group-specific antigen.</li>
            <li><strong>Inner capsid:</strong> Contains VP2 and surrounds the viral genome and associated proteins.</li>
            <li><strong>Genome:</strong> Consists of 11 segments of double-stranded RNA.</li>
        </ul>

        <h3>Important Structural Proteins</h3>
        <ul>
            <li><strong>VP4:</strong> Mediates attachment and viral entry; determines the P genotype.</li>
            <li><strong>VP7:</strong> Outer capsid glycoprotein; determines the G genotype.</li>
            <li><strong>VP6:</strong> Major inner capsid protein and important diagnostic antigen.</li>
            <li><strong>VP1:</strong> Viral RNA-dependent RNA polymerase.</li>
            <li><strong>NSP4:</strong> Viral enterotoxin that contributes to diarrhoea.</li>
        </ul>

        <h2>5. Genome and Replication</h2>
        <p>The rotavirus genome contains 11 segments of dsRNA. Each segment generally encodes one protein, although some segments encode more than one protein.</p>
        <ol>
            <li><strong>Attachment:</strong> Viral proteins interact with molecules on the surface of intestinal epithelial cells.</li>
            <li><strong>Entry:</strong> The virus enters susceptible cells through endocytosis or related entry mechanisms.</li>
            <li><strong>Uncoating:</strong> The outer capsid is removed, allowing the transcriptionally active viral particle to function in the cytoplasm.</li>
            <li><strong>Transcription:</strong> Viral RNA-dependent RNA polymerase produces viral messenger RNA inside the particle.</li>
            <li><strong>Protein synthesis:</strong> Viral proteins are produced using host ribosomes.</li>
            <li><strong>Genome replication:</strong> New double-stranded RNA segments are synthesized within assembling viral particles.</li>
            <li><strong>Assembly and release:</strong> New virions mature and are released from infected cells, including through cell lysis and non-lytic pathways.</li>
        </ol>

        <h2>6. Transmission and Epidemiology</h2>
        <ul>
            <li>Transmission occurs mainly through the faecal–oral route.</li>
            <li>Spread may occur through contaminated hands, food, water and surfaces.</li>
            <li>Young children, especially those below five years, are most affected by severe disease.</li>
            <li>Infection is common worldwide.</li>
            <li>Reinfection can occur, although previous infections generally provide some protection against severe disease.</li>
            <li>Outbreaks are more likely where sanitation and hygiene are inadequate.</li>
        </ul>

        <h2>7. Pathogenesis</h2>
        <p>Rotavirus primarily infects mature enterocytes lining the small intestine, especially in the villous epithelium.</p>
        <ol>
            <li>The virus infects and damages mature intestinal epithelial cells.</li>
            <li>Loss of absorptive cells reduces the intestine's ability to absorb nutrients and water.</li>
            <li>Viral non-structural protein NSP4 acts as an enterotoxin and disrupts intracellular calcium regulation.</li>
            <li>Fluid and electrolyte secretion increases.</li>
            <li>Villous injury and reduced absorptive capacity contribute to watery diarrhoea.</li>
            <li>Vomiting and reduced oral intake may worsen dehydration.</li>
        </ol>

        <h2>8. Clinical Manifestations</h2>
        <p>The incubation period is usually approximately two days.</p>
        <ul>
            <li>Acute watery diarrhoea.</li>
            <li>Vomiting.</li>
            <li>Fever.</li>
            <li>Abdominal discomfort.</li>
            <li>Reduced appetite.</li>
            <li>Dehydration, which may become severe in infants and young children.</li>
        </ul>
        <p>Symptoms commonly last several days. Severe dehydration may cause shock, electrolyte disturbances and death if untreated.</p>

        <h2>9. Laboratory Diagnosis</h2>
        <p>Diagnosis is usually made using a stool specimen.</p>
        <ul>
            <li><strong>Stool antigen detection:</strong> Enzyme immunoassays and rapid immunochromatographic tests detect rotavirus antigens, commonly VP6.</li>
            <li><strong>RT-PCR:</strong> Detects viral RNA and can identify or characterize rotavirus strains.</li>
            <li><strong>Electron microscopy:</strong> Can demonstrate characteristic wheel-like viral particles but is not routinely used.</li>
            <li><strong>Other investigations:</strong> Electrolytes and renal function tests may help assess complications of severe dehydration.</li>
        </ul>

        <h2>10. Treatment</h2>
        <p>There is no routinely recommended specific antiviral treatment for uncomplicated rotavirus gastroenteritis. Management is mainly supportive.</p>
        <ul>
            <li><strong>Oral rehydration solution (ORS):</strong> First-line treatment for mild to moderate dehydration.</li>
            <li><strong>Intravenous fluids:</strong> Required for severe dehydration, shock or inability to tolerate oral fluids.</li>
            <li><strong>Continued feeding:</strong> Breastfeeding and age-appropriate feeding should continue.</li>
            <li><strong>Zinc supplementation:</strong> Recommended for childhood diarrhoea according to applicable national and WHO guidance.</li>
            <li><strong>Electrolyte correction:</strong> Manage significant electrolyte abnormalities when present.</li>
        </ul>
        <p>Antibiotics are not effective against rotavirus and should not be used unless a separate bacterial infection is suspected or confirmed.</p>

        <h2>11. Prevention and Control</h2>
        <ul>
            <li>Routine childhood rotavirus vaccination.</li>
            <li>Handwashing with soap and safe water.</li>
            <li>Safe preparation and storage of food.</li>
            <li>Proper sanitation and disposal of faeces.</li>
            <li>Cleaning and disinfection of contaminated surfaces.</li>
            <li>Early recognition and treatment of dehydration.</li>
        </ul>

        <h2>12. Rotavirus Vaccines</h2>
        <p>Rotavirus vaccines are live attenuated oral vaccines administered during infancy. They provide protection against severe rotavirus gastroenteritis.</p>
        <p>Examples include:</p>
        <ul>
            <li><strong>Rotarix (RV1):</strong> A two-dose monovalent vaccine.</li>
            <li><strong>RotaTeq (RV5):</strong> A three-dose pentavalent vaccine.</li>
            <li><strong>Rotavac:</strong> A vaccine used in some national immunization programmes.</li>
        </ul>
        <p>Vaccine products, dose schedules and age limits vary by country and national immunization policy. Rotavirus vaccines are given orally, and vaccination should begin and be completed within the recommended age limits.</p>

        <h2>13. Complications</h2>
        <ul>
            <li>Severe dehydration.</li>
            <li>Hypovolaemic shock.</li>
            <li>Electrolyte disturbances.</li>
            <li>Acute kidney injury secondary to severe dehydration.</li>
            <li>Rarely, complications associated with severe systemic illness.</li>
        </ul>

        <h2>14. Important Examination Points</h2>
        <ul>
            <li>Rotavirus belongs to the family Reoviridae.</li>
            <li>It is a non-enveloped virus with a segmented dsRNA genome.</li>
            <li>Its genome contains 11 RNA segments.</li>
            <li>It has a characteristic triple-layered capsid and wheel-like appearance.</li>
            <li>VP4 and VP7 are outer capsid proteins.</li>
            <li>VP6 is the major group-specific antigen.</li>
            <li>NSP4 contributes to diarrhoea by acting as an enterotoxin.</li>
            <li>It mainly infects mature enterocytes of the small intestine.</li>
            <li>Stool antigen detection and RT-PCR are useful diagnostic methods.</li>
            <li>Oral rehydration and vaccination are central to prevention and control.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Reoviruses and Rotavirus</h2>

        <h3>1. Classification</h3>
        <ul>
            <li>Family: Reoviridae.</li>
            <li>Important human pathogen: Rotavirus.</li>
            <li>Other genera include Orthoreovirus, Coltivirus and Orbivirus.</li>
        </ul>

        <h3>2. Structure</h3>
        <ul>
            <li>Non-enveloped.</li>
            <li>Icosahedral symmetry.</li>
            <li>Triple-layered capsid.</li>
            <li>11 segments of double-stranded RNA.</li>
            <li>Wheel-like appearance under electron microscopy.</li>
        </ul>

        <h3>3. Important Proteins</h3>
        <ul>
            <li><strong>VP4:</strong> Attachment and entry; P genotype.</li>
            <li><strong>VP7:</strong> Outer capsid glycoprotein; G genotype.</li>
            <li><strong>VP6:</strong> Major group-specific antigen.</li>
            <li><strong>VP1:</strong> RNA-dependent RNA polymerase.</li>
            <li><strong>NSP4:</strong> Viral enterotoxin.</li>
        </ul>

        <h3>4. Transmission and Pathogenesis</h3>
        <ul>
            <li>Faecal–oral transmission.</li>
            <li>Infects mature enterocytes of the small intestine.</li>
            <li>Causes villous injury and impaired absorption.</li>
            <li>NSP4 promotes intestinal fluid secretion.</li>
        </ul>

        <h3>5. Clinical Features</h3>
        <ul>
            <li>Watery diarrhoea.</li>
            <li>Vomiting.</li>
            <li>Fever.</li>
            <li>Dehydration.</li>
            <li>Severe disease particularly affects infants and young children.</li>
        </ul>

        <h3>6. Diagnosis</h3>
        <ul>
            <li>Stool antigen detection.</li>
            <li>RT-PCR for viral RNA.</li>
            <li>Electron microscopy is rarely used routinely.</li>
        </ul>

        <h3>7. Treatment and Prevention</h3>
        <ul>
            <li>ORS for mild to moderate dehydration.</li>
            <li>IV fluids for severe dehydration or shock.</li>
            <li>Continue breastfeeding and feeding.</li>
            <li>Zinc supplementation according to applicable guidelines.</li>
            <li>Routine oral rotavirus vaccination.</li>
            <li>Hand hygiene, safe water and sanitation.</li>
        </ul>

        <h3>8. Common Examination Questions</h3>
        <ol>
            <li><strong>Which family contains rotavirus?</strong> Reoviridae.</li>
            <li><strong>What is its genome?</strong> Segmented double-stranded RNA.</li>
            <li><strong>How many genome segments does rotavirus have?</strong> Eleven.</li>
            <li><strong>Which protein is the major group-specific antigen?</strong> VP6.</li>
            <li><strong>Which proteins determine G and P genotypes?</strong> VP7 and VP4, respectively.</li>
            <li><strong>Which viral protein acts as an enterotoxin?</strong> NSP4.</li>
            <li><strong>What is the main route of transmission?</strong> Faecal–oral.</li>
            <li><strong>What is the main complication?</strong> Severe dehydration.</li>
            <li><strong>What is the mainstay of treatment?</strong> Rehydration and supportive care.</li>
            <li><strong>How is rotavirus prevented?</strong> Oral vaccination, hygiene and sanitation.</li>
        </ol>

        <h3>Key Take-Home Message</h3>
        <p>Rotavirus is a non-enveloped, triple-layered virus in the family Reoviridae. It has 11 segments of dsRNA and is a major cause of severe childhood gastroenteritis. Recognition, appropriate rehydration and routine oral vaccination are essential for reducing morbidity and mortality.</p>
    `
},

{
    id: "togaviruses-rubella",
    title: "37. Togaviruses and Rubella Virus",

    detail: `
        <h2>1. Introduction</h2>
        <p>Togaviruses are enveloped viruses containing a positive-sense single-stranded RNA (+ssRNA) genome. The family <strong>Togaviridae</strong> includes the genus <strong>Alphavirus</strong>, which contains several medically important arthropod-borne viruses.</p>

        <p><strong>Important taxonomic clarification:</strong> Rubella virus was historically classified under the family Togaviridae. However, it is now classified in the genus <strong>Rubivirus</strong>, family <strong>Matonaviridae</strong>. It remains important to study rubella alongside togaviruses because of its historical classification and clinical relevance.</p>

        <h2>2. Classification</h2>

        <h3>A. Family Togaviridae</h3>
        <p>The medically important genus is Alphavirus. Examples include:</p>
        <ul>
            <li><strong>Chikungunya virus:</strong> Causes chikungunya fever, often with severe joint pain.</li>
            <li><strong>Eastern equine encephalitis virus:</strong> Can cause severe encephalitis.</li>
            <li><strong>Western equine encephalitis virus:</strong> Causes neurological disease in humans and horses.</li>
            <li><strong>Venezuelan equine encephalitis virus:</strong> Causes febrile illness and sometimes encephalitis.</li>
            <li><strong>Mayaro virus:</strong> Causes an illness resembling chikungunya, with fever and joint pain.</li>
            <li><strong>Ross River virus:</strong> Causes fever, rash and polyarthritis.</li>
        </ul>

        <h3>B. Family Matonaviridae</h3>
        <ul>
            <li><strong>Rubivirus rubellae:</strong> Causes rubella, also known as German measles.</li>
        </ul>

        <h2>3. General Properties</h2>
        <ul>
            <li>Enveloped viruses.</li>
            <li>Positive-sense single-stranded RNA genome.</li>
            <li>Generally spherical particles with an icosahedral nucleocapsid.</li>
            <li>Replication occurs mainly in the cytoplasm.</li>
            <li>Many alphaviruses are transmitted by mosquitoes.</li>
            <li>Rubella is transmitted mainly through respiratory droplets and across the placenta.</li>
        </ul>

        <h2>4. Structure of Alphaviruses</h2>
        <ul>
            <li><strong>Envelope:</strong> A lipid membrane derived from the host cell.</li>
            <li><strong>Glycoproteins:</strong> E1 and E2 are important for attachment, entry and membrane fusion.</li>
            <li><strong>Nucleocapsid:</strong> Contains the viral RNA and capsid protein.</li>
            <li><strong>Genome:</strong> Positive-sense single-stranded RNA, usually approximately 11–12 kb in length.</li>
        </ul>

        <p>The viral envelope makes alphaviruses susceptible to detergents, drying and many disinfectants.</p>

        <h2>5. Structure of Rubella Virus</h2>
        <ul>
            <li>Enveloped, approximately spherical virus.</li>
            <li>Contains a positive-sense single-stranded RNA genome.</li>
            <li>Has an icosahedral nucleocapsid.</li>
            <li>Contains envelope glycoproteins E1 and E2.</li>
            <li>Replicates in the cytoplasm of infected cells.</li>
        </ul>

        <h2>6. Replication</h2>

        <h3>Alphavirus Replication</h3>
        <ol>
            <li><strong>Attachment:</strong> Viral envelope glycoproteins bind to receptors on susceptible host cells.</li>
            <li><strong>Entry:</strong> The virus enters through receptor-mediated endocytosis.</li>
            <li><strong>Fusion and uncoating:</strong> Acidification of the endosome promotes membrane fusion and release of viral RNA into the cytoplasm.</li>
            <li><strong>Translation:</strong> The positive-sense RNA is translated to produce non-structural proteins.</li>
            <li><strong>RNA synthesis:</strong> A negative-sense RNA intermediate is produced and used to generate new genomic RNA and subgenomic RNA.</li>
            <li><strong>Protein synthesis:</strong> Structural proteins are translated from subgenomic RNA.</li>
            <li><strong>Assembly:</strong> Viral nucleocapsids assemble in the cytoplasm.</li>
            <li><strong>Budding:</strong> New virions acquire their envelope as they bud through cellular membranes.</li>
        </ol>

        <h3>Rubella Replication</h3>
        <ol>
            <li>The virus attaches to susceptible host cells.</li>
            <li>It enters the cell and releases its RNA genome into the cytoplasm.</li>
            <li>The positive-sense RNA is translated to produce viral non-structural proteins.</li>
            <li>A negative-sense RNA intermediate is synthesized.</li>
            <li>New genomic and subgenomic RNA molecules are produced.</li>
            <li>Structural proteins are synthesized and new virions are assembled.</li>
            <li>New viral particles acquire their envelopes and are released.</li>
        </ol>

        <h2>7. Transmission and Epidemiology</h2>

        <h3>Alphaviruses</h3>
        <ul>
            <li>Most medically important alphaviruses are transmitted through mosquito bites.</li>
            <li>Birds and small mammals may act as reservoir or amplification hosts, depending on the virus.</li>
            <li>Some alphaviruses circulate between mosquitoes and horses or other vertebrate hosts.</li>
            <li>Human infection may occur when people enter areas where infected mosquitoes are circulating.</li>
            <li>Chikungunya outbreaks can occur in tropical and subtropical regions.</li>
        </ul>

        <h3>Rubella Virus</h3>
        <ul>
            <li>Spread mainly through respiratory droplets and contact with respiratory secretions.</li>
            <li>Infected individuals may transmit the virus before the characteristic rash appears.</li>
            <li>Pregnant women can transmit the virus across the placenta to the developing fetus.</li>
            <li>Infection during early pregnancy carries the greatest risk of severe fetal complications.</li>
        </ul>

        <h2>8. Chikungunya Fever</h2>
        <p>Chikungunya is an acute febrile illness caused by chikungunya virus, an alphavirus transmitted mainly by Aedes mosquitoes.</p>

        <h3>Clinical Features</h3>
        <ul>
            <li>Sudden onset of fever.</li>
            <li>Severe joint pain, often affecting multiple joints.</li>
            <li>Joint swelling and stiffness.</li>
            <li>Maculopapular rash.</li>
            <li>Headache and muscle pain.</li>
            <li>Fatigue.</li>
        </ul>

        <p>Joint pain may persist for weeks, months or occasionally longer after the acute illness.</p>

        <h3>Complications</h3>
        <ul>
            <li>Persistent inflammatory joint symptoms.</li>
            <li>Neurological complications, rarely.</li>
            <li>Cardiac complications, rarely.</li>
            <li>Severe disease in neonates, older adults and people with underlying illnesses.</li>
        </ul>

        <h2>9. Other Medically Important Alphavirus Infections</h2>

        <h3>A. Equine Encephalitis</h3>
        <p>Eastern, Western and Venezuelan equine encephalitis viruses may cause febrile illness and neurological disease.</p>
        <ul>
            <li>Fever and headache.</li>
            <li>Vomiting and altered mental status.</li>
            <li>Seizures in severe cases.</li>
            <li>Encephalitis and possible permanent neurological damage.</li>
        </ul>

        <h3>B. Ross River Fever</h3>
        <ul>
            <li>Fever.</li>
            <li>Rash.</li>
            <li>Joint pain and swelling.</li>
            <li>Prolonged fatigue and joint symptoms in some patients.</li>
        </ul>

        <h2>10. Rubella (German Measles)</h2>
        <p>Rubella is usually a mild viral illness in children and adults, but infection during pregnancy can cause severe fetal abnormalities known as congenital rubella syndrome.</p>

        <h3>Incubation Period</h3>
        <p>The incubation period is usually approximately 14–21 days.</p>

        <h3>Clinical Features</h3>
        <ul>
            <li>Low-grade fever.</li>
            <li>Fine pink maculopapular rash, usually beginning on the face and spreading to the trunk and limbs.</li>
            <li>Postauricular lymphadenopathy.</li>
            <li>Posterior cervical lymphadenopathy.</li>
            <li>Suboccipital lymphadenopathy.</li>
            <li>Arthralgia or arthritis, particularly in adolescent and adult females.</li>
            <li>Mild conjunctivitis and malaise.</li>
        </ul>

        <p>The rash generally lasts about three days, which explains the alternative name <strong>three-day measles</strong>.</p>

        <h2>11. Congenital Rubella Syndrome (CRS)</h2>
        <p>Congenital rubella syndrome occurs when maternal rubella infection results in fetal infection and developmental abnormalities. The risk of serious fetal damage is greatest during early pregnancy, especially during the first trimester.</p>

        <h3>Major Features</h3>
        <p>The classical triad consists of:</p>
        <ol>
            <li><strong>Sensorineural deafness:</strong> Hearing impairment due to damage to the auditory system.</li>
            <li><strong>Eye abnormalities:</strong> Especially cataracts and pigmentary retinopathy.</li>
            <li><strong>Congenital heart disease:</strong> Particularly patent ductus arteriosus and pulmonary artery stenosis.</li>
        </ol>

        <h3>Other Manifestations</h3>
        <ul>
            <li>Microcephaly.</li>
            <li>Developmental delay and intellectual disability.</li>
            <li>Hepatosplenomegaly.</li>
            <li>Jaundice.</li>
            <li>Thrombocytopenic purpura, sometimes described as a blueberry muffin rash.</li>
            <li>Low birth weight and growth restriction.</li>
            <li>Radiolucent bone lesions.</li>
        </ul>

        <h2>12. Laboratory Diagnosis</h2>

        <h3>Alphavirus Diagnosis</h3>
        <ul>
            <li><strong>RT-PCR:</strong> Detects viral RNA, particularly during the early phase of infection.</li>
            <li><strong>IgM antibody testing:</strong> Helps identify recent infection.</li>
            <li><strong>IgG testing:</strong> May demonstrate previous exposure or an immune response.</li>
            <li><strong>Virus isolation:</strong> Possible in specialized laboratories.</li>
            <li><strong>Paired sera:</strong> Demonstration of a significant rise in antibody levels can support diagnosis.</li>
        </ul>

        <h3>Rubella Diagnosis</h3>
        <ul>
            <li><strong>Rubella-specific IgM:</strong> Supports recent infection, but false-positive results can occur and confirmation may be necessary.</li>
            <li><strong>Rubella-specific IgG:</strong> Indicates previous infection or vaccination; interpretation depends on clinical context.</li>
            <li><strong>IgG avidity testing:</strong> Helps distinguish recent primary infection from more distant infection, especially in pregnancy.</li>
            <li><strong>RT-PCR:</strong> Detects rubella viral RNA in suitable specimens.</li>
            <li><strong>Congenital infection:</strong> May be investigated using infant IgM testing and molecular testing, with specialist interpretation.</li>
        </ul>

        <h2>13. Treatment</h2>

        <h3>Alphavirus Infections</h3>
        <p>There is no routinely approved specific antiviral treatment for most alphavirus infections.</p>
        <ul>
            <li>Rest and adequate fluid intake.</li>
            <li>Paracetamol for fever and pain.</li>
            <li>Appropriate analgesia for joint symptoms.</li>
            <li>Medical assessment of persistent arthritis or neurological symptoms.</li>
        </ul>
        <p>When dengue is a possible alternative diagnosis, avoid aspirin and non-steroidal anti-inflammatory drugs until dengue has been excluded because of bleeding risk.</p>

        <h3>Rubella</h3>
        <ul>
            <li>There is no specific antiviral treatment for uncomplicated rubella.</li>
            <li>Management is supportive.</li>
            <li>Pregnant women with suspected exposure or infection require prompt specialist assessment and appropriate laboratory confirmation.</li>
            <li>Congenital rubella syndrome requires multidisciplinary care according to the abnormalities present.</li>
        </ul>

        <h2>14. Prevention and Control</h2>

        <h3>Prevention of Alphavirus Infections</h3>
        <ul>
            <li>Use mosquito repellents.</li>
            <li>Wear long-sleeved clothing where mosquito exposure is likely.</li>
            <li>Use window screens and insecticide-treated nets where appropriate.</li>
            <li>Remove stagnant water around homes.</li>
            <li>Apply community mosquito-control measures.</li>
        </ul>

        <h3>Prevention of Rubella</h3>
        <ul>
            <li>Routine immunization with rubella-containing vaccines, commonly the measles-mumps-rubella (MMR) vaccine.</li>
            <li>Vaccination of susceptible individuals according to national immunization policy.</li>
            <li>Identification and isolation of suspected cases according to public-health guidance.</li>
            <li>Checking immunity before pregnancy where recommended.</li>
            <li>Live attenuated rubella-containing vaccines are contraindicated during pregnancy.</li>
        </ul>

        <p>Women who are not immune should be offered vaccination after pregnancy, according to national guidance. Pregnancy should be avoided for the recommended period after vaccination.</p>

        <h2>15. Important Differences Between Chikungunya and Rubella</h2>
        <table>
            <tr>
                <th>Feature</th>
                <th>Chikungunya</th>
                <th>Rubella</th>
            </tr>
            <tr>
                <td>Virus classification</td>
                <td>Togaviridae</td>
                <td>Matonaviridae</td>
            </tr>
            <tr>
                <td>Transmission</td>
                <td>Mosquito bites</td>
                <td>Respiratory droplets</td>
            </tr>
            <tr>
                <td>Characteristic feature</td>
                <td>Severe joint pain</td>
                <td>Postauricular and posterior cervical lymphadenopathy</td>
            </tr>
            <tr>
                <td>Major concern</td>
                <td>Persistent joint symptoms</td>
                <td>Congenital rubella syndrome</td>
            </tr>
            <tr>
                <td>Prevention</td>
                <td>Mosquito control</td>
                <td>Rubella-containing vaccination</td>
            </tr>
        </table>

        <h2>16. Important Examination Points</h2>
        <ul>
            <li>Alphaviruses belong to the family Togaviridae.</li>
            <li>Alphaviruses are enveloped positive-sense RNA viruses.</li>
            <li>Most medically important alphaviruses are transmitted by mosquitoes.</li>
            <li>Chikungunya is associated with severe joint pain.</li>
            <li>Rubella virus is now classified in the family Matonaviridae, not Togaviridae.</li>
            <li>Rubella is also called German measles or three-day measles.</li>
            <li>Postauricular, posterior cervical and suboccipital lymphadenopathy are characteristic of rubella.</li>
            <li>Congenital rubella syndrome classically causes deafness, cataracts and congenital heart disease.</li>
            <li>MMR is a live attenuated vaccine and is contraindicated during pregnancy.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Togaviruses and Rubella Virus</h2>

        <h3>1. Classification</h3>
        <ul>
            <li><strong>Togaviridae:</strong> Includes the genus Alphavirus.</li>
            <li><strong>Matonaviridae:</strong> Includes Rubivirus rubellae.</li>
            <li>Rubella was historically classified under Togaviridae but is now in Matonaviridae.</li>
        </ul>

        <h3>2. General Properties</h3>
        <ul>
            <li>Enveloped viruses.</li>
            <li>Positive-sense single-stranded RNA.</li>
            <li>Replication mainly occurs in the cytoplasm.</li>
            <li>Alphaviruses are commonly transmitted by mosquitoes.</li>
        </ul>

        <h3>3. Important Alphaviruses</h3>
        <ul>
            <li>Chikungunya virus.</li>
            <li>Eastern equine encephalitis virus.</li>
            <li>Western equine encephalitis virus.</li>
            <li>Venezuelan equine encephalitis virus.</li>
            <li>Mayaro virus.</li>
            <li>Ross River virus.</li>
        </ul>

        <h3>4. Chikungunya</h3>
        <ul>
            <li>Transmission: Aedes mosquitoes.</li>
            <li>Sudden fever.</li>
            <li>Severe polyarthralgia.</li>
            <li>Joint swelling and stiffness.</li>
            <li>Maculopapular rash.</li>
            <li>Joint symptoms may persist for months.</li>
        </ul>

        <h3>5. Rubella</h3>
        <ul>
            <li>Also called German measles or three-day measles.</li>
            <li>Transmission: Respiratory droplets.</li>
            <li>Low-grade fever and maculopapular rash.</li>
            <li>Postauricular, posterior cervical and suboccipital lymphadenopathy.</li>
            <li>Arthralgia is common in adult women.</li>
        </ul>

        <h3>6. Congenital Rubella Syndrome</h3>
        <p>Classical triad:</p>
        <ol>
            <li>Sensorineural deafness.</li>
            <li>Cataracts.</li>
            <li>Patent ductus arteriosus.</li>
        </ol>
        <p>Other features include microcephaly, hepatosplenomegaly, jaundice and thrombocytopenic purpura.</p>

        <h3>7. Laboratory Diagnosis</h3>
        <ul>
            <li>RT-PCR for viral RNA.</li>
            <li>Virus-specific IgM antibodies.</li>
            <li>IgG antibody testing.</li>
            <li>Rubella IgG avidity testing when assessing the timing of infection.</li>
        </ul>

        <h3>8. Treatment</h3>
        <ul>
            <li>No routinely approved specific antiviral treatment for most infections.</li>
            <li>Supportive treatment and adequate hydration.</li>
            <li>Analgesia for fever and joint pain.</li>
            <li>Prompt specialist assessment of suspected rubella infection during pregnancy.</li>
        </ul>

        <h3>9. Prevention</h3>
        <ul>
            <li>Alphaviruses: Mosquito control and personal protection.</li>
            <li>Rubella: MMR and other rubella-containing vaccines.</li>
            <li>Live attenuated rubella vaccine is contraindicated during pregnancy.</li>
        </ul>

        <h3>10. Common Examination Questions</h3>
        <ol>
            <li><strong>Which family contains alphaviruses?</strong> Togaviridae.</li>
            <li><strong>What is the genome of alphaviruses?</strong> Positive-sense single-stranded RNA.</li>
            <li><strong>How are most alphaviruses transmitted?</strong> By mosquitoes.</li>
            <li><strong>What is the characteristic symptom of chikungunya?</strong> Severe joint pain.</li>
            <li><strong>Which family now contains rubella virus?</strong> Matonaviridae.</li>
            <li><strong>What is another name for rubella?</strong> German measles.</li>
            <li><strong>Which lymph nodes are characteristically enlarged in rubella?</strong> Postauricular, posterior cervical and suboccipital.</li>
            <li><strong>What is the classical congenital rubella triad?</strong> Deafness, cataracts and congenital heart disease.</li>
            <li><strong>Which vaccine prevents rubella?</strong> MMR or another rubella-containing vaccine.</li>
            <li><strong>Can MMR be administered during pregnancy?</strong> No. It is a live attenuated vaccine.</li>
        </ol>

        <h3>Key Take-Home Message</h3>
        <p>Alphaviruses are mosquito-transmitted members of Togaviridae, with chikungunya being an important cause of fever and severe joint pain. Rubella virus is now classified in Matonaviridae and is particularly important because maternal infection can cause congenital rubella syndrome, characterized by deafness, cataracts and congenital heart disease.</p>
    `
},

{
    id: "flaviviruses",
    title: "38. Flaviviruses",

    detail: `
        <h2>1. Introduction</h2>
        <p>Flaviviruses are medically important RNA viruses belonging to the family <strong>Flaviviridae</strong>. Many are transmitted by arthropods, especially mosquitoes and ticks.</p>

        <p>They cause a wide range of diseases, including dengue fever, yellow fever, Zika virus infection, West Nile fever and Japanese encephalitis.</p>

        <h2>2. Classification</h2>
        <p>The family Flaviviridae contains several genera. The most medically important human pathogens are found in the genus <strong>Flavivirus</strong>.</p>

        <h3>Important Human Flaviviruses</h3>
        <ul>
            <li><strong>Dengue virus (DENV):</strong> Causes dengue fever and severe dengue.</li>
            <li><strong>Yellow fever virus:</strong> Causes yellow fever, which may produce severe haemorrhagic disease and jaundice.</li>
            <li><strong>Zika virus:</strong> Causes Zika virus disease and congenital abnormalities.</li>
            <li><strong>West Nile virus:</strong> May cause fever, meningitis or encephalitis.</li>
            <li><strong>Japanese encephalitis virus:</strong> Causes Japanese encephalitis.</li>
            <li><strong>Tick-borne encephalitis virus:</strong> Causes tick-borne encephalitis.</li>
            <li><strong>Kyasanur Forest disease virus:</strong> Causes a tick-borne haemorrhagic febrile illness.</li>
        </ul>

        <h2>3. General Properties</h2>
        <ul>
            <li>Enveloped viruses.</li>
            <li>Spherical particles with an approximately icosahedral nucleocapsid.</li>
            <li>Positive-sense single-stranded RNA genome.</li>
            <li>Genome is approximately 9–12 kilobases in length.</li>
            <li>Replication occurs mainly in the cytoplasm.</li>
            <li>Many are transmitted by mosquitoes or ticks.</li>
            <li>Some are maintained in animal reservoirs and transmission cycles.</li>
        </ul>

        <h2>4. Structure</h2>
        <ul>
            <li><strong>Envelope:</strong> Lipid membrane derived from the host cell.</li>
            <li><strong>E protein:</strong> Envelope glycoprotein responsible for attachment and membrane fusion.</li>
            <li><strong>M protein:</strong> Mature form of the membrane-associated protein involved in virion maturation.</li>
            <li><strong>C protein:</strong> Capsid protein that surrounds the viral RNA.</li>
            <li><strong>Genome:</strong> Positive-sense single-stranded RNA with a single long open reading frame.</li>
        </ul>

        <p>The viral genome is translated into a large polyprotein, which is cleaved into structural and non-structural proteins.</p>

        <h2>5. Replication Cycle</h2>
        <ol>
            <li><strong>Attachment:</strong> The viral E protein interacts with attachment factors or receptors on susceptible host cells.</li>
            <li><strong>Entry:</strong> The virus enters through receptor-mediated endocytosis.</li>
            <li><strong>Fusion:</strong> Acidification of the endosome causes conformational changes in the E protein, allowing fusion of viral and endosomal membranes.</li>
            <li><strong>Uncoating:</strong> Viral RNA is released into the cytoplasm.</li>
            <li><strong>Translation:</strong> Host ribosomes translate the positive-sense RNA into a polyprotein.</li>
            <li><strong>Protein processing:</strong> Host and viral proteases cleave the polyprotein into functional proteins.</li>
            <li><strong>RNA replication:</strong> Viral RNA-dependent RNA polymerase produces a negative-sense intermediate, which serves as a template for new positive-sense RNA.</li>
            <li><strong>Assembly:</strong> New viral particles assemble on intracellular membranes.</li>
            <li><strong>Maturation and release:</strong> Virions mature through the secretory pathway and are released from the cell.</li>
        </ol>

        <h2>6. Transmission and Epidemiology</h2>
        <p>Transmission varies according to the virus.</p>

        <h3>Mosquito-Borne Transmission</h3>
        <ul>
            <li>Dengue: Mainly transmitted by Aedes aegypti and Aedes albopictus mosquitoes.</li>
            <li>Yellow fever: Transmitted by mosquitoes in sylvatic and urban transmission cycles.</li>
            <li>Zika: Mainly transmitted by Aedes mosquitoes; sexual and vertical transmission can also occur.</li>
            <li>West Nile: Mainly transmitted by Culex mosquitoes, with birds acting as important reservoir and amplification hosts.</li>
            <li>Japanese encephalitis: Mainly transmitted by Culex mosquitoes, with pigs and water birds involved in transmission cycles.</li>
        </ul>

        <h3>Tick-Borne Transmission</h3>
        <ul>
            <li>Tick-borne encephalitis virus is transmitted through infected ticks.</li>
            <li>Kyasanur Forest disease virus is transmitted mainly by infected ticks.</li>
        </ul>

        <h2>7. Dengue Virus Infection</h2>
        <p>Dengue is an important mosquito-borne viral disease caused by dengue virus. There are four recognised serotypes: DENV-1, DENV-2, DENV-3 and DENV-4.</p>

        <h3>Clinical Features</h3>
        <ul>
            <li>Sudden high fever.</li>
            <li>Severe headache.</li>
            <li>Retro-orbital pain.</li>
            <li>Muscle and joint pain.</li>
            <li>Nausea and vomiting.</li>
            <li>Maculopapular rash.</li>
            <li>Leukopenia and thrombocytopenia may occur.</li>
        </ul>

        <p>Dengue is sometimes called break-bone fever because of the severe muscle and joint pain associated with the illness.</p>

        <h3>Severe Dengue</h3>
        <p>Severe dengue may involve:</p>
        <ul>
            <li>Severe plasma leakage.</li>
            <li>Shock due to intravascular fluid loss.</li>
            <li>Severe bleeding.</li>
            <li>Severe organ involvement, including liver, heart or central nervous system complications.</li>
        </ul>

        <h3>Antibody-Dependent Enhancement (ADE)</h3>
        <p>In some circumstances, antibodies from a previous dengue infection may bind to a different dengue serotype without adequately neutralising it. These antibody-virus complexes can facilitate viral entry into certain immune cells through Fc receptors.</p>

        <p>This phenomenon, called <strong>antibody-dependent enhancement</strong>, is one proposed mechanism contributing to the increased risk of severe dengue during some secondary infections.</p>

        <h2>8. Yellow Fever</h2>
        <p>Yellow fever is an acute viral haemorrhagic disease caused by yellow fever virus. It is transmitted by infected mosquitoes.</p>

        <h3>Clinical Features</h3>
        <ul>
            <li>Fever and headache.</li>
            <li>Muscle pain, particularly back pain.</li>
            <li>Nausea and vomiting.</li>
            <li>Jaundice due to liver involvement.</li>
            <li>Haemorrhage in severe cases.</li>
            <li>Renal impairment and shock in severe disease.</li>
        </ul>

        <p>Some patients progress to a severe toxic phase following an initial period of improvement.</p>

        <h3>Prevention</h3>
        <ul>
            <li>Live attenuated yellow fever vaccine, strain 17D.</li>
            <li>Mosquito control.</li>
            <li>Personal protection against mosquito bites.</li>
            <li>Vaccination requirements for international travel where applicable.</li>
        </ul>

        <h2>9. Zika Virus Infection</h2>
        <p>Zika virus is transmitted mainly by Aedes mosquitoes. It can also be transmitted sexually and from an infected pregnant woman to her fetus.</p>

        <h3>Clinical Features</h3>
        <ul>
            <li>Low-grade fever.</li>
            <li>Maculopapular rash.</li>
            <li>Conjunctivitis.</li>
            <li>Joint pain.</li>
            <li>Muscle pain and headache.</li>
        </ul>

        <p>Many infections are asymptomatic or cause mild illness.</p>

        <h3>Congenital Zika Syndrome</h3>
        <p>Maternal infection during pregnancy can cause congenital abnormalities, collectively referred to as congenital Zika syndrome.</p>
        <ul>
            <li>Severe microcephaly.</li>
            <li>Brain abnormalities and intracranial calcifications.</li>
            <li>Eye abnormalities.</li>
            <li>Joint contractures.</li>
            <li>Neurological and developmental impairment.</li>
        </ul>

        <p>Zika infection has also been associated with Guillain–Barré syndrome in some patients.</p>

        <h2>10. West Nile Virus</h2>
        <p>West Nile virus is transmitted mainly through the bite of infected Culex mosquitoes. Birds are important reservoir and amplification hosts.</p>

        <h3>Clinical Features</h3>
        <ul>
            <li>Many infections are asymptomatic.</li>
            <li>West Nile fever may cause fever, headache, fatigue and muscle pain.</li>
            <li>Some patients develop meningitis or encephalitis.</li>
            <li>Acute flaccid paralysis may occur in severe neuroinvasive disease.</li>
        </ul>

        <h2>11. Japanese Encephalitis</h2>
        <p>Japanese encephalitis virus is transmitted by Culex mosquitoes. Pigs and water birds are important hosts in its natural transmission cycle.</p>

        <h3>Clinical Features</h3>
        <ul>
            <li>Fever and headache.</li>
            <li>Vomiting.</li>
            <li>Altered consciousness.</li>
            <li>Seizures, particularly in children.</li>
            <li>Encephalitis.</li>
            <li>Neurological disability may persist in survivors.</li>
        </ul>

        <h2>12. Laboratory Diagnosis</h2>
        <ul>
            <li><strong>RT-PCR:</strong> Detects viral RNA, particularly during early infection and in appropriate specimens.</li>
            <li><strong>IgM antibody testing:</strong> Useful for diagnosing several flavivirus infections.</li>
            <li><strong>IgG antibody testing:</strong> May indicate previous infection or vaccination.</li>
            <li><strong>PRNT:</strong> Plaque reduction neutralisation testing can help distinguish flaviviruses when antibody cross-reactivity complicates interpretation.</li>
            <li><strong>Full blood count:</strong> May show leukopenia and thrombocytopenia in dengue.</li>
            <li><strong>Liver function tests:</strong> May show elevated liver enzymes, particularly in severe yellow fever and dengue.</li>
        </ul>

        <p>Flavivirus antibodies can cross-react. Results should therefore be interpreted alongside symptoms, vaccination history, epidemiological exposure and confirmatory testing where indicated.</p>

        <h2>13. Treatment</h2>
        <p>There is no routinely approved specific antiviral treatment for most common flavivirus infections. Management is mainly supportive.</p>

        <h3>Dengue</h3>
        <ul>
            <li>Careful fluid management.</li>
            <li>Paracetamol for fever and pain.</li>
            <li>Monitor warning signs, haematocrit and platelet trends where indicated.</li>
            <li>Manage shock and severe bleeding promptly.</li>
            <li>Avoid aspirin and NSAIDs because of bleeding risk.</li>
        </ul>

        <h3>Yellow Fever</h3>
        <ul>
            <li>Supportive treatment.</li>
            <li>Careful management of liver and renal complications.</li>
            <li>Management of bleeding, shock and organ dysfunction.</li>
        </ul>

        <h3>Zika, West Nile and Japanese Encephalitis</h3>
        <ul>
            <li>Supportive treatment.</li>
            <li>Management of neurological complications.</li>
            <li>Intensive care may be required in severe cases.</li>
        </ul>

        <h2>14. Prevention and Control</h2>
        <ul>
            <li>Eliminate mosquito breeding sites.</li>
            <li>Use mosquito repellents.</li>
            <li>Wear protective clothing.</li>
            <li>Use window screens and insecticide-treated nets where appropriate.</li>
            <li>Apply community vector-control measures.</li>
            <li>Use available vaccines where indicated.</li>
        </ul>

        <h3>Important Flavivirus Vaccines</h3>
        <ul>
            <li><strong>Yellow fever:</strong> Live attenuated 17D vaccine.</li>
            <li><strong>Japanese encephalitis:</strong> Several vaccines are available, depending on the country and immunisation programme.</li>
            <li><strong>Dengue:</strong> Vaccines are available in selected countries for specific populations and under defined eligibility criteria. They are not universally suitable for everyone.</li>
            <li><strong>Tick-borne encephalitis:</strong> Inactivated vaccines are available in countries where the disease is endemic.</li>
        </ul>

        <h2>15. Important Differences Between Major Flaviviruses</h2>
        <table>
            <tr>
                <th>Virus</th>
                <th>Transmission</th>
                <th>Characteristic disease</th>
            </tr>
            <tr>
                <td>Dengue</td>
                <td>Aedes mosquitoes</td>
                <td>Fever, severe joint pain, plasma leakage and bleeding</td>
            </tr>
            <tr>
                <td>Yellow fever</td>
                <td>Mosquitoes</td>
                <td>Fever, jaundice and haemorrhage</td>
            </tr>
            <tr>
                <td>Zika</td>
                <td>Aedes mosquitoes, sexual and vertical transmission</td>
                <td>Rash, conjunctivitis and congenital abnormalities</td>
            </tr>
            <tr>
                <td>West Nile</td>
                <td>Culex mosquitoes</td>
                <td>Fever and encephalitis</td>
            </tr>
            <tr>
                <td>Japanese encephalitis</td>
                <td>Culex mosquitoes</td>
                <td>Encephalitis</td>
            </tr>
            <tr>
                <td>Tick-borne encephalitis</td>
                <td>Ticks</td>
                <td>Meningitis and encephalitis</td>
            </tr>
            <tr>
                <td>Kyasanur Forest disease</td>
                <td>Ticks</td>
                <td>Haemorrhagic febrile illness</td>
            </tr>
        </table>

        <h2>16. Important Examination Points</h2>
        <ul>
            <li>Flaviviruses belong to the family Flaviviridae.</li>
            <li>They are enveloped positive-sense single-stranded RNA viruses.</li>
            <li>The E glycoprotein is important for attachment and membrane fusion.</li>
            <li>Dengue has four recognised serotypes.</li>
            <li>Antibody-dependent enhancement is associated with increased risk of severe dengue in some secondary infections.</li>
            <li>Yellow fever causes jaundice and may cause haemorrhage.</li>
            <li>Zika infection during pregnancy can cause congenital abnormalities.</li>
            <li>West Nile virus and Japanese encephalitis virus can cause encephalitis.</li>
            <li>Most flavivirus infections are managed with supportive treatment.</li>
            <li>Yellow fever vaccination provides important protection against yellow fever.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Flaviviruses</h2>

        <h3>1. Classification</h3>
        <ul>
            <li>Family: Flaviviridae.</li>
            <li>Genus: Flavivirus.</li>
            <li>Important viruses: Dengue, yellow fever, Zika, West Nile and Japanese encephalitis viruses.</li>
        </ul>

        <h3>2. General Properties</h3>
        <ul>
            <li>Enveloped.</li>
            <li>Positive-sense single-stranded RNA.</li>
            <li>Replication occurs in the cytoplasm.</li>
            <li>Many are mosquito- or tick-borne.</li>
            <li>E glycoprotein mediates attachment and membrane fusion.</li>
        </ul>

        <h3>3. Important Viruses and Diseases</h3>
        <ul>
            <li><strong>Dengue:</strong> Fever, retro-orbital pain, joint pain and possible severe plasma leakage.</li>
            <li><strong>Yellow fever:</strong> Fever, jaundice and haemorrhage.</li>
            <li><strong>Zika:</strong> Rash, conjunctivitis and congenital abnormalities.</li>
            <li><strong>West Nile:</strong> Fever and possible encephalitis.</li>
            <li><strong>Japanese encephalitis:</strong> Severe neurological disease.</li>
            <li><strong>Tick-borne encephalitis:</strong> Tick-transmitted neurological disease.</li>
            <li><strong>Kyasanur Forest disease:</strong> Tick-borne haemorrhagic illness.</li>
        </ul>

        <h3>4. Dengue</h3>
        <ul>
            <li>Four serotypes: DENV-1, DENV-2, DENV-3 and DENV-4.</li>
            <li>Vector: Aedes mosquitoes.</li>
            <li>Severe dengue can cause plasma leakage, shock and severe bleeding.</li>
            <li>Antibody-dependent enhancement may contribute to severe secondary infection.</li>
            <li>Avoid aspirin and NSAIDs because of bleeding risk.</li>
        </ul>

        <h3>5. Yellow Fever</h3>
        <ul>
            <li>Causes fever, jaundice and possible haemorrhage.</li>
            <li>Severe disease can involve liver and kidney failure.</li>
            <li>Prevented by the live attenuated 17D vaccine.</li>
        </ul>

        <h3>6. Zika Virus</h3>
        <ul>
            <li>Primarily transmitted by Aedes mosquitoes.</li>
            <li>Can also spread sexually and vertically.</li>
            <li>May cause rash, conjunctivitis and arthralgia.</li>
            <li>Congenital infection may cause microcephaly and other brain abnormalities.</li>
            <li>Associated with Guillain–Barré syndrome.</li>
        </ul>

        <h3>7. West Nile and Japanese Encephalitis</h3>
        <ul>
            <li>West Nile: Culex mosquitoes; birds are important reservoir hosts.</li>
            <li>Japanese encephalitis: Culex mosquitoes; pigs and water birds are involved in transmission cycles.</li>
            <li>Both can cause encephalitis.</li>
        </ul>

        <h3>8. Diagnosis</h3>
        <ul>
            <li>RT-PCR for viral RNA.</li>
            <li>IgM antibody testing.</li>
            <li>IgG antibody testing.</li>
            <li>PRNT where cross-reactive antibodies complicate interpretation.</li>
            <li>Full blood count and liver function tests help assess complications.</li>
        </ul>

        <h3>9. Treatment and Prevention</h3>
        <ul>
            <li>Mostly supportive treatment.</li>
            <li>Careful fluid management in dengue.</li>
            <li>Avoid aspirin and NSAIDs in suspected dengue.</li>
            <li>Mosquito and tick control.</li>
            <li>Vaccination against yellow fever and Japanese encephalitis where indicated.</li>
            <li>Dengue vaccination depends on vaccine type, eligibility and national guidance.</li>
        </ul>

        <h3>10. Common Examination Questions</h3>
        <ol>
            <li><strong>Which family contains dengue virus?</strong> Flaviviridae.</li>
            <li><strong>What is the genome of flaviviruses?</strong> Positive-sense single-stranded RNA.</li>
            <li><strong>Which protein mediates attachment and membrane fusion?</strong> E glycoprotein.</li>
            <li><strong>How many dengue serotypes are recognised?</strong> Four.</li>
            <li><strong>Which mosquito commonly transmits dengue?</strong> Aedes aegypti.</li>
            <li><strong>What is antibody-dependent enhancement?</strong> Antibody-mediated facilitation of viral entry into susceptible immune cells.</li>
            <li><strong>Which flavivirus causes yellow fever?</strong> Yellow fever virus.</li>
            <li><strong>Which flavivirus is associated with congenital microcephaly?</strong> Zika virus.</li>
            <li><strong>Which flaviviruses commonly cause encephalitis?</strong> West Nile and Japanese encephalitis viruses.</li>
            <li><strong>Which vaccine prevents yellow fever?</strong> Live attenuated 17D vaccine.</li>
        </ol>

        <h3>Key Take-Home Message</h3>
        <p>Flaviviruses are enveloped positive-sense RNA viruses transmitted mainly by mosquitoes and ticks. Important diseases include dengue, yellow fever, Zika and viral encephalitis. Diagnosis depends on appropriate molecular and serological tests, while prevention relies on vector control and vaccination where available.</p>
    `
},

{
    id: "retroviruses-htlv",
    title: "39. Retroviruses: HTLV and Other Human Retroviruses",

    detail: `
        <h2>1. Introduction</h2>
        <p>Retroviruses are RNA viruses belonging to the family <strong>Retroviridae</strong>. They possess a unique enzyme called reverse transcriptase, which converts their RNA genome into DNA.</p>

        <p>The viral DNA integrates into the host cell genome, allowing persistent infection. Human immunodeficiency virus (HIV) is the best-known human retrovirus. Other medically important human retroviruses include Human T-cell Lymphotropic Virus types 1 and 2 (HTLV-1 and HTLV-2).</p>

        <h2>2. Classification of Retroviruses</h2>
        <p>The family Retroviridae is divided into two subfamilies:</p>

        <h3>A. Orthoretrovirinae</h3>
        <ul>
            <li><strong>Lentivirus:</strong> Includes HIV-1 and HIV-2.</li>
            <li><strong>Deltaretrovirus:</strong> Includes HTLV-1 and HTLV-2.</li>
            <li><strong>Alpharetrovirus:</strong> Mainly animal retroviruses.</li>
            <li><strong>Betaretrovirus:</strong> Mainly animal retroviruses.</li>
            <li><strong>Gammaretrovirus:</strong> Includes several animal retroviruses.</li>
            <li><strong>Epsilonretrovirus:</strong> Includes animal retroviruses.</li>
        </ul>

        <h3>B. Spumaretrovirinae</h3>
        <ul>
            <li>Includes foamy viruses, which are primarily associated with animal infections.</li>
            <li>Human infection with simian foamy viruses has been documented, but a clear disease association has not been established.</li>
        </ul>

        <h2>3. General Properties of Retroviruses</h2>
        <ul>
            <li>Enveloped viruses.</li>
            <li>Contain two copies of positive-sense single-stranded RNA.</li>
            <li>Possess reverse transcriptase.</li>
            <li>Contain an integrase enzyme.</li>
            <li>Contain a protease enzyme.</li>
            <li>Replication involves a DNA intermediate.</li>
            <li>Viral DNA integrates into the host cell chromosome as a provirus.</li>
            <li>Can establish persistent infections.</li>
        </ul>

        <h2>4. Structure of Retroviruses</h2>
        <ul>
            <li><strong>Envelope:</strong> Lipid membrane derived from the host cell.</li>
            <li><strong>Surface glycoproteins:</strong> Help the virus attach to host cells and enter them.</li>
            <li><strong>Matrix:</strong> Protein layer beneath the envelope.</li>
            <li><strong>Capsid:</strong> Protects the viral genome and enzymes.</li>
            <li><strong>Genome:</strong> Two copies of positive-sense single-stranded RNA.</li>
            <li><strong>Reverse transcriptase:</strong> Converts viral RNA into DNA.</li>
            <li><strong>Integrase:</strong> Inserts viral DNA into the host chromosome.</li>
            <li><strong>Protease:</strong> Processes viral polyproteins during maturation.</li>
        </ul>

        <h2>5. Important Retroviral Genes</h2>
        <ul>
            <li><strong>gag:</strong> Encodes structural proteins, including matrix and capsid proteins.</li>
            <li><strong>pol:</strong> Encodes reverse transcriptase, integrase and protease.</li>
            <li><strong>env:</strong> Encodes envelope glycoproteins.</li>
        </ul>

        <p>HTLV-1 also contains regulatory genes, including <strong>tax</strong> and <strong>rex</strong>, which influence viral gene expression and host-cell processes.</p>

        <h2>6. Replication Cycle</h2>
        <ol>
            <li><strong>Attachment:</strong> Viral envelope proteins interact with receptors on susceptible host cells.</li>
            <li><strong>Entry:</strong> The viral envelope fuses with the host cell membrane.</li>
            <li><strong>Uncoating:</strong> Viral RNA and enzymes are released into the cell.</li>
            <li><strong>Reverse transcription:</strong> Reverse transcriptase converts the viral RNA into double-stranded DNA.</li>
            <li><strong>Integration:</strong> Integrase inserts viral DNA into the host cell chromosome.</li>
            <li><strong>Transcription:</strong> Host cell machinery produces viral RNA from the integrated provirus.</li>
            <li><strong>Translation:</strong> Viral proteins are synthesized using host ribosomes.</li>
            <li><strong>Assembly:</strong> Viral RNA and proteins assemble near the cell membrane.</li>
            <li><strong>Budding:</strong> Immature viral particles acquire their envelopes.</li>
            <li><strong>Maturation:</strong> Viral protease processes polyproteins to produce mature infectious particles.</li>
        </ol>

        <h2>7. Human T-cell Lymphotropic Virus (HTLV)</h2>
        <p>HTLV is a human retrovirus belonging to the genus <strong>Deltaretrovirus</strong>. It primarily infects T lymphocytes, particularly CD4-positive T cells in HTLV-1 infection.</p>

        <h3>Important Types</h3>
        <ul>
            <li><strong>HTLV-1:</strong> Associated with adult T-cell leukaemia/lymphoma and HTLV-1-associated myelopathy.</li>
            <li><strong>HTLV-2:</strong> Usually less clearly associated with disease, although neurological and other clinical associations have been reported.</li>
            <li><strong>HTLV-3 and HTLV-4:</strong> Rare human infections, mainly documented in parts of Central Africa; their clinical significance remains uncertain.</li>
        </ul>

        <h2>8. Transmission of HTLV</h2>
        <p>HTLV is transmitted through infected lymphocytes and infected body fluids.</p>
        <ul>
            <li><strong>Sexual transmission:</strong> Particularly through unprotected sexual contact.</li>
            <li><strong>Blood transmission:</strong> Through contaminated blood transfusions and sharing contaminated needles.</li>
            <li><strong>Mother-to-child transmission:</strong> Mainly through prolonged breastfeeding.</li>
            <li><strong>Organ transplantation:</strong> Transmission can occur through infected donor organs.</li>
        </ul>

        <p>HTLV is not generally transmitted through casual contact, hugging, sharing utensils or ordinary social interaction.</p>

        <h2>9. Pathogenesis of HTLV-1</h2>
        <p>HTLV-1 primarily infects CD4-positive T lymphocytes. It can establish lifelong infection through integration of its viral DNA into host cells.</p>

        <h3>Important Viral Proteins</h3>
        <ul>
            <li><strong>Tax:</strong> Activates viral transcription and alters host-cell signalling pathways, promoting T-cell proliferation and genetic instability.</li>
            <li><strong>HBZ:</strong> HTLV-1 basic leucine zipper factor; contributes to viral persistence and proliferation of infected cells.</li>
            <li><strong>Rex:</strong> Regulates the processing and export of viral RNA.</li>
        </ul>

        <p>Over many years, genetic and cellular changes may accumulate in infected T cells. In a small proportion of infected individuals, this can lead to malignant transformation.</p>

        <h2>10. Adult T-cell Leukaemia/Lymphoma (ATLL)</h2>
        <p>Adult T-cell leukaemia/lymphoma is an aggressive malignancy associated with chronic HTLV-1 infection.</p>

        <h3>Clinical Features</h3>
        <ul>
            <li>Generalised lymphadenopathy.</li>
            <li>Skin lesions or skin infiltration.</li>
            <li>Hepatosplenomegaly.</li>
            <li>Hypercalcaemia.</li>
            <li>Bone lesions.</li>
            <li>Weight loss and constitutional symptoms.</li>
            <li>Recurrent opportunistic infections in some patients.</li>
        </ul>

        <h3>Characteristic Laboratory Finding</h3>
        <p>Malignant T lymphocytes may show multilobulated nuclei, producing cells commonly described as <strong>flower cells</strong>.</p>

        <h2>11. HTLV-1-Associated Myelopathy (HAM/TSP)</h2>
        <p>HTLV-1-associated myelopathy, also called tropical spastic paraparesis, is a chronic inflammatory neurological disease.</p>

        <h3>Clinical Features</h3>
        <ul>
            <li>Progressive weakness of the lower limbs.</li>
            <li>Spasticity and increased muscle tone.</li>
            <li>Difficulty walking.</li>
            <li>Hyperreflexia.</li>
            <li>Extensor plantar responses.</li>
            <li>Bladder dysfunction, including urinary urgency.</li>
            <li>Back pain and sensory symptoms may occur.</li>
        </ul>

        <h2>12. Other Clinical Associations</h2>
        <p>HTLV-1 has also been associated with:</p>
        <ul>
            <li>HTLV-1-associated uveitis.</li>
            <li>Infective dermatitis associated with HTLV-1.</li>
            <li>Inflammatory pulmonary conditions.</li>
            <li>Strongyloides stercoralis hyperinfection or disseminated disease.</li>
        </ul>

        <h2>13. Laboratory Diagnosis</h2>

        <h3>Screening Tests</h3>
        <ul>
            <li><strong>ELISA or chemiluminescent immunoassays:</strong> Detect antibodies against HTLV-1 and HTLV-2.</li>
            <li>Screening tests are sensitive but reactive results require appropriate confirmation.</li>
        </ul>

        <h3>Confirmatory Tests</h3>
        <ul>
            <li><strong>Line immunoassay:</strong> Helps distinguish HTLV-1 and HTLV-2 infections.</li>
            <li><strong>Western blot:</strong> May be used in some diagnostic algorithms.</li>
            <li><strong>PCR:</strong> Detects proviral DNA in infected cells and can help distinguish HTLV types.</li>
        </ul>

        <h3>Diagnosis of ATLL</h3>
        <ul>
            <li>Peripheral blood film showing atypical lymphocytes, including flower cells.</li>
            <li>Full blood count and serum calcium measurement.</li>
            <li>Immunophenotyping of malignant lymphocytes.</li>
            <li>Histopathological examination of tissue when indicated.</li>
            <li>Evidence of HTLV-1 infection.</li>
        </ul>

        <h2>14. Treatment</h2>
        <p>There is no treatment that reliably eradicates HTLV infection from the body. Management depends on the associated clinical condition.</p>

        <h3>Adult T-cell Leukaemia/Lymphoma</h3>
        <ul>
            <li>Specialist haematological assessment.</li>
            <li>Combination chemotherapy for selected patients.</li>
            <li>Antiviral and immunomodulatory approaches may be considered in selected disease subtypes.</li>
            <li>Allogeneic haematopoietic stem cell transplantation may be appropriate for selected patients.</li>
        </ul>

        <h3>HTLV-1-Associated Myelopathy</h3>
        <ul>
            <li>Physiotherapy and rehabilitation.</li>
            <li>Management of spasticity.</li>
            <li>Treatment of bladder dysfunction.</li>
            <li>Specialist-directed immunomodulatory treatment in selected patients.</li>
        </ul>

        <h2>15. Prevention and Control</h2>
        <ul>
            <li>Screening donated blood for HTLV where recommended by national policy.</li>
            <li>Safe injection practices and avoidance of shared needles.</li>
            <li>Safer sexual practices, including condom use.</li>
            <li>Testing and counselling of infected pregnant women.</li>
            <li>Guidance on infant feeding for mothers with HTLV-1, based on local public-health recommendations and available safe feeding alternatives.</li>
            <li>Screening organ donors according to applicable policies.</li>
        </ul>

        <p>There is currently no licensed vaccine for HTLV-1.</p>

        <h2>16. Comparison Between HIV and HTLV</h2>
        <table>
            <tr>
                <th>Feature</th>
                <th>HIV</th>
                <th>HTLV-1</th>
            </tr>
            <tr>
                <td>Genus</td>
                <td>Lentivirus</td>
                <td>Deltaretrovirus</td>
            </tr>
            <tr>
                <td>Main target cells</td>
                <td>CD4-positive T cells and other immune cells</td>
                <td>Mainly CD4-positive T lymphocytes</td>
            </tr>
            <tr>
                <td>Main disease</td>
                <td>AIDS</td>
                <td>Adult T-cell leukaemia/lymphoma and myelopathy</td>
            </tr>
            <tr>
                <td>Effect on immune cells</td>
                <td>Progressive immune dysfunction and CD4-cell depletion</td>
                <td>Persistent infection and proliferation of infected T cells</td>
            </tr>
            <tr>
                <td>Transmission</td>
                <td>Sexual, blood-borne and vertical</td>
                <td>Sexual, blood-borne and mainly breastfeeding-related vertical transmission</td>
            </tr>
            <tr>
                <td>Vaccine</td>
                <td>No licensed vaccine</td>
                <td>No licensed vaccine</td>
            </tr>
        </table>

        <h2>17. Important Examination Points</h2>
        <ul>
            <li>Retroviruses possess reverse transcriptase.</li>
            <li>They contain two copies of positive-sense single-stranded RNA.</li>
            <li>Viral DNA integrates into the host genome as a provirus.</li>
            <li>The gag, pol and env genes encode important structural and enzymatic proteins.</li>
            <li>HTLV-1 belongs to the genus Deltaretrovirus.</li>
            <li>HTLV-1 is associated with adult T-cell leukaemia/lymphoma.</li>
            <li>HTLV-1 is also associated with tropical spastic paraparesis.</li>
            <li>Flower cells are characteristic of adult T-cell leukaemia/lymphoma.</li>
            <li>HTLV-1 is transmitted through sexual contact, infected blood and breastfeeding.</li>
            <li>There is no licensed HTLV vaccine.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Retroviruses, HTLV and Other Human Retroviruses</h2>

        <h3>1. General Properties</h3>
        <ul>
            <li>Family: Retroviridae.</li>
            <li>Enveloped viruses.</li>
            <li>Two copies of positive-sense single-stranded RNA.</li>
            <li>Possess reverse transcriptase, integrase and protease.</li>
            <li>Form a DNA intermediate that integrates into the host genome.</li>
        </ul>

        <h3>2. Important Genes</h3>
        <ul>
            <li><strong>gag:</strong> Structural proteins.</li>
            <li><strong>pol:</strong> Reverse transcriptase, integrase and protease.</li>
            <li><strong>env:</strong> Envelope glycoproteins.</li>
            <li><strong>tax:</strong> HTLV-1 regulatory protein involved in viral transcription and host-cell signalling.</li>
            <li><strong>HBZ:</strong> Contributes to HTLV-1 persistence and infected-cell proliferation.</li>
        </ul>

        <h3>3. Replication</h3>
        <ol>
            <li>Attachment and entry.</li>
            <li>Uncoating.</li>
            <li>Reverse transcription of RNA into DNA.</li>
            <li>Integration into the host genome.</li>
            <li>Viral RNA transcription.</li>
            <li>Protein synthesis.</li>
            <li>Assembly, budding and maturation.</li>
        </ol>

        <h3>4. HTLV Classification</h3>
        <ul>
            <li>HTLV-1 and HTLV-2 belong to genus Deltaretrovirus.</li>
            <li>HTLV-1 is associated with malignancy and neurological disease.</li>
            <li>HTLV-2 has less clearly established disease associations.</li>
        </ul>

        <h3>5. HTLV Transmission</h3>
        <ul>
            <li>Sexual contact.</li>
            <li>Infected blood and contaminated needles.</li>
            <li>Mother-to-child transmission, particularly through breastfeeding.</li>
            <li>Infected organ transplantation.</li>
        </ul>

        <h3>6. Major Diseases Associated with HTLV-1</h3>

        <p><strong>A. Adult T-cell leukaemia/lymphoma</strong></p>
        <ul>
            <li>Malignant proliferation of T lymphocytes.</li>
            <li>Generalised lymphadenopathy.</li>
            <li>Skin lesions.</li>
            <li>Hypercalcaemia.</li>
            <li>Flower-shaped malignant lymphocytes.</li>
        </ul>

        <p><strong>B. HTLV-1-associated myelopathy</strong></p>
        <ul>
            <li>Also called tropical spastic paraparesis.</li>
            <li>Progressive lower-limb weakness.</li>
            <li>Spasticity and hyperreflexia.</li>
            <li>Difficulty walking.</li>
            <li>Bladder dysfunction.</li>
        </ul>

        <h3>7. Diagnosis</h3>
        <ul>
            <li>Screening: ELISA or chemiluminescent immunoassay.</li>
            <li>Confirmation: Line immunoassay or Western blot, depending on the diagnostic algorithm.</li>
            <li>PCR: Detects proviral DNA and helps distinguish HTLV types.</li>
            <li>ATLL: Blood film, immunophenotyping and tissue examination where indicated.</li>
        </ul>

        <h3>8. Treatment</h3>
        <ul>
            <li>No reliably curative treatment for HTLV infection itself.</li>
            <li>ATLL: Specialist-directed chemotherapy and selected additional treatments.</li>
            <li>Myelopathy: Rehabilitation, symptom control and selected immunomodulatory treatment.</li>
        </ul>

        <h3>9. Prevention</h3>
        <ul>
            <li>Screening donated blood where recommended.</li>
            <li>Safe injection practices.</li>
            <li>Safer sexual practices.</li>
            <li>Maternal counselling and infant-feeding guidance.</li>
            <li>No licensed HTLV vaccine is currently available.</li>
        </ul>

        <h3>10. Common Examination Questions</h3>
        <ol>
            <li><strong>What enzyme converts retroviral RNA into DNA?</strong> Reverse transcriptase.</li>
            <li><strong>What is a provirus?</strong> Viral DNA integrated into the host cell genome.</li>
            <li><strong>Which genes encode structural proteins and enzymes?</strong> gag and pol.</li>
            <li><strong>Which gene encodes envelope proteins?</strong> env.</li>
            <li><strong>Which genus contains HTLV-1?</strong> Deltaretrovirus.</li>
            <li><strong>Which malignancy is associated with HTLV-1?</strong> Adult T-cell leukaemia/lymphoma.</li>
            <li><strong>Which neurological disease is associated with HTLV-1?</strong> HTLV-1-associated myelopathy or tropical spastic paraparesis.</li>
            <li><strong>What are flower cells?</strong> Abnormal multilobulated lymphocytes associated with adult T-cell leukaemia/lymphoma.</li>
            <li><strong>What is the major route of mother-to-child HTLV-1 transmission?</strong> Breastfeeding.</li>
            <li><strong>Is there a licensed HTLV vaccine?</strong> No.</li>
        </ol>

        <h3>Key Take-Home Message</h3>
        <p>Retroviruses use reverse transcriptase to convert RNA into DNA, which integrates into the host genome. HTLV-1 is particularly important because it can cause adult T-cell leukaemia/lymphoma and tropical spastic paraparesis. Diagnosis relies on serological screening with confirmatory testing, while prevention focuses on reducing sexual, blood-borne and mother-to-child transmission.</p>
    `
},

{
    id: "emerging-reemerging-viral-infections",
    title: "40. Emerging and Re-emerging Viral Infections",

    detail: `
        <h2>1. Introduction</h2>
        <p>Emerging and re-emerging viral infections are important public-health challenges worldwide. They can cause outbreaks, epidemics and pandemics, resulting in significant morbidity, mortality and economic disruption.</p>

        <p>Understanding these infections requires knowledge of viral evolution, zoonotic transmission, environmental changes, international travel and public-health preparedness.</p>

        <h2>2. Definitions</h2>

        <h3>A. Emerging Viral Infections</h3>
        <p>Emerging viral infections are infections that have newly appeared in a population or have existed previously but are rapidly increasing in incidence or geographic distribution.</p>

        <p>Examples include:</p>
        <ul>
            <li>COVID-19 caused by SARS-CoV-2.</li>
            <li>Nipah virus infection.</li>
            <li>Mpox in newly affected populations or regions.</li>
            <li>Newly recognised or evolving influenza strains.</li>
        </ul>

        <h3>B. Re-emerging Viral Infections</h3>
        <p>Re-emerging viral infections are previously recognised infections that return or increase in frequency after a period of reduced incidence or control.</p>

        <p>Examples include:</p>
        <ul>
            <li>Measles outbreaks in populations with reduced vaccination coverage.</li>
            <li>Yellow fever outbreaks in susceptible populations.</li>
            <li>Dengue outbreaks in areas with increasing mosquito transmission.</li>
            <li>Polio outbreaks where poliovirus transmission has not been interrupted.</li>
        </ul>

        <h2>3. Factors Responsible for Emerging Viral Infections</h2>

        <h3>A. Viral Genetic Changes</h3>
        <ul>
            <li>Mutations can alter viral properties.</li>
            <li>Antigenic variation may reduce recognition by existing immunity.</li>
            <li>Recombination and reassortment can generate viruses with new genetic combinations.</li>
            <li>Some changes may affect transmissibility, tissue tropism or immune escape.</li>
        </ul>

        <h3>B. Zoonotic Transmission</h3>
        <p>Zoonotic infections are diseases transmitted from animals to humans.</p>
        <ul>
            <li>Human contact with infected wild animals.</li>
            <li>Exposure to infected domestic animals.</li>
            <li>Consumption or handling of contaminated animal products.</li>
            <li>Expansion of human settlements into wildlife habitats.</li>
            <li>Changes in animal populations and ecosystems.</li>
        </ul>

        <h3>C. Environmental and Climatic Changes</h3>
        <ul>
            <li>Changes in temperature and rainfall can affect mosquito and tick distribution.</li>
            <li>Deforestation may increase human exposure to wildlife reservoirs.</li>
            <li>Flooding may increase exposure to contaminated environments.</li>
            <li>Changing ecological conditions can alter transmission patterns.</li>
        </ul>

        <h3>D. Population Movement and International Travel</h3>
        <ul>
            <li>International travel can spread infections between countries.</li>
            <li>Migration may introduce infections into susceptible communities.</li>
            <li>Large gatherings can facilitate transmission.</li>
            <li>Urban crowding may increase the spread of respiratory and other infections.</li>
        </ul>

        <h3>E. Reduced Vaccination Coverage</h3>
        <ul>
            <li>Vaccine hesitancy.</li>
            <li>Weak immunisation programmes.</li>
            <li>Conflict and displacement.</li>
            <li>Interrupted vaccine supply.</li>
            <li>Limited access to healthcare services.</li>
        </ul>

        <h3>F. Weak Public-Health Systems</h3>
        <ul>
            <li>Delayed disease recognition.</li>
            <li>Limited laboratory diagnostic capacity.</li>
            <li>Poor infection prevention and control.</li>
            <li>Inadequate surveillance systems.</li>
            <li>Shortages of healthcare workers and essential supplies.</li>
        </ul>

        <h2>4. Zoonotic Viral Infections</h2>
        <p>Many emerging viral infections originate in animals. A virus may cross the species barrier and establish infection in humans. This process is called zoonotic spillover.</p>

        <h3>Important Examples</h3>
        <ul>
            <li><strong>Ebola virus:</strong> A filovirus associated with severe viral haemorrhagic disease.</li>
            <li><strong>Marburg virus:</strong> A filovirus that causes severe haemorrhagic fever.</li>
            <li><strong>Nipah virus:</strong> A henipavirus associated with respiratory disease and encephalitis.</li>
            <li><strong>Hendra virus:</strong> A henipavirus associated with severe disease in horses and occasional human infections.</li>
            <li><strong>Mpox virus:</strong> An orthopoxvirus that causes a febrile illness with characteristic skin lesions.</li>
            <li><strong>Avian influenza viruses:</strong> Animal influenza viruses that can occasionally infect humans.</li>
        </ul>

        <h2>5. Important Emerging Viral Infections</h2>

        <h3>A. Coronavirus Disease 2019 (COVID-19)</h3>
        <p>COVID-19 is caused by severe acute respiratory syndrome coronavirus 2 (SARS-CoV-2), an enveloped positive-sense single-stranded RNA virus belonging to the family Coronaviridae.</p>

        <h4>Transmission</h4>
        <ul>
            <li>Primarily through infectious respiratory particles.</li>
            <li>Transmission is increased in poorly ventilated indoor environments.</li>
            <li>Contact transmission may occur but is less important than respiratory transmission.</li>
        </ul>

        <h4>Clinical Features</h4>
        <ul>
            <li>Fever.</li>
            <li>Cough.</li>
            <li>Sore throat.</li>
            <li>Fatigue.</li>
            <li>Muscle pain.</li>
            <li>Loss or alteration of smell and taste in some patients.</li>
            <li>Shortness of breath and pneumonia in severe cases.</li>
        </ul>

        <h4>Complications</h4>
        <ul>
            <li>Severe pneumonia.</li>
            <li>Acute respiratory distress syndrome.</li>
            <li>Thromboembolic complications.</li>
            <li>Multiorgan dysfunction.</li>
            <li>Post-COVID condition in some individuals.</li>
        </ul>

        <h4>Diagnosis and Prevention</h4>
        <ul>
            <li>NAAT, including RT-PCR, detects viral RNA.</li>
            <li>Rapid antigen tests detect viral proteins.</li>
            <li>Vaccination reduces the risk of severe disease.</li>
            <li>Improved ventilation and respiratory hygiene reduce transmission.</li>
            <li>Appropriate treatment is based on disease severity and patient risk factors.</li>
        </ul>

        <h3>B. Ebola Virus Disease</h3>
        <p>Ebola virus belongs to the family Filoviridae and causes a severe systemic illness.</p>

        <h4>Transmission</h4>
        <ul>
            <li>Direct contact with blood and other body fluids of infected people.</li>
            <li>Contact with contaminated materials.</li>
            <li>Exposure to infected animals.</li>
            <li>Unsafe burial practices may contribute to transmission.</li>
        </ul>

        <h4>Clinical Features</h4>
        <ul>
            <li>Fever.</li>
            <li>Severe weakness and fatigue.</li>
            <li>Muscle pain and headache.</li>
            <li>Vomiting and diarrhoea.</li>
            <li>Abdominal pain.</li>
            <li>Bleeding may occur in some patients but is not universal.</li>
            <li>Shock and multiorgan dysfunction in severe disease.</li>
        </ul>

        <h4>Prevention and Control</h4>
        <ul>
            <li>Early identification and isolation of suspected cases.</li>
            <li>Strict infection prevention and control.</li>
            <li>Safe handling of body fluids and contaminated materials.</li>
            <li>Safe and dignified burial practices.</li>
            <li>Vaccination against Zaire ebolavirus where indicated and available.</li>
            <li>Specific monoclonal antibody treatment is available for eligible patients with Zaire ebolavirus disease.</li>
        </ul>

        <h3>C. Marburg Virus Disease</h3>
        <p>Marburg virus belongs to the family Filoviridae and causes a severe viral haemorrhagic illness.</p>

        <ul>
            <li>Natural reservoir: Egyptian fruit bats are an important reservoir.</li>
            <li>Transmission occurs through contact with infected blood and body fluids.</li>
            <li>Clinical features include fever, headache, muscle pain, vomiting and diarrhoea.</li>
            <li>Severe cases may develop shock and multiorgan dysfunction.</li>
            <li>Management is supportive, with intensive care where necessary.</li>
        </ul>

        <h3>D. Mpox</h3>
        <p>Mpox is caused by monkeypox virus, a member of the genus Orthopoxvirus in the family Poxviridae.</p>

        <h4>Transmission</h4>
        <ul>
            <li>Direct contact with infectious skin or mucosal lesions.</li>
            <li>Contact with contaminated materials.</li>
            <li>Close physical contact, including sexual contact.</li>
            <li>Transmission from infected animals to humans can occur.</li>
        </ul>

        <h4>Clinical Features</h4>
        <ul>
            <li>Fever and headache.</li>
            <li>Muscle pain and fatigue.</li>
            <li>Lymphadenopathy.</li>
            <li>Skin and mucosal lesions.</li>
            <li>Lesions may be painful and can involve the genital, oral or anorectal regions.</li>
        </ul>

        <h4>Diagnosis and Prevention</h4>
        <ul>
            <li>PCR testing of lesion material is the preferred diagnostic method.</li>
            <li>Avoid close contact with infectious lesions.</li>
            <li>Appropriate personal protective equipment in healthcare settings.</li>
            <li>Vaccination may be recommended for eligible high-risk groups during outbreaks.</li>
            <li>Supportive care is important; specific antiviral use depends on clinical circumstances and applicable guidance.</li>
        </ul>

        <h3>E. Nipah Virus Infection</h3>
        <p>Nipah virus is a zoonotic virus belonging to the genus Henipavirus in the family Paramyxoviridae.</p>

        <h4>Reservoir and Transmission</h4>
        <ul>
            <li>Fruit bats of the genus Pteropus are important natural reservoirs.</li>
            <li>Transmission can occur through contaminated food, particularly fruit products contaminated by infected bats.</li>
            <li>Contact with infected animals, including pigs, has caused transmission.</li>
            <li>Human-to-human transmission can occur through close contact with infected individuals and their secretions.</li>
        </ul>

        <h4>Clinical Features</h4>
        <ul>
            <li>Fever and headache.</li>
            <li>Vomiting and respiratory symptoms.</li>
            <li>Altered consciousness.</li>
            <li>Encephalitis and seizures.</li>
            <li>Severe neurological disease may progress rapidly.</li>
        </ul>

        <p>There is currently no widely licensed specific antiviral treatment or vaccine for Nipah virus infection. Management is mainly supportive and requires strict infection prevention and control.</p>

        <h2>6. Re-emerging Viral Infections</h2>

        <h3>A. Measles</h3>
        <p>Measles is caused by measles virus, a member of the family Paramyxoviridae.</p>
        <ul>
            <li>Highly contagious respiratory infection.</li>
            <li>Fever, cough, coryza and conjunctivitis.</li>
            <li>Koplik spots may appear on the buccal mucosa.</li>
            <li>Maculopapular rash usually spreads from the face downwards.</li>
            <li>Prevention through measles-containing vaccination.</li>
        </ul>

        <h3>B. Yellow Fever</h3>
        <p>Yellow fever is caused by yellow fever virus, a member of the family Flaviviridae.</p>
        <ul>
            <li>Transmitted by infected mosquitoes.</li>
            <li>May cause fever, jaundice, haemorrhage and organ dysfunction.</li>
            <li>Prevented through vaccination and mosquito control.</li>
        </ul>

        <h3>C. Dengue</h3>
        <p>Dengue is caused by dengue virus and transmitted mainly by Aedes mosquitoes.</p>
        <ul>
            <li>Causes fever, headache, rash and severe joint or muscle pain.</li>
            <li>Severe disease may cause plasma leakage and shock.</li>
            <li>Outbreaks are associated with mosquito breeding and population susceptibility.</li>
        </ul>

        <h3>D. Poliomyelitis</h3>
        <p>Poliomyelitis is caused by poliovirus, an enterovirus in the family Picornaviridae.</p>
        <ul>
            <li>Transmission occurs mainly through the faecal–oral route.</li>
            <li>Most infections are asymptomatic or mild.</li>
            <li>A small proportion develop acute flaccid paralysis.</li>
            <li>Vaccination is the main strategy for eradication.</li>
        </ul>

        <h2>7. Viral Surveillance and Outbreak Detection</h2>
        <p>Surveillance is the continuous collection, analysis and interpretation of health information for public-health action.</p>

        <h3>Important Surveillance Activities</h3>
        <ul>
            <li>Monitoring disease incidence and geographic distribution.</li>
            <li>Identifying unusual clusters of illness.</li>
            <li>Laboratory confirmation of suspected cases.</li>
            <li>Monitoring viral genetic changes through genomic surveillance.</li>
            <li>Contact tracing where appropriate.</li>
            <li>Sharing information between local, national and international public-health authorities.</li>
        </ul>

        <h2>8. Laboratory Diagnosis of Emerging Viral Infections</h2>
        <ul>
            <li><strong>RT-PCR or other NAAT:</strong> Detects viral genetic material.</li>
            <li><strong>Antigen detection:</strong> Identifies viral proteins in appropriate specimens.</li>
            <li><strong>Serology:</strong> Detects virus-specific antibodies.</li>
            <li><strong>Virus isolation:</strong> Performed in specialised laboratories under appropriate biosafety conditions.</li>
            <li><strong>Whole-genome sequencing:</strong> Helps identify variants, transmission patterns and genetic changes.</li>
        </ul>

        <p>Specimen collection, transport and testing must follow disease-specific biosafety and public-health protocols.</p>

        <h2>9. Infection Prevention and Control</h2>
        <ul>
            <li>Early recognition and reporting of suspected cases.</li>
            <li>Appropriate isolation precautions.</li>
            <li>Hand hygiene.</li>
            <li>Use of personal protective equipment according to transmission risk.</li>
            <li>Environmental cleaning and disinfection.</li>
            <li>Safe management of sharps and infectious waste.</li>
            <li>Safe specimen collection and transportation.</li>
            <li>Community education and risk communication.</li>
        </ul>

        <h2>10. One Health Approach</h2>
        <p>The One Health approach recognises that human health, animal health and environmental health are interconnected.</p>

        <h3>Key Components</h3>
        <ul>
            <li>Cooperation between medical and veterinary professionals.</li>
            <li>Monitoring diseases in animal populations.</li>
            <li>Environmental surveillance.</li>
            <li>Responsible land use and wildlife protection.</li>
            <li>Early detection of zoonotic infections.</li>
            <li>Joint planning for outbreak prevention and response.</li>
        </ul>

        <h2>11. Role of International Public-Health Organisations</h2>
        <ul>
            <li><strong>WHO:</strong> Coordinates international public-health responses and issues technical guidance.</li>
            <li><strong>CDC:</strong> Supports disease surveillance, outbreak investigation and prevention.</li>
            <li><strong>Africa CDC:</strong> Supports disease surveillance, laboratory capacity and outbreak response across Africa.</li>
            <li><strong>National public-health authorities:</strong> Coordinate local surveillance, diagnosis, reporting and control measures.</li>
        </ul>

        <h2>12. Importance of Emerging Viral Infections in Africa</h2>
        <p>African countries face important challenges associated with emerging and re-emerging viral infections.</p>
        <ul>
            <li>Periodic outbreaks of Ebola and Marburg virus diseases.</li>
            <li>Mpox outbreaks.</li>
            <li>Yellow fever outbreaks.</li>
            <li>Dengue and other mosquito-borne viral infections.</li>
            <li>Periodic measles outbreaks.</li>
            <li>Limited access to diagnostic facilities in some regions.</li>
            <li>Population displacement and challenges in healthcare access.</li>
        </ul>

        <p>Strengthening laboratory capacity, vaccination programmes, surveillance and community engagement is essential for outbreak preparedness.</p>

        <h2>13. Challenges in Controlling Emerging Viral Infections</h2>
        <ul>
            <li>Rapid viral evolution.</li>
            <li>Limited availability of specific antiviral medicines.</li>
            <li>Delayed diagnosis.</li>
            <li>Insufficient laboratory infrastructure.</li>
            <li>Inadequate vaccination coverage.</li>
            <li>Healthcare worker exposure.</li>
            <li>Misinformation and community distrust.</li>
            <li>International spread through travel and trade.</li>
        </ul>

        <h2>14. Important Examination Points</h2>
        <ul>
            <li>Emerging infections are newly appearing or rapidly increasing infections.</li>
            <li>Re-emerging infections are previously recognised infections that return or increase.</li>
            <li>Zoonotic spillover occurs when pathogens cross from animals into humans.</li>
            <li>COVID-19 is caused by SARS-CoV-2.</li>
            <li>Ebola and Marburg viruses belong to the family Filoviridae.</li>
            <li>Mpox virus belongs to the family Poxviridae.</li>
            <li>Nipah virus belongs to the family Paramyxoviridae.</li>
            <li>Measles is a re-emerging infection when vaccination coverage falls.</li>
            <li>RT-PCR and other NAAT methods are important diagnostic tools.</li>
            <li>One Health integrates human, animal and environmental health.</li>
            <li>Surveillance, vaccination and infection prevention are essential for outbreak control.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Emerging and Re-emerging Viral Infections</h2>

        <h3>1. Definitions</h3>
        <ul>
            <li><strong>Emerging infections:</strong> Newly appearing infections or those rapidly increasing in incidence or geographic distribution.</li>
            <li><strong>Re-emerging infections:</strong> Previously recognised infections that return or increase after a period of control.</li>
        </ul>

        <h3>2. Causes and Contributing Factors</h3>
        <ul>
            <li>Viral mutation and genetic variation.</li>
            <li>Zoonotic transmission.</li>
            <li>Deforestation and environmental changes.</li>
            <li>Climate and ecological changes.</li>
            <li>International travel and migration.</li>
            <li>Reduced vaccination coverage.</li>
            <li>Weak surveillance and healthcare systems.</li>
        </ul>

        <h3>3. Important Emerging Viral Infections</h3>
        <ul>
            <li><strong>COVID-19:</strong> SARS-CoV-2; respiratory infection.</li>
            <li><strong>Ebola:</strong> Filoviridae; severe systemic and haemorrhagic disease.</li>
            <li><strong>Marburg:</strong> Filoviridae; severe haemorrhagic disease.</li>
            <li><strong>Mpox:</strong> Poxviridae; fever, lymphadenopathy and skin lesions.</li>
            <li><strong>Nipah:</strong> Paramyxoviridae; encephalitis and respiratory disease.</li>
        </ul>

        <h3>4. Important Re-emerging Viral Infections</h3>
        <ul>
            <li>Measles.</li>
            <li>Yellow fever.</li>
            <li>Dengue.</li>
            <li>Poliomyelitis.</li>
        </ul>

        <h3>5. Zoonotic Transmission</h3>
        <ul>
            <li>Transmission from animals to humans.</li>
            <li>Examples: Ebola, Marburg, Nipah and some influenza viruses.</li>
            <li>Spillover may be influenced by human contact with wildlife, livestock and contaminated environments.</li>
        </ul>

        <h3>6. Laboratory Diagnosis</h3>
        <ul>
            <li>RT-PCR and other NAAT methods.</li>
            <li>Antigen detection.</li>
            <li>Serological testing.</li>
            <li>Virus isolation in specialised laboratories.</li>
            <li>Genomic sequencing for variant and outbreak investigation.</li>
        </ul>

        <h3>7. Prevention and Control</h3>
        <ul>
            <li>Vaccination where available.</li>
            <li>Early case detection and reporting.</li>
            <li>Isolation and appropriate infection-control precautions.</li>
            <li>Hand hygiene and environmental cleaning.</li>
            <li>Vector control where relevant.</li>
            <li>Community education.</li>
            <li>International cooperation and surveillance.</li>
        </ul>

        <h3>8. One Health Approach</h3>
        <p>One Health integrates:</p>
        <ul>
            <li>Human health.</li>
            <li>Animal health.</li>
            <li>Environmental health.</li>
        </ul>
        <p>It helps identify zoonotic threats early and coordinate prevention and outbreak response.</p>

        <h3>9. Important Public-Health Organisations</h3>
        <ul>
            <li>World Health Organization (WHO).</li>
            <li>Centers for Disease Control and Prevention (CDC).</li>
            <li>Africa Centres for Disease Control and Prevention (Africa CDC).</li>
            <li>National public-health authorities.</li>
        </ul>

        <h3>10. Common Examination Questions</h3>
        <ol>
            <li><strong>What is an emerging infection?</strong> A newly appearing infection or one rapidly increasing in incidence or geographic distribution.</li>
            <li><strong>What is a re-emerging infection?</strong> A previously recognised infection that returns or increases after a period of control.</li>
            <li><strong>What is zoonotic spillover?</strong> Transmission of a pathogen from animals to humans.</li>
            <li><strong>Which virus causes COVID-19?</strong> SARS-CoV-2.</li>
            <li><strong>Which family contains Ebola and Marburg viruses?</strong> Filoviridae.</li>
            <li><strong>Which family contains mpox virus?</strong> Poxviridae.</li>
            <li><strong>Which family contains Nipah virus?</strong> Paramyxoviridae.</li>
            <li><strong>What is the preferred molecular approach for many viral diagnoses?</strong> RT-PCR or another suitable NAAT.</li>
            <li><strong>What does One Health mean?</strong> Integration of human, animal and environmental health.</li>
            <li><strong>What is the importance of surveillance?</strong> Early detection, monitoring and control of outbreaks.</li>
        </ol>

        <h3>Key Take-Home Message</h3>
        <p>Emerging and re-emerging viral infections are influenced by viral evolution, zoonotic spillover, environmental changes, population movement and weaknesses in public-health systems. Effective control requires surveillance, laboratory diagnosis, vaccination, infection prevention, community engagement and a coordinated One Health approach.</p>
    `
},

{
    id: "prions-prion-diseases",
    title: "41. Prions and Prion Diseases",

    detail: `
        <h2>1. Introduction to Prions</h2>
        <p>Prions are infectious, abnormally folded proteins that cause progressive and fatal neurodegenerative diseases in humans and animals.</p>
        <p>Unlike viruses, bacteria, fungi and parasites, prions contain no DNA or RNA. They consist primarily of an abnormal form of a naturally occurring host protein.</p>

        <h2>2. Normal and Abnormal Prion Proteins</h2>
        <ul>
            <li><strong>PrP<sup>C</sup>:</strong> Normal cellular prion protein, found mainly on the surface of neurons.</li>
            <li><strong>PrP<sup>Sc</sup>:</strong> Abnormally folded, disease-associated prion protein.</li>
        </ul>
        <p>PrP<sup>Sc</sup> induces normal PrP<sup>C</sup> proteins to change their folding into the abnormal form. This leads to accumulation of misfolded proteins in nervous tissue.</p>
        <p>The abnormal protein is relatively resistant to normal proteolytic degradation and can accumulate in the brain.</p>

        <h2>3. Characteristics of Prions</h2>
        <ul>
            <li>Contain no nucleic acid.</li>
            <li>Are infectious proteins.</li>
            <li>Cause progressive neurodegeneration.</li>
            <li>Are unusually resistant to many routine disinfection and sterilisation procedures.</li>
            <li>Can produce spongiform changes in brain tissue.</li>
            <li>Usually have long incubation periods.</li>
            <li>Cause diseases that are invariably fatal once clinical symptoms develop.</li>
        </ul>

        <h2>4. Mechanism of Prion Disease</h2>
        <ol>
            <li>Abnormally folded prion protein enters the nervous system or arises spontaneously within the host.</li>
            <li>The abnormal protein interacts with normal PrP<sup>C</sup>.</li>
            <li>Normal proteins are induced to adopt the abnormal conformation.</li>
            <li>Misfolded proteins accumulate and form aggregates.</li>
            <li>Neuronal dysfunction and neuronal loss occur.</li>
            <li>Brain tissue develops characteristic microscopic vacuoles, producing a spongiform appearance.</li>
        </ol>

        <h2>5. Classification of Human Prion Diseases</h2>
        <p>Human prion diseases are classified according to how they arise:</p>
        <ul>
            <li><strong>Sporadic:</strong> Occur without an identifiable exposure or inherited mutation.</li>
            <li><strong>Genetic (inherited):</strong> Associated with pathogenic mutations in the PRNP gene.</li>
            <li><strong>Acquired (transmitted):</strong> Result from exposure to infectious prion proteins through recognised routes.</li>
        </ul>

        <h2>6. Important Human Prion Diseases</h2>

        <h3>A. Creutzfeldt-Jakob Disease (CJD)</h3>
        <p>CJD is the most common human prion disease. It is characterised by rapidly progressive dementia and neurological deterioration.</p>
        <p><strong>Forms include:</strong></p>
        <ul>
            <li><strong>Sporadic CJD:</strong> The most common form; occurs without a known cause.</li>
            <li><strong>Genetic CJD:</strong> Associated with inherited PRNP mutations.</li>
            <li><strong>Acquired CJD:</strong> Rarely transmitted through contaminated medical instruments, tissue grafts or other recognised exposures.</li>
        </ul>
        <p><strong>Clinical features:</strong></p>
        <ul>
            <li>Rapidly progressive dementia.</li>
            <li>Myoclonus (sudden involuntary muscle jerks).</li>
            <li>Ataxia and difficulty coordinating movements.</li>
            <li>Visual disturbances.</li>
            <li>Behavioural and personality changes.</li>
            <li>Progressive neurological deterioration and death.</li>
        </ul>

        <h3>B. Variant Creutzfeldt-Jakob Disease (vCJD)</h3>
        <p>Variant CJD is associated with exposure to the agent responsible for bovine spongiform encephalopathy (BSE), commonly called mad cow disease.</p>
        <p><strong>Clinical features:</strong></p>
        <ul>
            <li>Psychiatric symptoms, including depression and anxiety, may occur early.</li>
            <li>Painful sensory disturbances.</li>
            <li>Progressive neurological impairment.</li>
            <li>Ataxia and cognitive decline.</li>
        </ul>
        <p>Compared with typical sporadic CJD, variant CJD often affects younger individuals and may have a longer clinical course.</p>

        <h3>C. Kuru</h3>
        <p>Kuru is a rare acquired prion disease historically associated with ritual mortuary practices involving consumption of infected human tissues among the Fore people of Papua New Guinea.</p>
        <p><strong>Clinical features:</strong></p>
        <ul>
            <li>Progressive cerebellar ataxia.</li>
            <li>Tremors and difficulty walking.</li>
            <li>Loss of coordination.</li>
            <li>Progressive neurological deterioration.</li>
        </ul>
        <p>The disease declined after the practices associated with transmission were discontinued.</p>

        <h3>D. Gerstmann-Sträussler-Scheinker Syndrome (GSS)</h3>
        <p>GSS is a rare inherited prion disease associated with mutations in the PRNP gene.</p>
        <p>It commonly presents with progressive cerebellar ataxia, impaired coordination and gradually developing cognitive impairment.</p>

        <h3>E. Fatal Familial Insomnia (FFI)</h3>
        <p>FFI is a rare inherited prion disease associated with a pathogenic PRNP mutation.</p>
        <p><strong>Clinical features include:</strong></p>
        <ul>
            <li>Severe progressive insomnia.</li>
            <li>Autonomic nervous system dysfunction.</li>
            <li>Hallucinations and behavioural changes.</li>
            <li>Progressive neurological deterioration.</li>
        </ul>

        <h2>7. Prion Diseases in Animals</h2>
        <table>
            <tr><th>Disease</th><th>Animal affected</th></tr>
            <tr><td>Bovine spongiform encephalopathy (BSE)</td><td>Cattle</td></tr>
            <tr><td>Scrapie</td><td>Sheep and goats</td></tr>
            <tr><td>Chronic wasting disease (CWD)</td><td>Deer, elk and related cervids</td></tr>
            <tr><td>Transmissible mink encephalopathy</td><td>Mink</td></tr>
        </table>

        <h2>8. Pathological Features</h2>
        <p>Prion diseases produce characteristic changes in the central nervous system:</p>
        <ul>
            <li><strong>Spongiform change:</strong> Vacuoles develop within brain tissue, giving it a sponge-like appearance.</li>
            <li><strong>Neuronal loss:</strong> Progressive destruction of neurons.</li>
            <li><strong>Gliosis:</strong> Increased activity and proliferation of glial cells.</li>
            <li><strong>Prion protein deposition:</strong> Abnormal protein accumulates in nervous tissue.</li>
        </ul>

        <h2>9. Laboratory Diagnosis</h2>
        <p>Diagnosis is based on clinical findings, specialised investigations and, in selected cases, neuropathological examination.</p>
        <ul>
            <li><strong>MRI brain:</strong> May demonstrate characteristic abnormalities, including cortical ribboning and basal ganglia signal changes in sporadic CJD.</li>
            <li><strong>CSF 14-3-3 protein:</strong> May support the diagnosis but is not specific for prion disease.</li>
            <li><strong>CSF RT-QuIC:</strong> Detects prion seeding activity and is an important highly specific diagnostic test when appropriately performed.</li>
            <li><strong>EEG:</strong> May show periodic sharp-wave complexes in some patients with sporadic CJD.</li>
            <li><strong>Genetic testing:</strong> Identifies pathogenic PRNP mutations in suspected inherited cases.</li>
            <li><strong>Neuropathology:</strong> Histological examination may demonstrate spongiform changes and abnormal prion protein deposition.</li>
        </ul>
        <p>Brain biopsy is not routinely required for diagnosing suspected sporadic CJD. Definitive confirmation may be obtained through neuropathological and specialised prion protein testing, including post-mortem examination.</p>

        <h2>10. Treatment</h2>
        <ul>
            <li>There is currently no established curative treatment for human prion diseases.</li>
            <li>Management is mainly supportive and palliative.</li>
            <li>Control of pain, agitation, myoclonus and other symptoms is important.</li>
            <li>Patients require nursing care, nutritional support and assistance with daily activities.</li>
        </ul>

        <h2>11. Prevention and Infection Control</h2>
        <ul>
            <li>Strict screening and regulation of relevant animal-derived food products.</li>
            <li>Appropriate surveillance of animal prion diseases.</li>
            <li>Identification and management of individuals with suspected or confirmed prion disease.</li>
            <li>Use of specialised prion decontamination protocols for potentially contaminated surgical instruments.</li>
            <li>Where indicated, use of single-use instruments or destruction of instruments that cannot be safely decontaminated.</li>
            <li>Appropriate controls for donated tissues and other potentially exposed materials.</li>
        </ul>
        <p>Routine sterilisation procedures may not reliably inactivate prions. Specialised protocols, such as those involving sodium hydroxide or concentrated sodium hypochlorite combined with appropriate autoclaving procedures, are used under validated infection-control guidance.</p>

        <h2>12. Prions Compared with Viruses</h2>
        <table>
            <tr><th>Feature</th><th>Prions</th><th>Viruses</th></tr>
            <tr><td>Composition</td><td>Abnormal infectious protein</td><td>Nucleic acid and protein coat, sometimes envelope</td></tr>
            <tr><td>DNA or RNA</td><td>Absent</td><td>Present</td></tr>
            <tr><td>Replication</td><td>Induce misfolding of normal proteins</td><td>Use host cells to produce viral components</td></tr>
            <tr><td>Antibiotics</td><td>Ineffective</td><td>Ineffective</td></tr>
            <tr><td>Examples</td><td>CJD, kuru, GSS</td><td>Influenza, HIV, hepatitis viruses</td></tr>
        </table>

        <h2>13. Important Examination Points</h2>
        <ul>
            <li>Prions are infectious proteins without DNA or RNA.</li>
            <li>PrP<sup>Sc</sup> is the abnormal disease-associated prion protein.</li>
            <li>CJD is the most common human prion disease.</li>
            <li>Variant CJD is associated with bovine spongiform encephalopathy.</li>
            <li>Kuru was historically transmitted through ritual mortuary practices.</li>
            <li>Prion diseases produce spongiform encephalopathy.</li>
            <li>RT-QuIC is an important specialised diagnostic test.</li>
            <li>There is currently no established curative treatment.</li>
            <li>Prions are unusually resistant to routine sterilisation procedures.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Prions and Prion Diseases</h2>

        <h3>1. Definition</h3>
        <p>Prions are infectious, abnormally folded proteins that cause progressive neurodegenerative diseases. They contain no DNA or RNA.</p>

        <h3>2. Important Proteins</h3>
        <ul>
            <li><strong>PrP<sup>C</sup>:</strong> Normal cellular prion protein.</li>
            <li><strong>PrP<sup>Sc</sup>:</strong> Abnormally folded disease-associated protein.</li>
        </ul>

        <h3>3. Main Human Prion Diseases</h3>
        <ul>
            <li><strong>CJD:</strong> Rapidly progressive dementia, myoclonus and ataxia.</li>
            <li><strong>Variant CJD:</strong> Associated with exposure to the BSE agent.</li>
            <li><strong>Kuru:</strong> Historically associated with ritual mortuary practices.</li>
            <li><strong>GSS:</strong> Inherited disease with prominent cerebellar ataxia.</li>
            <li><strong>FFI:</strong> Inherited disease characterised by severe progressive insomnia.</li>
        </ul>

        <h3>4. Animal Prion Diseases</h3>
        <ul>
            <li>BSE — cattle.</li>
            <li>Scrapie — sheep and goats.</li>
            <li>CWD — deer and elk.</li>
        </ul>

        <h3>5. Pathogenesis</h3>
        <p>Abnormal prion proteins induce normal proteins to misfold, leading to protein accumulation, neuronal damage and spongiform changes in the brain.</p>

        <h3>6. Diagnosis</h3>
        <ul>
            <li>MRI brain.</li>
            <li>CSF RT-QuIC.</li>
            <li>CSF 14-3-3 protein as a supportive but nonspecific marker.</li>
            <li>EEG.</li>
            <li>PRNP genetic testing where indicated.</li>
            <li>Neuropathological examination.</li>
        </ul>

        <h3>7. Treatment and Prevention</h3>
        <ul>
            <li>No established curative treatment.</li>
            <li>Supportive and palliative care.</li>
            <li>Specialised infection-control and instrument decontamination procedures.</li>
            <li>Animal disease surveillance and appropriate food safety measures.</li>
        </ul>

        <h3>8. Key Examination Facts</h3>
        <ul>
            <li>Infectious agent: Abnormal protein.</li>
            <li>Genetic association: PRNP gene.</li>
            <li>Characteristic pathology: Spongiform encephalopathy.</li>
            <li>Most common human prion disease: CJD.</li>
            <li>Animal disease linked to variant CJD: BSE.</li>
            <li>Specialised diagnostic test: RT-QuIC.</li>
            <li>Prognosis: Fatal once clinical disease develops.</li>
        </ul>
    `
},

{
    id: "viral-haemorrhagic-fevers",
    title: "42. Viral Haemorrhagic Fevers (VHFs)",

    detail: `
        <h2>1. Introduction</h2>
        <p>Viral haemorrhagic fevers (VHFs) are a group of illnesses caused by several families of viruses. They may cause fever, vascular dysfunction, impaired coagulation and, in severe cases, shock and bleeding.</p>
        <p>Not every patient develops visible bleeding. The severity and clinical presentation vary according to the virus and the patient.</p>

        <h2>2. Major Viral Families Associated with VHFs</h2>
        <table>
            <tr><th>Viral family</th><th>Important diseases or viruses</th></tr>
            <tr><td>Filoviridae</td><td>Ebola virus disease and Marburg virus disease</td></tr>
            <tr><td>Arenaviridae</td><td>Lassa fever, Junin and Machupo virus diseases</td></tr>
            <tr><td>Nairoviridae</td><td>Crimean-Congo haemorrhagic fever (CCHF)</td></tr>
            <tr><td>Phenuiviridae</td><td>Rift Valley fever</td></tr>
            <tr><td>Flaviviridae</td><td>Yellow fever and severe dengue</td></tr>
        </table>
        <p><strong>Important:</strong> These viruses belong to different families and have different transmission routes, reservoirs and clinical features.</p>

        <h2>3. Important Viral Haemorrhagic Fevers</h2>

        <h3>A. Ebola Virus Disease</h3>
        <p>Caused by viruses in the genus <em>Ebolavirus</em>, family Filoviridae.</p>
        <ul>
            <li><strong>Reservoir:</strong> Fruit bats are considered important natural reservoir candidates.</li>
            <li><strong>Transmission:</strong> Direct contact with blood, body fluids, infected tissues or contaminated materials from infected people or animals.</li>
            <li><strong>Incubation:</strong> Approximately 2–21 days.</li>
            <li><strong>Clinical features:</strong> Fever, weakness, headache, muscle pain, vomiting, diarrhoea, abdominal pain and sometimes bleeding.</li>
            <li><strong>Complications:</strong> Shock, organ dysfunction and death.</li>
            <li><strong>Diagnosis:</strong> RT-PCR and other specialised laboratory tests.</li>
            <li><strong>Treatment:</strong> Intensive supportive care. Approved monoclonal antibody treatments are available for eligible patients with disease caused by Zaire ebolavirus.</li>
            <li><strong>Prevention:</strong> Isolation, infection prevention, contact tracing and appropriate vaccination where available.</li>
        </ul>

        <h3>B. Marburg Virus Disease</h3>
        <p>Caused by Marburg virus, family Filoviridae.</p>
        <ul>
            <li><strong>Reservoir:</strong> Egyptian fruit bat (<em>Rousettus aegyptiacus</em>).</li>
            <li><strong>Transmission:</strong> Contact with infected animals, body fluids or contaminated materials.</li>
            <li><strong>Clinical features:</strong> Severe fever, headache, muscle pain, vomiting, diarrhoea and, in some cases, haemorrhagic manifestations.</li>
            <li><strong>Complications:</strong> Shock, liver dysfunction and multiple organ failure.</li>
            <li><strong>Diagnosis:</strong> RT-PCR and specialised laboratory investigations.</li>
            <li><strong>Treatment:</strong> Supportive care; no specific antiviral treatment has been established as standard approved therapy.</li>
            <li><strong>Prevention:</strong> Infection prevention, isolation and contact tracing.</li>
        </ul>

        <h3>C. Lassa Fever</h3>
        <p>Caused by Lassa virus, an arenavirus.</p>
        <ul>
            <li><strong>Reservoir:</strong> Multimammate rats, particularly <em>Mastomys natalensis</em>.</li>
            <li><strong>Transmission:</strong> Contact with food or household materials contaminated by infected rodent urine or faeces; person-to-person transmission can occur through body fluids.</li>
            <li><strong>Clinical features:</strong> Fever, weakness, headache, sore throat, chest pain, vomiting and abdominal pain.</li>
            <li><strong>Complications:</strong> Hearing loss, facial swelling, shock and complications during pregnancy.</li>
            <li><strong>Diagnosis:</strong> RT-PCR and serological testing.</li>
            <li><strong>Treatment:</strong> Supportive care. Ribavirin has historically been used, but its effectiveness and optimal use remain uncertain.</li>
            <li><strong>Prevention:</strong> Rodent control, safe food storage, hygiene and infection prevention in healthcare settings.</li>
        </ul>

        <h3>D. Crimean-Congo Haemorrhagic Fever (CCHF)</h3>
        <p>Caused by Crimean-Congo haemorrhagic fever virus, family Nairoviridae.</p>
        <ul>
            <li><strong>Vector:</strong> Mainly infected <em>Hyalomma</em> ticks.</li>
            <li><strong>Reservoir and hosts:</strong> Various domestic and wild animals can become infected, often without obvious illness.</li>
            <li><strong>Transmission:</strong> Tick bites, contact with infected animal blood or tissues, and person-to-person exposure to infected blood or body fluids.</li>
            <li><strong>Clinical features:</strong> Sudden fever, headache, muscle pain, dizziness, abdominal pain and vomiting.</li>
            <li><strong>Severe disease:</strong> May involve bruising, bleeding, shock and organ dysfunction.</li>
            <li><strong>Diagnosis:</strong> RT-PCR and serology, depending on the stage of illness.</li>
            <li><strong>Treatment:</strong> Supportive care. The role of ribavirin remains uncertain.</li>
            <li><strong>Prevention:</strong> Tick control, protective clothing, safe animal handling and strict healthcare infection prevention.</li>
        </ul>

        <h3>E. Rift Valley Fever (RVF)</h3>
        <p>Caused by Rift Valley fever virus, family Phenuiviridae.</p>
        <ul>
            <li><strong>Vectors:</strong> Several mosquito species.</li>
            <li><strong>Animal hosts:</strong> Sheep, goats, cattle and other livestock.</li>
            <li><strong>Transmission:</strong> Mosquito bites or contact with blood, tissues and fluids of infected animals.</li>
            <li><strong>Clinical features:</strong> Fever, headache, muscle pain and weakness. Many infections are mild or asymptomatic.</li>
            <li><strong>Severe complications:</strong> Retinitis, encephalitis and haemorrhagic disease.</li>
            <li><strong>Diagnosis:</strong> RT-PCR, antigen detection and serology.</li>
            <li><strong>Treatment:</strong> Mainly supportive care.</li>
            <li><strong>Prevention:</strong> Mosquito control, animal vaccination programmes where appropriate, safe handling of livestock and avoiding contact with infected animal tissues.</li>
        </ul>

        <h3>F. Yellow Fever</h3>
        <p>Caused by yellow fever virus, family Flaviviridae.</p>
        <ul>
            <li><strong>Vector:</strong> Infected mosquitoes, especially <em>Aedes</em> species in urban transmission.</li>
            <li><strong>Transmission cycles:</strong> Sylvatic (jungle), intermediate and urban cycles.</li>
            <li><strong>Clinical features:</strong> Fever, headache, muscle pain, nausea and vomiting.</li>
            <li><strong>Severe disease:</strong> Jaundice, bleeding, liver injury, kidney dysfunction and shock.</li>
            <li><strong>Diagnosis:</strong> RT-PCR during early infection and serological testing.</li>
            <li><strong>Treatment:</strong> Supportive care.</li>
            <li><strong>Prevention:</strong> Effective live attenuated yellow fever vaccine and mosquito control.</li>
        </ul>

        <h3>G. Severe Dengue</h3>
        <p>Caused by dengue viruses, family Flaviviridae, transmitted mainly by <em>Aedes aegypti</em> mosquitoes.</p>
        <ul>
            <li><strong>Clinical features:</strong> Fever, severe headache, retro-orbital pain, muscle and joint pain, nausea and rash.</li>
            <li><strong>Warning signs:</strong> Severe abdominal pain, persistent vomiting, mucosal bleeding, lethargy, fluid accumulation and clinical deterioration.</li>
            <li><strong>Severe disease:</strong> Severe plasma leakage, shock, severe bleeding or severe organ impairment.</li>
            <li><strong>Diagnosis:</strong> NS1 antigen, RT-PCR or serology, depending on the stage of illness.</li>
            <li><strong>Treatment:</strong> Careful fluid management and supportive treatment. Avoid aspirin and non-steroidal anti-inflammatory drugs because of bleeding risk.</li>
            <li><strong>Prevention:</strong> Mosquito control, elimination of breeding sites and appropriate vaccination according to local recommendations.</li>
        </ul>

        <h2>4. General Pathogenesis of VHFs</h2>
        <ol>
            <li>The virus enters the body through a vector bite, mucosal exposure, broken skin or another route.</li>
            <li>Initial infection and replication occur in susceptible cells, which may include monocytes, macrophages and dendritic cells.</li>
            <li>Viral dissemination may occur through the bloodstream.</li>
            <li>Immune dysregulation and inflammatory responses may contribute to tissue injury.</li>
            <li>Endothelial dysfunction, vascular leakage and coagulation abnormalities may develop.</li>
            <li>Severe cases may progress to shock, bleeding and multiple organ dysfunction.</li>
        </ol>
        <p>The precise mechanisms differ between viral families; not all VHFs cause the same degree or type of vascular injury.</p>

        <h2>5. Common Clinical Manifestations</h2>
        <ul>
            <li>Fever and profound weakness.</li>
            <li>Headache and muscle pain.</li>
            <li>Nausea, vomiting and diarrhoea.</li>
            <li>Abdominal pain.</li>
            <li>Rash or mucosal bleeding in some infections.</li>
            <li>Thrombocytopenia and coagulation abnormalities in severe cases.</li>
            <li>Hypotension, shock and organ dysfunction.</li>
        </ul>

        <h2>6. Laboratory Diagnosis</h2>
        <ul>
            <li><strong>RT-PCR:</strong> Detects viral RNA and is widely used for early diagnosis.</li>
            <li><strong>Antigen detection:</strong> Identifies viral proteins in selected infections.</li>
            <li><strong>Serology:</strong> Detects virus-specific IgM or IgG antibodies.</li>
            <li><strong>Full blood count:</strong> May show thrombocytopenia and changes in white blood cell counts.</li>
            <li><strong>Coagulation tests:</strong> May reveal clotting abnormalities.</li>
            <li><strong>Liver and kidney function tests:</strong> Help assess organ involvement.</li>
        </ul>
        <p>Specimen collection, packaging, transport and testing must follow strict biosafety procedures. Suspected high-consequence infections require immediate notification of public health authorities and referral to appropriately equipped laboratories.</p>

        <h2>7. General Management</h2>
        <ul>
            <li>Early recognition and appropriate isolation or infection-control precautions.</li>
            <li>Careful assessment of hydration, circulation and organ function.</li>
            <li>Appropriate fluid and electrolyte replacement.</li>
            <li>Management of shock and other complications.</li>
            <li>Blood products when clinically indicated.</li>
            <li>Supportive respiratory, renal and other organ care when required.</li>
            <li>Specific treatments or vaccines only where established for the particular virus and clinical situation.</li>
        </ul>

        <h2>8. Prevention and Control</h2>
        <ul>
            <li>Early case detection and prompt reporting.</li>
            <li>Appropriate isolation and infection prevention and control in healthcare facilities.</li>
            <li>Correct use of personal protective equipment.</li>
            <li>Safe handling of blood, body fluids and contaminated materials.</li>
            <li>Contact tracing and monitoring when indicated.</li>
            <li>Vector control for mosquito- and tick-borne infections.</li>
            <li>Rodent control and safe food storage for Lassa fever prevention.</li>
            <li>Safe animal handling and surveillance of livestock diseases.</li>
            <li>Vaccination where effective vaccines are available and recommended.</li>
        </ul>

        <h2>9. Important Differences Between Major VHFs</h2>
        <table>
            <tr><th>Disease</th><th>Family</th><th>Main transmission route</th></tr>
            <tr><td>Ebola</td><td>Filoviridae</td><td>Direct contact with infected body fluids</td></tr>
            <tr><td>Marburg</td><td>Filoviridae</td><td>Animal exposure and infected body fluids</td></tr>
            <tr><td>Lassa fever</td><td>Arenaviridae</td><td>Rodent excreta and person-to-person contact</td></tr>
            <tr><td>CCHF</td><td>Nairoviridae</td><td>Ticks and infected animal or human blood</td></tr>
            <tr><td>Rift Valley fever</td><td>Phenuiviridae</td><td>Mosquitoes and infected animal tissues</td></tr>
            <tr><td>Yellow fever</td><td>Flaviviridae</td><td>Infected mosquitoes</td></tr>
            <tr><td>Dengue</td><td>Flaviviridae</td><td>Infected Aedes mosquitoes</td></tr>
        </table>

        <h2>10. Public Health Importance in Africa</h2>
        <p>Several VHFs are important public health threats in Africa. Outbreaks may be associated with zoonotic transmission, vector exposure, healthcare-associated transmission and cross-border movement.</p>
        <p>Effective control requires collaboration between human health services, veterinary services, environmental authorities and public health surveillance systems through the One Health approach.</p>

        <h2>11. Important Examination Points</h2>
        <ul>
            <li>VHFs are caused by viruses from several different families.</li>
            <li>Visible haemorrhage is not present in every patient.</li>
            <li>Ebola and Marburg belong to Filoviridae.</li>
            <li>Lassa fever belongs to Arenaviridae.</li>
            <li>CCHF virus belongs to Nairoviridae.</li>
            <li>Rift Valley fever virus belongs to Phenuiviridae.</li>
            <li>Yellow fever and dengue viruses belong to Flaviviridae.</li>
            <li>RT-PCR is an important method for early diagnosis.</li>
            <li>Supportive care and infection prevention are central to management.</li>
            <li>Vector control is important for mosquito- and tick-borne VHFs.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Viral Haemorrhagic Fevers</h2>

        <h3>1. Definition</h3>
        <p>VHFs are viral illnesses that may cause fever, vascular dysfunction, coagulation abnormalities, shock and sometimes bleeding.</p>

        <h3>2. Major Viruses and Families</h3>
        <ul>
            <li><strong>Ebola and Marburg:</strong> Filoviridae.</li>
            <li><strong>Lassa fever:</strong> Arenaviridae.</li>
            <li><strong>CCHF:</strong> Nairoviridae.</li>
            <li><strong>Rift Valley fever:</strong> Phenuiviridae.</li>
            <li><strong>Yellow fever and dengue:</strong> Flaviviridae.</li>
        </ul>

        <h3>3. Transmission</h3>
        <ul>
            <li>Ebola and Marburg — contact with infected body fluids and tissues.</li>
            <li>Lassa — infected rodent excreta and person-to-person exposure.</li>
            <li>CCHF — Hyalomma ticks and infected blood.</li>
            <li>Rift Valley fever — mosquitoes and infected animal tissues.</li>
            <li>Yellow fever and dengue — infected mosquitoes.</li>
        </ul>

        <h3>4. Common Clinical Features</h3>
        <ul>
            <li>Fever, headache and muscle pain.</li>
            <li>Weakness, vomiting and diarrhoea.</li>
            <li>Thrombocytopenia and coagulation abnormalities.</li>
            <li>Bleeding may occur in severe disease but is not universal.</li>
            <li>Shock and organ dysfunction may develop.</li>
        </ul>

        <h3>5. Diagnosis</h3>
        <ul>
            <li>RT-PCR.</li>
            <li>Antigen detection.</li>
            <li>Serology (IgM and IgG).</li>
            <li>Full blood count and coagulation profile.</li>
            <li>Liver and kidney function tests.</li>
        </ul>

        <h3>6. Management</h3>
        <ul>
            <li>Early recognition and appropriate infection-control precautions.</li>
            <li>Supportive care and careful fluid management.</li>
            <li>Management of shock and organ complications.</li>
            <li>Specific treatments for selected infections where established.</li>
        </ul>

        <h3>7. Prevention</h3>
        <ul>
            <li>Personal protective equipment and safe healthcare practices.</li>
            <li>Contact tracing and surveillance.</li>
            <li>Mosquito and tick control.</li>
            <li>Rodent control and safe food storage.</li>
            <li>Safe handling of infected animals.</li>
            <li>Vaccination where available and recommended.</li>
        </ul>

        <h3>8. Examination Pearls</h3>
        <ul>
            <li>Ebola and Marburg — Filoviridae.</li>
            <li>Lassa — Arenaviridae.</li>
            <li>CCHF — Nairoviridae.</li>
            <li>Rift Valley fever — Phenuiviridae.</li>
            <li>Yellow fever and dengue — Flaviviridae.</li>
            <li>RT-PCR — important early diagnostic test.</li>
            <li>Bleeding is not a universal feature of VHFs.</li>
            <li>Supportive care and infection prevention are essential.</li>
        </ul>
    `
},

{
    id: "viral-gastroenteritis",
    title: "43. Viral Gastroenteritis and Foodborne Viral Infections",

    detail: `
        <h2>1. Introduction</h2>
        <p>Viral gastroenteritis is an infection of the gastrointestinal tract caused by viruses. It commonly presents with diarrhoea, vomiting, abdominal cramps and sometimes fever.</p>
        <p>It is an important cause of acute diarrhoeal disease worldwide, particularly among infants, young children, older adults and people living in crowded settings.</p>

        <h2>2. Major Viruses Causing Gastroenteritis</h2>
        <table>
            <tr><th>Virus</th><th>Family</th><th>Important features</th></tr>
            <tr><td>Rotavirus</td><td>Reoviridae</td><td>Important cause of severe diarrhoea in young children.</td></tr>
            <tr><td>Norovirus</td><td>Caliciviridae</td><td>Major cause of outbreaks in communities and institutions.</td></tr>
            <tr><td>Sapovirus</td><td>Caliciviridae</td><td>Causes acute gastroenteritis, especially in children.</td></tr>
            <tr><td>Enteric adenovirus 40 and 41</td><td>Adenoviridae</td><td>Causes diarrhoea, particularly in young children.</td></tr>
            <tr><td>Astrovirus</td><td>Astroviridae</td><td>Usually causes mild gastroenteritis, especially in children.</td></tr>
        </table>

        <h2>3. Rotavirus</h2>
        <p>Rotavirus is a major cause of severe acute gastroenteritis in infants and young children.</p>

        <h3>Structure and Classification</h3>
        <ul>
            <li>Family: Reoviridae.</li>
            <li>Genus: Rotavirus.</li>
            <li>Non-enveloped virus.</li>
            <li>Triple-layered icosahedral capsid.</li>
            <li>Genome consists of 11 segments of double-stranded RNA.</li>
            <li>Important outer capsid proteins include VP4 and VP7.</li>
        </ul>

        <h3>Transmission and Pathogenesis</h3>
        <ul>
            <li>Spread mainly through the faecal-oral route.</li>
            <li>Transmission occurs through contaminated hands, food, water and surfaces.</li>
            <li>Infects mature enterocytes in the small intestine.</li>
            <li>Damages intestinal epithelial cells and reduces absorptive capacity.</li>
            <li>Viral enterotoxin NSP4 contributes to intestinal fluid secretion.</li>
            <li>Results in watery diarrhoea and dehydration.</li>
        </ul>

        <h3>Clinical Features</h3>
        <ul>
            <li>Fever.</li>
            <li>Vomiting.</li>
            <li>Profuse watery diarrhoea.</li>
            <li>Abdominal discomfort.</li>
            <li>Dehydration and electrolyte imbalance.</li>
        </ul>

        <h3>Diagnosis</h3>
        <ul>
            <li>Stool antigen detection.</li>
            <li>Stool RT-PCR.</li>
            <li>Clinical assessment of dehydration and electrolyte status when indicated.</li>
        </ul>

        <h3>Treatment and Prevention</h3>
        <ul>
            <li>Oral rehydration solution (ORS) for mild and moderate dehydration.</li>
            <li>Intravenous fluids for severe dehydration or shock.</li>
            <li>Zinc supplementation in children according to current national and WHO guidance.</li>
            <li>Continued breastfeeding and appropriate feeding.</li>
            <li>Rotavirus vaccination, including vaccines such as Rotarix and RotaTeq, according to national immunisation schedules.</li>
            <li>Hand hygiene and safe sanitation.</li>
        </ul>

        <h2>4. Norovirus</h2>
        <p>Norovirus is one of the leading causes of acute viral gastroenteritis and is particularly associated with outbreaks.</p>

        <h3>Structure and Classification</h3>
        <ul>
            <li>Family: Caliciviridae.</li>
            <li>Genus: Norovirus.</li>
            <li>Non-enveloped, icosahedral virus.</li>
            <li>Positive-sense single-stranded RNA genome.</li>
        </ul>

        <h3>Transmission</h3>
        <ul>
            <li>Faecal-oral transmission.</li>
            <li>Consumption of contaminated food or water.</li>
            <li>Direct contact with infected individuals.</li>
            <li>Contact with contaminated surfaces.</li>
            <li>Exposure to particles generated during vomiting.</li>
            <li>Contaminated shellfish and ready-to-eat foods may be sources of outbreaks.</li>
        </ul>

        <h3>Clinical Features</h3>
        <ul>
            <li>Sudden onset of nausea and vomiting.</li>
            <li>Watery diarrhoea.</li>
            <li>Abdominal cramps.</li>
            <li>Low-grade fever and muscle aches in some patients.</li>
            <li>Symptoms commonly resolve within 1–3 days.</li>
        </ul>

        <h3>Diagnosis</h3>
        <ul>
            <li>Stool RT-PCR is commonly used during outbreak investigations.</li>
            <li>Clinical and epidemiological assessment is important.</li>
        </ul>

        <h3>Treatment and Prevention</h3>
        <ul>
            <li>ORS and replacement of fluid losses.</li>
            <li>Intravenous fluids when clinically necessary.</li>
            <li>Careful handwashing with soap and water.</li>
            <li>Disinfection of contaminated surfaces using appropriate products effective against norovirus.</li>
            <li>Exclusion of symptomatic food handlers from food preparation until at least 48 hours after symptoms resolve, according to applicable public health guidance.</li>
            <li>No routinely available specific antiviral treatment or widely licensed vaccine.</li>
        </ul>

        <h2>5. Sapovirus</h2>
        <p>Sapovirus is another member of the family Caliciviridae that causes acute gastroenteritis.</p>
        <ul>
            <li>Non-enveloped virus with positive-sense single-stranded RNA.</li>
            <li>Spread mainly through the faecal-oral route.</li>
            <li>Associated with outbreaks in childcare centres and other community settings.</li>
            <li>Causes diarrhoea, vomiting, nausea and abdominal pain.</li>
            <li>Diagnosis is usually by stool RT-PCR.</li>
            <li>Treatment is supportive, mainly involving fluid and electrolyte replacement.</li>
        </ul>

        <h2>6. Enteric Adenoviruses</h2>
        <p>Human adenovirus types 40 and 41 are important causes of childhood gastroenteritis.</p>
        <ul>
            <li>Family: Adenoviridae.</li>
            <li>Non-enveloped viruses with double-stranded DNA.</li>
            <li>Spread mainly by the faecal-oral route.</li>
            <li>Cause watery diarrhoea, vomiting, fever and abdominal discomfort.</li>
            <li>Diarrhoea may last longer than that caused by norovirus.</li>
            <li>Diagnosis by stool antigen testing or PCR.</li>
            <li>Treatment is supportive.</li>
        </ul>

        <h2>7. Astrovirus</h2>
        <p>Astroviruses are important causes of mild to moderate viral gastroenteritis, particularly among young children and older adults.</p>
        <ul>
            <li>Family: Astroviridae.</li>
            <li>Non-enveloped virus.</li>
            <li>Positive-sense single-stranded RNA genome.</li>
            <li>Spread mainly through the faecal-oral route.</li>
            <li>Causes watery diarrhoea, nausea, vomiting and abdominal pain.</li>
            <li>Diagnosis by stool RT-PCR or antigen detection.</li>
            <li>Treatment involves oral or intravenous rehydration as required.</li>
        </ul>

        <h2>8. General Pathogenesis of Viral Gastroenteritis</h2>
        <ol>
            <li>Virus enters the gastrointestinal tract, usually through ingestion of contaminated material.</li>
            <li>It reaches susceptible intestinal epithelial cells.</li>
            <li>Viral replication and cellular injury occur, depending on the virus.</li>
            <li>Absorption of water and electrolytes may be impaired.</li>
            <li>Intestinal secretion may increase.</li>
            <li>Watery diarrhoea and vomiting result in fluid and electrolyte loss.</li>
            <li>Severe dehydration may lead to hypovolaemic shock if not treated.</li>
        </ol>

        <h2>9. Clinical Assessment and Complications</h2>
        <p>The most important complication of acute viral gastroenteritis is dehydration.</p>
        <p><strong>Signs of dehydration include:</strong></p>
        <ul>
            <li>Thirst and dry mouth.</li>
            <li>Sunken eyes.</li>
            <li>Reduced urine output.</li>
            <li>Reduced skin turgor.</li>
            <li>Lethargy or altered consciousness in severe cases.</li>
            <li>Rapid pulse and poor peripheral perfusion.</li>
        </ul>
        <p><strong>Other possible complications:</strong></p>
        <ul>
            <li>Electrolyte disturbances.</li>
            <li>Metabolic acidosis.</li>
            <li>Hypoglycaemia, especially in young children.</li>
            <li>Acute kidney injury due to severe fluid loss.</li>
            <li>Hypovolaemic shock.</li>
        </ul>

        <h2>10. Laboratory Diagnosis</h2>
        <ul>
            <li><strong>Stool RT-PCR:</strong> Detects viral genetic material and can identify several enteric viruses.</li>
            <li><strong>Antigen detection:</strong> Useful for viruses such as rotavirus and adenovirus.</li>
            <li><strong>Electron microscopy:</strong> Historically used but not routinely required in most clinical settings.</li>
            <li><strong>Blood tests:</strong> Electrolytes, renal function and glucose may be assessed in patients with significant dehydration.</li>
        </ul>
        <p>Routine laboratory testing is not always necessary in uncomplicated acute gastroenteritis. Testing is particularly useful in severe disease, prolonged illness, immunocompromised patients and outbreak investigations.</p>

        <h2>11. General Treatment</h2>
        <ul>
            <li>Oral rehydration solution is the main treatment for mild and moderate dehydration.</li>
            <li>Intravenous fluids are required for severe dehydration, shock or inability to tolerate oral fluids.</li>
            <li>Continue breastfeeding and age-appropriate feeding.</li>
            <li>Zinc supplementation is recommended for children with acute diarrhoea according to current guidelines.</li>
            <li>Antibiotics do not treat viral gastroenteritis.</li>
            <li>Antimotility medicines should be avoided in young children and used cautiously in other patients.</li>
        </ul>

        <h2>12. Prevention and Control</h2>
        <ul>
            <li>Handwashing with soap and safe water.</li>
            <li>Safe drinking water and proper sanitation.</li>
            <li>Thorough food preparation and safe storage.</li>
            <li>Proper cleaning and disinfection of contaminated surfaces.</li>
            <li>Exclusion of symptomatic food handlers and appropriate outbreak control.</li>
            <li>Rotavirus vaccination according to national schedules.</li>
            <li>Breastfeeding and good nutritional practices.</li>
        </ul>

        <h2>13. Comparison of Important Enteric Viruses</h2>
        <table>
            <tr><th>Virus</th><th>Genome</th><th>Important clinical association</th></tr>
            <tr><td>Rotavirus</td><td>Segmented dsRNA</td><td>Severe diarrhoea in young children</td></tr>
            <tr><td>Norovirus</td><td>Positive-sense ssRNA</td><td>Acute outbreaks with prominent vomiting</td></tr>
            <tr><td>Sapovirus</td><td>Positive-sense ssRNA</td><td>Gastroenteritis in children and communities</td></tr>
            <tr><td>Adenovirus 40/41</td><td>dsDNA</td><td>Childhood diarrhoea that may be prolonged</td></tr>
            <tr><td>Astrovirus</td><td>Positive-sense ssRNA</td><td>Usually mild gastroenteritis</td></tr>
        </table>

        <h2>14. Public Health Importance</h2>
        <p>Viral gastroenteritis spreads rapidly in households, schools, hospitals, childcare centres and institutions where people share facilities or food.</p>
        <p>Outbreak prevention depends on early recognition, safe food and water, hand hygiene, sanitation, environmental cleaning and vaccination against rotavirus.</p>

        <h2>15. Important Examination Points</h2>
        <ul>
            <li>Rotavirus is a major cause of severe childhood diarrhoea.</li>
            <li>Rotavirus has 11 segments of double-stranded RNA.</li>
            <li>Norovirus is a major cause of acute gastroenteritis outbreaks.</li>
            <li>Norovirus belongs to Caliciviridae.</li>
            <li>Enteric adenovirus types 40 and 41 cause childhood gastroenteritis.</li>
            <li>Astrovirus belongs to Astroviridae.</li>
            <li>The major complication of viral gastroenteritis is dehydration.</li>
            <li>ORS is the main treatment for mild and moderate dehydration.</li>
            <li>Rotavirus vaccines prevent severe rotavirus disease.</li>
            <li>Antibiotics are ineffective against viral gastroenteritis.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Viral Gastroenteritis</h2>

        <h3>1. Definition</h3>
        <p>Viral gastroenteritis is an infection of the gastrointestinal tract causing diarrhoea, vomiting and abdominal discomfort.</p>

        <h3>2. Major Causative Viruses</h3>
        <ul>
            <li><strong>Rotavirus:</strong> Reoviridae; major cause of severe childhood diarrhoea.</li>
            <li><strong>Norovirus:</strong> Caliciviridae; major cause of gastroenteritis outbreaks.</li>
            <li><strong>Sapovirus:</strong> Caliciviridae; causes acute gastroenteritis.</li>
            <li><strong>Enteric adenovirus 40/41:</strong> Adenoviridae; childhood diarrhoea.</li>
            <li><strong>Astrovirus:</strong> Astroviridae; usually mild gastroenteritis.</li>
        </ul>

        <h3>3. Important Virological Features</h3>
        <ul>
            <li>Rotavirus — non-enveloped, segmented dsRNA with 11 genome segments.</li>
            <li>Norovirus — non-enveloped, positive-sense ssRNA.</li>
            <li>Sapovirus — non-enveloped, positive-sense ssRNA.</li>
            <li>Adenovirus 40/41 — non-enveloped, dsDNA.</li>
            <li>Astrovirus — non-enveloped, positive-sense ssRNA.</li>
        </ul>

        <h3>4. Transmission</h3>
        <p>Most enteric viruses spread through the faecal-oral route via contaminated hands, food, water and surfaces.</p>

        <h3>5. Clinical Features</h3>
        <ul>
            <li>Watery diarrhoea.</li>
            <li>Vomiting and nausea.</li>
            <li>Abdominal cramps.</li>
            <li>Fever in some patients.</li>
            <li>Dehydration and electrolyte imbalance.</li>
        </ul>

        <h3>6. Diagnosis</h3>
        <ul>
            <li>Stool RT-PCR.</li>
            <li>Stool antigen detection.</li>
            <li>Clinical assessment of dehydration.</li>
            <li>Electrolyte and renal function testing when indicated.</li>
        </ul>

        <h3>7. Treatment</h3>
        <ul>
            <li>ORS for mild and moderate dehydration.</li>
            <li>IV fluids for severe dehydration or shock.</li>
            <li>Continue breastfeeding and feeding.</li>
            <li>Zinc supplementation for children according to current guidelines.</li>
            <li>Antibiotics do not treat viral infections.</li>
        </ul>

        <h3>8. Prevention</h3>
        <ul>
            <li>Handwashing with soap and water.</li>
            <li>Safe food and drinking water.</li>
            <li>Proper sanitation and environmental cleaning.</li>
            <li>Rotavirus vaccination.</li>
            <li>Appropriate outbreak control measures.</li>
        </ul>

        <h3>9. Examination Pearls</h3>
        <ul>
            <li>Major cause of severe childhood viral diarrhoea: Rotavirus.</li>
            <li>Major cause of institutional gastroenteritis outbreaks: Norovirus.</li>
            <li>Rotavirus genome: 11 segments of dsRNA.</li>
            <li>Enteric adenovirus types: 40 and 41.</li>
            <li>Most important complication: Dehydration.</li>
            <li>Main treatment: Rehydration.</li>
            <li>Important vaccine-preventable cause: Rotavirus.</li>
        </ul>
    `
},

{
    id: "viral-exanthems-childhood-infections",
    title: "44. Viral Exanthems and Childhood Viral Infections",

    detail: `
        <h2>1. Introduction</h2>
        <p>Viral exanthems are widespread skin eruptions caused by viral infections. They are particularly common in children and may occur with fever and other systemic symptoms.</p>
        <p>Some viral infections produce characteristic patterns of rash that help clinicians identify the likely causative organism.</p>

        <h2>2. Important Viruses Causing Childhood Exanthems</h2>
        <table>
            <tr><th>Disease</th><th>Causative virus</th><th>Important feature</th></tr>
            <tr><td>Measles</td><td>Measles virus</td><td>Koplik spots and descending maculopapular rash</td></tr>
            <tr><td>Rubella</td><td>Rubella virus</td><td>Postauricular lymphadenopathy and mild rash</td></tr>
            <tr><td>Chickenpox</td><td>Varicella-zoster virus</td><td>Itchy vesicles in different stages of development</td></tr>
            <tr><td>Roseola infantum</td><td>Human herpesvirus 6B, sometimes HHV-7</td><td>Rash appears after high fever subsides</td></tr>
            <tr><td>Erythema infectiosum</td><td>Parvovirus B19</td><td>Slapped-cheek appearance</td></tr>
            <tr><td>Hand, foot and mouth disease</td><td>Enteroviruses, especially Coxsackievirus A16 and EV-A71</td><td>Oral ulcers and lesions on hands and feet</td></tr>
        </table>

        <h2>3. Measles (Rubeola)</h2>
        <p>Measles is a highly contagious viral disease caused by measles virus, genus <em>Morbillivirus</em>, family Paramyxoviridae.</p>

        <h3>Transmission</h3>
        <ul>
            <li>Spread through the airborne route and respiratory infectious particles.</li>
            <li>Highly contagious among susceptible individuals.</li>
        </ul>

        <h3>Clinical Features</h3>
        <ul>
            <li>High fever.</li>
            <li>Cough, coryza and conjunctivitis.</li>
            <li>Koplik spots on the buccal mucosa.</li>
            <li>Maculopapular rash beginning on the face and spreading downwards to the trunk and limbs.</li>
        </ul>

        <h3>Complications</h3>
        <ul>
            <li>Pneumonia.</li>
            <li>Otitis media.</li>
            <li>Diarrhoea and dehydration.</li>
            <li>Acute encephalitis.</li>
            <li>Subacute sclerosing panencephalitis (SSPE), a rare late complication.</li>
        </ul>

        <h3>Diagnosis and Prevention</h3>
        <ul>
            <li>Measles-specific IgM and RT-PCR.</li>
            <li>Vitamin A supplementation in children with measles according to clinical guidelines.</li>
            <li>Prevention through measles-containing vaccines, including measles-rubella (MR) and measles-mumps-rubella (MMR) vaccines where included in the immunisation programme.</li>
        </ul>

        <h2>4. Rubella (German Measles)</h2>
        <p>Rubella is caused by rubella virus, genus <em>Rubivirus</em>, family Matonaviridae.</p>

        <h3>Transmission</h3>
        <ul>
            <li>Spread through respiratory droplets and close contact.</li>
            <li>Can be transmitted from an infected pregnant woman to the developing fetus.</li>
        </ul>

        <h3>Clinical Features</h3>
        <ul>
            <li>Mild fever.</li>
            <li>Fine pink maculopapular rash beginning on the face and spreading to the body.</li>
            <li>Postauricular, posterior cervical and suboccipital lymphadenopathy.</li>
            <li>Arthralgia, particularly in adolescents and adults.</li>
        </ul>

        <h3>Congenital Rubella Syndrome (CRS)</h3>
        <p>Maternal infection, especially during early pregnancy, can cause serious fetal abnormalities.</p>
        <p><strong>Classic triad:</strong></p>
        <ul>
            <li>Sensorineural deafness.</li>
            <li>Cataracts.</li>
            <li>Congenital heart disease, particularly patent ductus arteriosus.</li>
        </ul>
        <p>Other abnormalities may include microcephaly, developmental impairment, hepatosplenomegaly and purpuric skin lesions.</p>

        <h3>Diagnosis and Prevention</h3>
        <ul>
            <li>Rubella-specific IgM and IgG testing.</li>
            <li>RT-PCR in selected clinical situations.</li>
            <li>Prevention through rubella-containing vaccines.</li>
            <li>Live rubella-containing vaccines are contraindicated during pregnancy.</li>
        </ul>

        <h2>5. Chickenpox (Varicella)</h2>
        <p>Chickenpox is caused by varicella-zoster virus (VZV), a member of the family Herpesviridae.</p>

        <h3>Transmission</h3>
        <ul>
            <li>Airborne spread and respiratory infectious particles.</li>
            <li>Direct contact with fluid from skin vesicles.</li>
        </ul>

        <h3>Clinical Features</h3>
        <ul>
            <li>Fever and malaise.</li>
            <li>Intensely itchy skin rash.</li>
            <li>Lesions commonly begin on the trunk and spread to the face and limbs.</li>
            <li>Lesions progress from macules to papules, vesicles and crusts.</li>
            <li>Different stages of lesions may be present simultaneously.</li>
        </ul>

        <h3>Complications</h3>
        <ul>
            <li>Secondary bacterial skin infection.</li>
            <li>Varicella pneumonia.</li>
            <li>Cerebellar ataxia and encephalitis.</li>
            <li>Severe disease in immunocompromised patients.</li>
            <li>Congenital varicella syndrome following certain maternal infections.</li>
        </ul>

        <h3>Diagnosis and Management</h3>
        <ul>
            <li>Usually diagnosed clinically.</li>
            <li>PCR from vesicle fluid or lesion material is useful when confirmation is required.</li>
            <li>Supportive care and skin hygiene.</li>
            <li>Acyclovir is used in selected patients, particularly those at increased risk of severe disease.</li>
            <li>Prevention through varicella vaccination where available and recommended.</li>
        </ul>

        <h2>6. Roseola Infantum (Exanthem Subitum)</h2>
        <p>Roseola infantum is commonly caused by human herpesvirus 6B (HHV-6B), and less commonly by HHV-7.</p>

        <h3>Clinical Features</h3>
        <ul>
            <li>Usually affects infants and young children.</li>
            <li>Sudden onset of high fever, often lasting approximately 3–5 days.</li>
            <li>Fever subsides, followed by the appearance of a pink maculopapular rash.</li>
            <li>Rash usually begins on the trunk and may spread to the neck and limbs.</li>
            <li>Febrile seizures may occur during the fever phase.</li>
        </ul>

        <h3>Diagnosis and Treatment</h3>
        <ul>
            <li>Usually diagnosed clinically.</li>
            <li>Laboratory testing is rarely necessary in uncomplicated cases.</li>
            <li>Treatment is supportive, including appropriate fever management and hydration.</li>
        </ul>

        <h2>7. Erythema Infectiosum (Fifth Disease)</h2>
        <p>Erythema infectiosum is caused by parvovirus B19, a small non-enveloped single-stranded DNA virus.</p>

        <h3>Clinical Features</h3>
        <ul>
            <li>Mild fever and flu-like symptoms may occur initially.</li>
            <li>Characteristic bright red cheeks producing a slapped-cheek appearance.</li>
            <li>A lacy, reticular rash may subsequently develop on the trunk and limbs.</li>
            <li>Joint pain may occur, particularly in adults.</li>
        </ul>

        <h3>Important Complications</h3>
        <ul>
            <li>Aplastic crisis in individuals with chronic haemolytic anaemia.</li>
            <li>Chronic anaemia in immunocompromised patients.</li>
            <li>Fetal anaemia and hydrops fetalis following maternal infection during pregnancy.</li>
        </ul>

        <h3>Diagnosis and Management</h3>
        <ul>
            <li>Clinical diagnosis in typical cases.</li>
            <li>Parvovirus B19 IgM and IgG serology or PCR when indicated.</li>
            <li>Supportive treatment in uncomplicated cases.</li>
            <li>Specialist assessment is required for severe anaemia or fetal complications.</li>
        </ul>

        <h2>8. Hand, Foot and Mouth Disease (HFMD)</h2>
        <p>HFMD is commonly caused by Coxsackievirus A16 and Enterovirus A71. Other enteroviruses can also cause the disease.</p>

        <h3>Transmission</h3>
        <ul>
            <li>Faecal-oral transmission.</li>
            <li>Respiratory secretions.</li>
            <li>Direct contact with vesicle fluid and contaminated surfaces.</li>
        </ul>

        <h3>Clinical Features</h3>
        <ul>
            <li>Fever and sore throat.</li>
            <li>Painful oral ulcers or vesicles.</li>
            <li>Rash or vesicles on the palms and soles.</li>
            <li>Lesions may also appear on the buttocks and other body areas.</li>
        </ul>

        <h3>Complications</h3>
        <ul>
            <li>Dehydration due to painful oral lesions.</li>
            <li>Rare neurological complications, especially with some EV-A71 infections.</li>
            <li>Rare cardiopulmonary complications in severe disease.</li>
        </ul>

        <h3>Diagnosis and Treatment</h3>
        <ul>
            <li>Usually diagnosed clinically.</li>
            <li>Enterovirus RT-PCR may be used in severe or atypical cases.</li>
            <li>Supportive care, hydration and pain relief.</li>
            <li>Good hand hygiene and environmental cleaning.</li>
        </ul>

        <h2>9. Other Important Childhood Viral Infections</h2>

        <h3>Mumps</h3>
        <p>Caused by mumps virus, a member of the family Paramyxoviridae.</p>
        <ul>
            <li>Fever, headache and malaise.</li>
            <li>Painful swelling of the parotid salivary glands.</li>
            <li>Possible complications include orchitis, meningitis and pancreatitis.</li>
            <li>Diagnosis by buccal swab RT-PCR or serology.</li>
            <li>Prevention through MMR vaccination.</li>
        </ul>

        <h3>Respiratory Syncytial Virus (RSV)</h3>
        <p>RSV is an important cause of lower respiratory tract infection in infants and young children.</p>
        <ul>
            <li>Causes bronchiolitis and pneumonia.</li>
            <li>Clinical features include cough, wheezing, tachypnoea and difficulty feeding.</li>
            <li>Diagnosis may involve antigen detection or RT-PCR.</li>
            <li>Management is mainly supportive.</li>
            <li>Preventive options include maternal RSV vaccination or long-acting monoclonal antibody protection for eligible infants, according to local recommendations and availability.</li>
        </ul>

        <h2>10. General Approach to a Child with Viral Rash</h2>
        <p>Assessment should include:</p>
        <ul>
            <li>Age and immunisation history.</li>
            <li>Fever onset and duration.</li>
            <li>Appearance, distribution and progression of the rash.</li>
            <li>Presence of cough, coryza, conjunctivitis or lymphadenopathy.</li>
            <li>Presence of oral ulcers, vesicles or mucosal lesions.</li>
            <li>Contact with infected individuals and recent travel where relevant.</li>
            <li>Signs of dehydration, respiratory distress or neurological involvement.</li>
        </ul>
        <p>Urgent assessment is required for a child with severe illness, difficulty breathing, altered consciousness, seizures, poor perfusion or a non-blanching rash.</p>

        <h2>11. Comparison of Classic Childhood Rashes</h2>
        <table>
            <tr><th>Disease</th><th>Characteristic rash or finding</th></tr>
            <tr><td>Measles</td><td>Descending maculopapular rash; Koplik spots</td></tr>
            <tr><td>Rubella</td><td>Fine pink rash; postauricular lymphadenopathy</td></tr>
            <tr><td>Chickenpox</td><td>Itchy vesicles in different stages</td></tr>
            <tr><td>Roseola</td><td>Rash appears after fever resolves</td></tr>
            <tr><td>Fifth disease</td><td>Slapped cheeks followed by lacy rash</td></tr>
            <tr><td>HFMD</td><td>Oral ulcers and lesions on hands and feet</td></tr>
        </table>

        <h2>12. Prevention of Childhood Viral Infections</h2>
        <ul>
            <li>Routine childhood immunisation.</li>
            <li>Handwashing and respiratory hygiene.</li>
            <li>Isolation or exclusion from school and childcare when indicated.</li>
            <li>Safe water, sanitation and adequate nutrition.</li>
            <li>Early recognition and appropriate management of complications.</li>
            <li>Public health surveillance and outbreak response.</li>
        </ul>

        <h2>13. Important Examination Points</h2>
        <ul>
            <li>Koplik spots are characteristic of measles.</li>
            <li>Congenital rubella syndrome classically causes deafness, cataracts and congenital heart disease.</li>
            <li>Chickenpox produces vesicles in different stages of development.</li>
            <li>Roseola rash appears after the fever subsides.</li>
            <li>Parvovirus B19 causes slapped-cheek appearance.</li>
            <li>HFMD causes oral lesions and lesions on the hands and feet.</li>
            <li>HHV-6B is the major cause of roseola infantum.</li>
            <li>MMR vaccine protects against measles, mumps and rubella.</li>
            <li>Viral exanthems are usually managed supportively, but complications must be recognised early.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Viral Exanthems and Childhood Viral Infections</h2>

        <h3>1. Definition</h3>
        <p>Viral exanthems are widespread skin rashes associated with viral infections, commonly occurring in children.</p>

        <h3>2. Important Childhood Viral Diseases</h3>
        <ul>
            <li><strong>Measles:</strong> Measles virus; Koplik spots and descending maculopapular rash.</li>
            <li><strong>Rubella:</strong> Rubella virus; postauricular lymphadenopathy and mild rash.</li>
            <li><strong>Chickenpox:</strong> VZV; itchy vesicles in different stages.</li>
            <li><strong>Roseola:</strong> HHV-6B; rash follows resolution of fever.</li>
            <li><strong>Fifth disease:</strong> Parvovirus B19; slapped-cheek rash.</li>
            <li><strong>HFMD:</strong> Coxsackievirus A16 and EV-A71; oral ulcers and hand-foot lesions.</li>
            <li><strong>Mumps:</strong> Mumps virus; parotid gland swelling.</li>
            <li><strong>RSV:</strong> Important cause of bronchiolitis in infants.</li>
        </ul>

        <h3>3. Characteristic Clinical Findings</h3>
        <ul>
            <li>Koplik spots — measles.</li>
            <li>Postauricular lymphadenopathy — rubella.</li>
            <li>Vesicles in different stages — chickenpox.</li>
            <li>Rash after fever resolves — roseola.</li>
            <li>Slapped cheeks — parvovirus B19.</li>
            <li>Oral ulcers and hand-foot lesions — HFMD.</li>
            <li>Parotid swelling — mumps.</li>
            <li>Wheezing and bronchiolitis — RSV.</li>
        </ul>

        <h3>4. Important Complications</h3>
        <ul>
            <li>Measles — pneumonia, encephalitis and SSPE.</li>
            <li>Rubella — congenital rubella syndrome.</li>
            <li>Chickenpox — bacterial skin infection and pneumonia.</li>
            <li>Roseola — febrile seizures.</li>
            <li>Parvovirus B19 — aplastic crisis and fetal hydrops.</li>
            <li>HFMD — rare neurological complications.</li>
            <li>Mumps — orchitis and meningitis.</li>
            <li>RSV — severe bronchiolitis and respiratory distress.</li>
        </ul>

        <h3>5. Diagnosis</h3>
        <ul>
            <li>Clinical examination and rash pattern recognition.</li>
            <li>RT-PCR for selected infections.</li>
            <li>Virus-specific IgM and IgG serology where appropriate.</li>
            <li>Assessment for complications and severity.</li>
        </ul>

        <h3>6. Prevention</h3>
        <ul>
            <li>MMR vaccination — measles, mumps and rubella.</li>
            <li>Varicella vaccination where available and recommended.</li>
            <li>Handwashing and respiratory hygiene.</li>
            <li>Appropriate isolation and outbreak control.</li>
            <li>RSV preventive interventions for eligible infants.</li>
        </ul>

        <h3>7. Examination Pearls</h3>
        <ul>
            <li>Measles — Koplik spots.</li>
            <li>Rubella — postauricular lymphadenopathy.</li>
            <li>Chickenpox — lesions in different stages.</li>
            <li>Roseola — fever first, rash afterwards.</li>
            <li>Parvovirus B19 — slapped-cheek appearance.</li>
            <li>HFMD — oral ulcers and hand-foot lesions.</li>
            <li>Mumps — parotitis.</li>
            <li>RSV — bronchiolitis in infants.</li>
        </ul>
    `
},

{
    id: "congenital-perinatal-viral-infections",
    title: "45. Congenital and Perinatal Viral Infections",

    detail: `
        <h2>1. Introduction</h2>
        <p>Congenital and perinatal viral infections occur when viruses are transmitted from an infected mother to her baby during pregnancy, delivery or the postnatal period.</p>
        <p>These infections are important causes of fetal abnormalities, congenital malformations, neonatal illness, developmental impairment and, in severe cases, death.</p>

        <h2>2. Routes of Mother-to-Child Transmission</h2>
        <ul>
            <li><strong>Transplacental transmission:</strong> The virus crosses the placenta and infects the fetus during pregnancy.</li>
            <li><strong>Intrapartum transmission:</strong> The baby acquires infection during labour or delivery through exposure to maternal blood, genital secretions or infected tissues.</li>
            <li><strong>Postnatal transmission:</strong> Infection occurs after birth, for example through breastfeeding or close contact with an infected mother.</li>
        </ul>

        <h2>3. Important Viruses Causing Congenital and Perinatal Infections</h2>
        <table>
            <tr><th>Virus</th><th>Major fetal or neonatal effects</th></tr>
            <tr><td>Cytomegalovirus (CMV)</td><td>Hearing loss, microcephaly and intracranial abnormalities</td></tr>
            <tr><td>Rubella virus</td><td>Cataracts, deafness and congenital heart disease</td></tr>
            <tr><td>Herpes simplex virus (HSV)</td><td>Neonatal skin, eye, mouth, CNS and disseminated disease</td></tr>
            <tr><td>Varicella-zoster virus (VZV)</td><td>Congenital varicella syndrome and severe neonatal varicella</td></tr>
            <tr><td>Zika virus</td><td>Congenital Zika syndrome and severe brain abnormalities</td></tr>
            <tr><td>Parvovirus B19</td><td>Fetal anaemia and hydrops fetalis</td></tr>
            <tr><td>HIV</td><td>Paediatric HIV infection</td></tr>
            <tr><td>Hepatitis B virus (HBV)</td><td>Perinatal hepatitis B infection</td></tr>
            <tr><td>Hepatitis C virus (HCV)</td><td>Perinatal HCV infection</td></tr>
            <tr><td>Enteroviruses</td><td>Neonatal sepsis-like illness, myocarditis and meningitis</td></tr>
        </table>

        <h2>4. Cytomegalovirus (CMV)</h2>
        <p>Cytomegalovirus belongs to the family Herpesviridae and is one of the most important causes of congenital viral infection.</p>

        <h3>Transmission</h3>
        <ul>
            <li>Transplacental transmission during pregnancy.</li>
            <li>Exposure to infected genital secretions during delivery.</li>
            <li>Breastfeeding and close postnatal contact.</li>
        </ul>

        <h3>Clinical Features of Congenital CMV</h3>
        <ul>
            <li>Sensorineural hearing loss.</li>
            <li>Microcephaly.</li>
            <li>Periventricular intracranial calcifications.</li>
            <li>Seizures and developmental impairment.</li>
            <li>Jaundice and hepatosplenomegaly.</li>
            <li>Thrombocytopenia and petechiae, sometimes described as a blueberry muffin rash.</li>
        </ul>
        <p>Some infected newborns appear normal at birth but may develop hearing loss or other complications later.</p>

        <h3>Diagnosis</h3>
        <ul>
            <li>CMV PCR from saliva or urine collected within the first 21 days of life.</li>
            <li>Urine PCR can confirm a positive saliva screening result.</li>
            <li>Hearing assessment and neuroimaging help evaluate complications.</li>
        </ul>

        <h3>Management and Prevention</h3>
        <ul>
            <li>Selected symptomatic infants may benefit from specialist-supervised valganciclovir treatment.</li>
            <li>Regular hearing and developmental follow-up.</li>
            <li>Hand hygiene, particularly after contact with young children's saliva or urine.</li>
            <li>No routinely licensed CMV vaccine is currently available.</li>
        </ul>

        <h2>5. Congenital Rubella Syndrome (CRS)</h2>
        <p>Rubella virus belongs to the family Matonaviridae. Maternal infection during pregnancy can result in congenital rubella syndrome.</p>

        <h3>Transmission</h3>
        <p>The virus crosses the placenta following maternal infection and can interfere with fetal development, particularly during early pregnancy.</p>

        <h3>Classic Clinical Triad</h3>
        <ul>
            <li><strong>Sensorineural deafness:</strong> One of the most common manifestations.</li>
            <li><strong>Cataracts:</strong> May cause visual impairment.</li>
            <li><strong>Congenital heart disease:</strong> Particularly patent ductus arteriosus and pulmonary artery abnormalities.</li>
        </ul>

        <h3>Other Manifestations</h3>
        <ul>
            <li>Microcephaly.</li>
            <li>Developmental impairment.</li>
            <li>Hepatosplenomegaly.</li>
            <li>Thrombocytopenic purpura.</li>
            <li>Radiolucent bone lesions.</li>
        </ul>

        <h3>Diagnosis and Prevention</h3>
        <ul>
            <li>Rubella-specific IgM testing in the infant.</li>
            <li>RT-PCR in selected cases.</li>
            <li>Assessment of hearing, vision and cardiac function.</li>
            <li>Prevention through rubella-containing vaccines before pregnancy.</li>
            <li>Live rubella-containing vaccines are contraindicated during pregnancy.</li>
        </ul>

        <h2>6. Neonatal Herpes Simplex Virus (HSV) Infection</h2>
        <p>Neonatal herpes is usually caused by HSV-2, although HSV-1 also causes neonatal infection.</p>

        <h3>Transmission</h3>
        <ul>
            <li>Most neonatal infections are acquired during delivery through exposure to infected genital secretions.</li>
            <li>Intrauterine transmission is rare.</li>
            <li>Postnatal transmission may occur through contact with active oral or skin herpes lesions.</li>
        </ul>

        <h3>Clinical Forms</h3>
        <ol>
            <li><strong>Skin, eye and mouth disease:</strong> Vesicular lesions, conjunctivitis and oral ulcers.</li>
            <li><strong>Central nervous system disease:</strong> Encephalitis, seizures, lethargy and poor feeding.</li>
            <li><strong>Disseminated disease:</strong> Involvement of multiple organs, including the liver, lungs, adrenal glands and brain.</li>
        </ol>

        <h3>Diagnosis</h3>
        <ul>
            <li>HSV PCR from lesion swabs.</li>
            <li>CSF HSV PCR when CNS infection is suspected.</li>
            <li>Blood HSV PCR and samples from appropriate mucosal sites.</li>
            <li>Liver function tests and other investigations to assess disseminated disease.</li>
        </ul>

        <h3>Treatment and Prevention</h3>
        <ul>
            <li>Prompt intravenous acyclovir is essential when neonatal HSV is suspected.</li>
            <li>Prolonged treatment and follow-up are required according to the disease form.</li>
            <li>Maternal genital herpes should be assessed during pregnancy.</li>
            <li>Caesarean delivery is recommended in certain circumstances, particularly active genital lesions or prodromal symptoms at labour.</li>
            <li>Avoid direct contact between newborns and active herpetic lesions.</li>
        </ul>

        <h2>7. Congenital and Neonatal Varicella-Zoster Virus Infection</h2>
        <p>Varicella-zoster virus belongs to the family Herpesviridae and causes chickenpox.</p>

        <h3>Congenital Varicella Syndrome</h3>
        <p>Maternal varicella infection during early pregnancy can rarely cause congenital varicella syndrome.</p>
        <ul>
            <li>Skin scarring in a dermatomal distribution.</li>
            <li>Hypoplasia of affected limbs.</li>
            <li>Eye abnormalities.</li>
            <li>Neurological abnormalities.</li>
            <li>Growth restriction.</li>
        </ul>

        <h3>Neonatal Varicella</h3>
        <p>Neonatal infection can be severe when maternal chickenpox occurs close to delivery, particularly around the period shortly before or after birth.</p>
        <ul>
            <li>Generalised vesicular rash.</li>
            <li>Pneumonia.</li>
            <li>Hepatitis.</li>
            <li>Encephalitis and disseminated disease.</li>
        </ul>

        <h3>Diagnosis and Prevention</h3>
        <ul>
            <li>Clinical examination and VZV PCR from lesion material.</li>
            <li>Varicella-zoster immunoglobulin may be indicated for exposed high-risk newborns according to guidelines.</li>
            <li>Intravenous acyclovir is used for severe neonatal varicella.</li>
            <li>Varicella vaccination before pregnancy for susceptible individuals where recommended.</li>
        </ul>

        <h2>8. Congenital Zika Virus Infection</h2>
        <p>Zika virus belongs to the family Flaviviridae and is transmitted mainly by Aedes mosquitoes.</p>

        <h3>Transmission</h3>
        <ul>
            <li>Transplacental transmission from mother to fetus.</li>
            <li>Mosquito bites.</li>
            <li>Sexual transmission.</li>
            <li>Other less common routes, including laboratory exposure.</li>
        </ul>

        <h3>Congenital Zika Syndrome</h3>
        <ul>
            <li>Severe microcephaly.</li>
            <li>Intracranial calcifications.</li>
            <li>Abnormal brain development.</li>
            <li>Eye abnormalities.</li>
            <li>Congenital contractures.</li>
            <li>Hypertonia and neurological impairment.</li>
            <li>Seizures and developmental difficulties.</li>
        </ul>

        <h3>Diagnosis and Prevention</h3>
        <ul>
            <li>Maternal and infant testing using appropriate molecular and serological methods.</li>
            <li>Interpretation of serology may be difficult because of cross-reactivity with other flaviviruses.</li>
            <li>Ultrasound and other neuroimaging may identify fetal abnormalities.</li>
            <li>Prevention includes mosquito control and measures to prevent sexual transmission.</li>
            <li>No licensed Zika vaccine is currently available for routine prevention.</li>
        </ul>

        <h2>9. Congenital Parvovirus B19 Infection</h2>
        <p>Parvovirus B19 is a small non-enveloped single-stranded DNA virus that infects erythroid precursor cells.</p>

        <h3>Pathogenesis</h3>
        <p>Maternal infection may cause fetal infection and suppression of red blood cell production, resulting in severe fetal anaemia.</p>

        <h3>Complications</h3>
        <ul>
            <li>Severe fetal anaemia.</li>
            <li>Hydrops fetalis.</li>
            <li>Fetal heart failure.</li>
            <li>Pregnancy loss in some cases.</li>
        </ul>

        <h3>Diagnosis and Management</h3>
        <ul>
            <li>Maternal IgM and IgG serology.</li>
            <li>PCR testing in selected cases.</li>
            <li>Ultrasound and Doppler assessment for fetal anaemia.</li>
            <li>Intrauterine blood transfusion may be required for severe fetal anaemia.</li>
        </ul>

        <h2>10. Perinatal HIV Infection</h2>
        <p>Human immunodeficiency virus (HIV) can be transmitted from an infected mother to her child during pregnancy, labour, delivery or breastfeeding.</p>

        <h3>Transmission Risk</h3>
        <ul>
            <li>Maternal viral load is a major determinant of transmission risk.</li>
            <li>Absence of effective maternal antiretroviral therapy increases risk.</li>
            <li>Breastfeeding can transmit HIV when maternal infection is present, although effective treatment greatly reduces transmission risk.</li>
        </ul>

        <h3>Prevention of Mother-to-Child Transmission</h3>
        <ul>
            <li>HIV testing during pregnancy and appropriate follow-up.</li>
            <li>Effective maternal antiretroviral therapy.</li>
            <li>Viral load monitoring and adherence support.</li>
            <li>Appropriate intrapartum management.</li>
            <li>Antiretroviral prophylaxis for exposed infants according to risk and national guidelines.</li>
            <li>Appropriate infant feeding counselling in accordance with national guidance.</li>
        </ul>

        <h3>Diagnosis in Exposed Infants</h3>
        <ul>
            <li>HIV virological testing, such as nucleic acid testing, is used for early infant diagnosis.</li>
            <li>Maternal antibodies may persist in infants, making antibody testing alone unsuitable for early diagnosis.</li>
            <li>Repeat testing is required according to the national testing schedule.</li>
        </ul>

        <h2>11. Perinatal Hepatitis B Virus Infection</h2>
        <p>Hepatitis B virus belongs to the family Hepadnaviridae and can be transmitted from an infected mother to her baby, particularly during delivery.</p>

        <h3>Clinical Importance</h3>
        <ul>
            <li>Perinatal infection carries a high risk of developing chronic HBV infection.</li>
            <li>Chronic infection may later cause cirrhosis and hepatocellular carcinoma.</li>
        </ul>

        <h3>Prevention</h3>
        <ul>
            <li>Maternal screening for hepatitis B surface antigen (HBsAg).</li>
            <li>Timely hepatitis B birth-dose vaccination according to national recommendations.</li>
            <li>Hepatitis B immunoglobulin (HBIG) for infants when indicated and available.</li>
            <li>Maternal tenofovir may be recommended for women with high HBV DNA levels according to clinical guidelines.</li>
            <li>Completion of the infant hepatitis B vaccine series.</li>
        </ul>

        <h3>Diagnosis</h3>
        <ul>
            <li>HBsAg testing.</li>
            <li>HBV DNA testing where indicated.</li>
            <li>Follow-up serological testing after completion of vaccination when recommended.</li>
        </ul>

        <h2>12. Perinatal Hepatitis C Virus Infection</h2>
        <p>Hepatitis C virus belongs to the family Flaviviridae and may be transmitted from an infected mother to her infant.</p>
        <ul>
            <li>Transmission occurs mainly during pregnancy or childbirth.</li>
            <li>Maternal HCV RNA positivity is associated with transmission risk.</li>
            <li>There is no established vaccine or routine immunoglobulin prophylaxis for HCV.</li>
            <li>Infants born to mothers with HCV infection require appropriate follow-up testing.</li>
            <li>HCV RNA nucleic acid testing can be performed from approximately 2 months of age according to current testing guidance.</li>
            <li>Anti-HCV antibody testing is generally performed at or after 18 months of age because maternal antibodies may persist.</li>
        </ul>

        <h2>13. Other Perinatal Viral Infections</h2>

        <h3>Enteroviruses</h3>
        <ul>
            <li>Can be transmitted from mother to infant around delivery.</li>
            <li>May cause neonatal sepsis-like illness.</li>
            <li>Severe disease may include hepatitis, myocarditis, meningitis and encephalitis.</li>
            <li>Diagnosis may involve PCR from blood, CSF or other appropriate specimens.</li>
        </ul>

        <h3>Influenza Viruses</h3>
        <ul>
            <li>Maternal influenza can cause significant illness during pregnancy.</li>
            <li>Maternal fever and severe systemic illness may adversely affect pregnancy outcomes.</li>
            <li>Prevention includes influenza vaccination during pregnancy according to recommendations.</li>
        </ul>

        <h2>14. General Diagnosis of Congenital and Perinatal Viral Infections</h2>
        <ul>
            <li><strong>Maternal history:</strong> Previous infection, vaccination status, symptoms and relevant exposures.</li>
            <li><strong>Serology:</strong> Virus-specific IgM and IgG where appropriate.</li>
            <li><strong>PCR:</strong> Detects viral genetic material in blood, urine, CSF or other suitable specimens.</li>
            <li><strong>Ultrasound:</strong> May identify fetal abnormalities and growth disturbances.</li>
            <li><strong>Neuroimaging:</strong> Helps assess congenital brain abnormalities.</li>
            <li><strong>Newborn examination:</strong> Includes hearing, vision, neurological and growth assessment.</li>
        </ul>
        <p>Testing methods and timing vary between infections. Maternal IgG may cross the placenta, so its presence in a newborn does not automatically prove that the infant is infected.</p>

        <h2>15. General Prevention Strategies</h2>
        <ul>
            <li>Routine antenatal care and maternal infection screening.</li>
            <li>Vaccination before or during pregnancy when appropriate.</li>
            <li>Good hand hygiene and food safety.</li>
            <li>Prevention of mosquito and other vector bites.</li>
            <li>Safe sexual practices and appropriate maternal treatment.</li>
            <li>Screening and treatment of maternal HIV and hepatitis infections.</li>
            <li>Timely newborn immunisation and prophylaxis.</li>
            <li>Appropriate infant follow-up and early intervention services.</li>
        </ul>

        <h2>16. Comparison of Important Congenital Viral Infections</h2>
        <table>
            <tr><th>Infection</th><th>Characteristic finding</th></tr>
            <tr><td>CMV</td><td>Periventricular calcifications and sensorineural hearing loss</td></tr>
            <tr><td>Rubella</td><td>Cataracts, deafness and patent ductus arteriosus</td></tr>
            <tr><td>HSV</td><td>Neonatal vesicles, encephalitis or disseminated infection</td></tr>
            <tr><td>VZV</td><td>Dermatomal scarring and limb hypoplasia in congenital syndrome</td></tr>
            <tr><td>Zika</td><td>Severe microcephaly and brain abnormalities</td></tr>
            <tr><td>Parvovirus B19</td><td>Fetal anaemia and hydrops fetalis</td></tr>
            <tr><td>HIV</td><td>Paediatric HIV infection</td></tr>
            <tr><td>HBV</td><td>High risk of chronic infection after perinatal transmission</td></tr>
        </table>

        <h2>17. Important Examination Points</h2>
        <ul>
            <li>CMV is a major cause of congenital viral infection and non-genetic sensorineural hearing loss.</li>
            <li>Congenital rubella classically causes deafness, cataracts and congenital heart disease.</li>
            <li>Neonatal HSV commonly occurs through exposure during delivery.</li>
            <li>Congenital varicella syndrome may cause skin scarring and limb hypoplasia.</li>
            <li>Zika virus can cause severe congenital brain abnormalities.</li>
            <li>Parvovirus B19 can cause fetal anaemia and hydrops fetalis.</li>
            <li>Maternal antiretroviral therapy reduces HIV mother-to-child transmission.</li>
            <li>Timely hepatitis B vaccination helps prevent perinatal HBV infection.</li>
            <li>HCV-exposed infants require age-appropriate virological or serological testing.</li>
            <li>Congenital and perinatal infections require early diagnosis and long-term follow-up where indicated.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Congenital and Perinatal Viral Infections</h2>

        <h3>1. Definition</h3>
        <p>Infections transmitted from mother to child during pregnancy, delivery or after birth.</p>

        <h3>2. Routes of Transmission</h3>
        <ul>
            <li>Transplacental transmission.</li>
            <li>Intrapartum transmission during delivery.</li>
            <li>Postnatal transmission, including breastfeeding and close contact.</li>
        </ul>

        <h3>3. Major Viruses and Their Effects</h3>
        <ul>
            <li><strong>CMV:</strong> Hearing loss, microcephaly and periventricular calcifications.</li>
            <li><strong>Rubella:</strong> Deafness, cataracts and congenital heart disease.</li>
            <li><strong>HSV:</strong> Skin, eye, mouth, CNS and disseminated neonatal disease.</li>
            <li><strong>VZV:</strong> Congenital varicella syndrome and neonatal chickenpox.</li>
            <li><strong>Zika:</strong> Microcephaly and congenital brain abnormalities.</li>
            <li><strong>Parvovirus B19:</strong> Fetal anaemia and hydrops fetalis.</li>
            <li><strong>HIV:</strong> Paediatric HIV infection.</li>
            <li><strong>HBV:</strong> High risk of chronic infection after perinatal transmission.</li>
            <li><strong>HCV:</strong> Perinatal hepatitis C infection.</li>
            <li><strong>Enteroviruses:</strong> Neonatal sepsis-like illness and meningitis.</li>
        </ul>

        <h3>4. Important Diagnostic Tests</h3>
        <ul>
            <li>CMV — saliva or urine PCR within the first 21 days of life.</li>
            <li>Rubella — infant IgM and PCR where appropriate.</li>
            <li>HSV — lesion, blood and CSF PCR.</li>
            <li>VZV — PCR from lesion material.</li>
            <li>Zika — molecular and serological testing where indicated.</li>
            <li>Parvovirus B19 — maternal IgM/IgG and PCR when appropriate.</li>
            <li>HIV — infant nucleic acid testing.</li>
            <li>HBV — HBsAg and HBV DNA when indicated.</li>
            <li>HCV — infant HCV RNA testing or later anti-HCV testing.</li>
        </ul>

        <h3>5. Prevention</h3>
        <ul>
            <li>Antenatal screening and appropriate treatment.</li>
            <li>Maternal vaccination before pregnancy where appropriate.</li>
            <li>Maternal antiretroviral therapy for HIV.</li>
            <li>Timely hepatitis B birth-dose vaccination and HBIG where indicated.</li>
            <li>Appropriate neonatal prophylaxis for selected infections.</li>
            <li>Hand hygiene, safe food and vector control.</li>
            <li>Newborn follow-up and developmental monitoring.</li>
        </ul>

        <h3>6. Important Examination Pearls</h3>
        <ul>
            <li>CMV — periventricular calcifications.</li>
            <li>Rubella — deafness, cataracts and PDA.</li>
            <li>HSV — neonatal encephalitis and disseminated infection.</li>
            <li>VZV — limb hypoplasia and dermatomal scarring.</li>
            <li>Zika — severe microcephaly.</li>
            <li>Parvovirus B19 — fetal hydrops.</li>
            <li>HIV — maternal ART reduces transmission.</li>
            <li>HBV — timely birth-dose vaccination is essential.</li>
            <li>CMV diagnosis — urine or saliva PCR within 21 days.</li>
        </ul>
    `
},

{
    id: "oncogenic-viruses-virus-associated-cancers",
    title: "46. Oncogenic Viruses and Virus-Associated Cancers",

    detail: `
        <h2>1. Introduction</h2>
        <p>Oncogenic viruses are viruses that can contribute to the development of cancer in humans. They may cause cellular transformation through viral gene expression, chronic inflammation, immune suppression or disruption of normal cell-cycle regulation.</p>
        <p>Viral infection does not automatically lead to cancer. Additional host, environmental and viral factors usually influence whether malignancy develops.</p>

        <h2>2. Major Human Oncogenic Viruses</h2>
        <table>
            <tr><th>Virus</th><th>Associated malignancy</th></tr>
            <tr><td>Human papillomavirus (HPV)</td><td>Cervical, anal, penile, vulvar, vaginal and oropharyngeal cancers</td></tr>
            <tr><td>Epstein-Barr virus (EBV)</td><td>Burkitt lymphoma, Hodgkin lymphoma, nasopharyngeal carcinoma and some gastric cancers</td></tr>
            <tr><td>Hepatitis B virus (HBV)</td><td>Hepatocellular carcinoma</td></tr>
            <tr><td>Hepatitis C virus (HCV)</td><td>Hepatocellular carcinoma and some B-cell non-Hodgkin lymphomas</td></tr>
            <tr><td>Human T-cell lymphotropic virus type 1 (HTLV-1)</td><td>Adult T-cell leukaemia/lymphoma</td></tr>
            <tr><td>Human herpesvirus 8 (HHV-8)</td><td>Kaposi sarcoma and primary effusion lymphoma</td></tr>
            <tr><td>Merkel cell polyomavirus (MCPyV)</td><td>Merkel cell carcinoma</td></tr>
        </table>

        <h2>3. Mechanisms of Viral Oncogenesis</h2>

        <h3>A. Activation of Cellular Growth Pathways</h3>
        <p>Some viral proteins activate pathways that promote cell division and survival. This can cause infected cells to proliferate abnormally.</p>

        <h3>B. Inactivation of Tumour-Suppressor Proteins</h3>
        <p>Some viruses produce proteins that interfere with tumour-suppressor proteins such as p53 and retinoblastoma protein (Rb). These proteins normally help control cell division, DNA repair and programmed cell death.</p>

        <h3>C. Chronic Inflammation</h3>
        <p>Persistent viral infections may cause long-term inflammation, tissue injury and repeated cycles of cellular regeneration. This increases opportunities for genetic damage and malignant transformation.</p>

        <h3>D. Integration of Viral Genetic Material</h3>
        <p>Some viruses integrate their genetic material into the host genome. Integration may alter cellular gene regulation or promote continued expression of viral oncogenic proteins.</p>
        <p>Integration is important in HPV-associated carcinogenesis and some HBV-associated cancers, although it is not required for all virus-associated malignancies.</p>

        <h3>E. Immunosuppression and Immune Evasion</h3>
        <p>Impaired immune surveillance allows infected or abnormal cells to escape destruction. This is particularly important in people with advanced HIV infection, organ transplants or other forms of immunosuppression.</p>

        <h2>4. Human Papillomavirus (HPV)</h2>
        <p>HPV is a non-enveloped double-stranded DNA virus belonging to the family Papillomaviridae.</p>

        <h3>High-Risk HPV Types</h3>
        <ul>
            <li>HPV 16 and 18 are particularly important high-risk types.</li>
            <li>Other high-risk types include HPV 31, 33, 45, 52 and 58.</li>
            <li>Persistent infection with high-risk HPV types can cause precancerous lesions and malignancy.</li>
        </ul>

        <h3>Oncogenic Mechanism</h3>
        <ul>
            <li><strong>E6 protein:</strong> Promotes degradation of the tumour-suppressor protein p53.</li>
            <li><strong>E7 protein:</strong> Interferes with retinoblastoma protein (Rb), releasing E2F transcription factors and promoting cell-cycle progression.</li>
            <li>Persistent expression of E6 and E7 contributes to uncontrolled cellular proliferation and malignant transformation.</li>
        </ul>

        <h3>Associated Cancers</h3>
        <ul>
            <li>Cervical cancer.</li>
            <li>Anal cancer.</li>
            <li>Penile cancer.</li>
            <li>Vulvar and vaginal cancers.</li>
            <li>Oropharyngeal cancer, particularly involving the tonsils and base of the tongue.</li>
        </ul>

        <h3>Prevention</h3>
        <ul>
            <li>HPV vaccination before exposure to the virus.</li>
            <li>Cervical cancer screening using HPV testing, cytology or other nationally recommended methods.</li>
            <li>Appropriate follow-up and treatment of precancerous cervical lesions.</li>
        </ul>

        <h2>5. Epstein-Barr Virus (EBV)</h2>
        <p>EBV is a member of the family Herpesviridae and is also known as human herpesvirus 4 (HHV-4).</p>

        <h3>Transmission and Infection</h3>
        <ul>
            <li>Spread mainly through saliva.</li>
            <li>Causes infectious mononucleosis.</li>
            <li>Establishes lifelong latency, particularly in B lymphocytes.</li>
        </ul>

        <h3>Associated Malignancies</h3>
        <ul>
            <li>Burkitt lymphoma.</li>
            <li>Hodgkin lymphoma, particularly some subtypes.</li>
            <li>Nasopharyngeal carcinoma.</li>
            <li>Some gastric carcinomas.</li>
            <li>Post-transplant lymphoproliferative disorders.</li>
            <li>Some other lymphoproliferative diseases in immunocompromised individuals.</li>
        </ul>

        <h3>Oncogenic Mechanisms</h3>
        <ul>
            <li>Latent membrane protein 1 (LMP1) can activate cellular signalling pathways that promote cell survival and proliferation.</li>
            <li>LMP2 proteins can support survival signalling in infected cells.</li>
            <li>EBV nuclear antigens, including EBNA2, regulate viral and cellular gene expression.</li>
            <li>Viral latency allows EBV to persist within host cells.</li>
        </ul>

        <h3>Diagnosis</h3>
        <ul>
            <li>EBV serology, including VCA IgM, VCA IgG and EBNA antibodies.</li>
            <li>EBV DNA PCR in selected clinical situations.</li>
            <li>Tissue biopsy and specialised studies for suspected EBV-associated malignancies.</li>
        </ul>

        <h2>6. Hepatitis B Virus (HBV)</h2>
        <p>HBV is an enveloped DNA virus belonging to the family Hepadnaviridae. Persistent infection can cause chronic hepatitis, cirrhosis and hepatocellular carcinoma.</p>

        <h3>Oncogenic Mechanisms</h3>
        <ul>
            <li>Chronic hepatic inflammation and repeated hepatocyte injury.</li>
            <li>Regeneration of damaged liver tissue.</li>
            <li>Integration of HBV DNA into the host genome.</li>
            <li>Effects of viral proteins, including HBx, on cellular signalling and gene regulation.</li>
        </ul>

        <h3>Prevention</h3>
        <ul>
            <li>Hepatitis B vaccination.</li>
            <li>Prevention of blood-borne and sexual transmission.</li>
            <li>Screening of pregnant women and prevention of mother-to-child transmission.</li>
            <li>Appropriate antiviral treatment for eligible patients with chronic HBV infection.</li>
        </ul>

        <h2>7. Hepatitis C Virus (HCV)</h2>
        <p>HCV is an enveloped positive-sense single-stranded RNA virus belonging to the family Flaviviridae.</p>

        <h3>Oncogenic Mechanisms</h3>
        <ul>
            <li>Persistent infection causes chronic hepatic inflammation.</li>
            <li>Repeated liver cell injury and regeneration promote fibrosis and cirrhosis.</li>
            <li>Chronic immune stimulation can contribute to certain B-cell lymphomas.</li>
        </ul>
        <p>Unlike HBV, HCV does not normally integrate its genome into host DNA.</p>

        <h3>Prevention and Treatment</h3>
        <ul>
            <li>Blood screening and infection prevention.</li>
            <li>Safe injection practices.</li>
            <li>Direct-acting antiviral medicines can cure most treated HCV infections.</li>
            <li>There is currently no licensed HCV vaccine.</li>
        </ul>

        <h2>8. Human T-cell Lymphotropic Virus Type 1 (HTLV-1)</h2>
        <p>HTLV-1 is an enveloped RNA retrovirus belonging to the family Retroviridae. It infects CD4-positive T lymphocytes and is associated with adult T-cell leukaemia/lymphoma (ATLL).</p>

        <h3>Oncogenic Proteins</h3>
        <ul>
            <li><strong>Tax:</strong> Activates cellular signalling pathways, promotes proliferation and interferes with normal cell-cycle control.</li>
            <li><strong>HBZ:</strong> Helps maintain proliferation and survival of infected cells and contributes to disease development.</li>
        </ul>

        <h3>Associated Disease</h3>
        <ul>
            <li>Adult T-cell leukaemia/lymphoma.</li>
            <li>HTLV-1-associated myelopathy/tropical spastic paraparesis is an important non-malignant complication.</li>
        </ul>

        <h3>Transmission</h3>
        <ul>
            <li>Breastfeeding.</li>
            <li>Sexual contact.</li>
            <li>Contaminated blood products.</li>
            <li>Sharing contaminated needles.</li>
        </ul>

        <h2>9. Human Herpesvirus 8 (HHV-8)</h2>
        <p>HHV-8, also known as Kaposi sarcoma-associated herpesvirus, belongs to the family Herpesviridae.</p>

        <h3>Associated Malignancies</h3>
        <ul>
            <li>Kaposi sarcoma.</li>
            <li>Primary effusion lymphoma.</li>
            <li>HHV-8-associated multicentric Castleman disease.</li>
        </ul>

        <h3>Oncogenic Mechanisms</h3>
        <ul>
            <li>Viral proteins promote cell survival and proliferation.</li>
            <li>Some viral proteins stimulate angiogenesis, the formation of new blood vessels.</li>
            <li>Immune suppression increases the risk of HHV-8-associated malignancy.</li>
            <li>Viral latency-associated proteins help infected cells evade immune control.</li>
        </ul>

        <h3>Clinical Importance</h3>
        <p>Kaposi sarcoma often presents as red, purple or brown skin and mucosal lesions. It may also involve lymph nodes and internal organs.</p>

        <h2>10. Merkel Cell Polyomavirus (MCPyV)</h2>
        <p>Merkel cell polyomavirus is a small, non-enveloped double-stranded DNA virus belonging to the family Polyomaviridae.</p>
        <ul>
            <li>It is associated with Merkel cell carcinoma, an aggressive neuroendocrine skin cancer.</li>
            <li>Viral integration into host DNA is usually clonal in virus-positive tumours.</li>
            <li>Truncated large T antigen and small T antigen can interfere with normal cell-cycle regulation.</li>
            <li>Older age, immunosuppression and ultraviolet radiation are important risk factors for Merkel cell carcinoma.</li>
        </ul>

        <h2>11. HIV and Virus-Associated Malignancy</h2>
        <p>HIV is not generally considered a directly transforming oncogenic virus. However, HIV-associated immunosuppression increases the risk of cancers caused by other oncogenic viruses.</p>
        <p>Important associated malignancies include:</p>
        <ul>
            <li>Kaposi sarcoma associated with HHV-8.</li>
            <li>Some non-Hodgkin lymphomas associated with EBV.</li>
            <li>HPV-associated cervical and anal cancers.</li>
            <li>Some other virus-associated malignancies in immunocompromised individuals.</li>
        </ul>
        <p>Effective antiretroviral therapy improves immune function and reduces the risk of several AIDS-associated malignancies.</p>

        <h2>12. Diagnosis of Virus-Associated Cancers</h2>
        <ul>
            <li><strong>Histopathology:</strong> Examination of tissue samples to identify malignant changes.</li>
            <li><strong>Immunohistochemistry:</strong> Detection of viral proteins or tumour-associated markers in tissue.</li>
            <li><strong>PCR:</strong> Detection of viral DNA or RNA in appropriate specimens.</li>
            <li><strong>In situ hybridisation:</strong> Demonstration of viral nucleic acids within tumour cells.</li>
            <li><strong>Serology:</strong> Detection of antibodies against selected viral antigens, useful in specific clinical settings.</li>
            <li><strong>Imaging:</strong> Assessment of tumour extent and possible spread.</li>
        </ul>
        <p>Detection of a virus in a patient does not by itself establish that a particular cancer is caused by that virus. The diagnosis requires appropriate clinical and pathological evidence.</p>

        <h2>13. Prevention of Virus-Associated Cancers</h2>
        <ul>
            <li>HPV vaccination.</li>
            <li>HBV vaccination.</li>
            <li>Appropriate screening and treatment of cervical precancerous lesions.</li>
            <li>Prevention, testing and treatment of chronic HBV and HCV infections.</li>
            <li>Safe blood transfusion and injection practices.</li>
            <li>Prevention of HIV and effective antiretroviral treatment.</li>
            <li>Monitoring of immunocompromised patients where clinically indicated.</li>
            <li>Early diagnosis and treatment of virus-associated malignancies.</li>
        </ul>

        <h2>14. Summary Table of Oncogenic Viruses</h2>
        <table>
            <tr><th>Virus</th><th>Viral family</th><th>Major associated cancer</th></tr>
            <tr><td>High-risk HPV</td><td>Papillomaviridae</td><td>Cervical and anogenital cancers</td></tr>
            <tr><td>EBV</td><td>Herpesviridae</td><td>Burkitt lymphoma and nasopharyngeal carcinoma</td></tr>
            <tr><td>HBV</td><td>Hepadnaviridae</td><td>Hepatocellular carcinoma</td></tr>
            <tr><td>HCV</td><td>Flaviviridae</td><td>Hepatocellular carcinoma</td></tr>
            <tr><td>HTLV-1</td><td>Retroviridae</td><td>Adult T-cell leukaemia/lymphoma</td></tr>
            <tr><td>HHV-8</td><td>Herpesviridae</td><td>Kaposi sarcoma</td></tr>
            <tr><td>MCPyV</td><td>Polyomaviridae</td><td>Merkel cell carcinoma</td></tr>
        </table>

        <h2>15. Important Examination Points</h2>
        <ul>
            <li>HPV E6 promotes p53 degradation.</li>
            <li>HPV E7 interferes with retinoblastoma protein.</li>
            <li>EBV is associated with Burkitt lymphoma and nasopharyngeal carcinoma.</li>
            <li>HBV and HCV are associated with hepatocellular carcinoma.</li>
            <li>HTLV-1 causes adult T-cell leukaemia/lymphoma.</li>
            <li>HHV-8 causes Kaposi sarcoma.</li>
            <li>Merkel cell polyomavirus is associated with Merkel cell carcinoma.</li>
            <li>HIV increases cancer risk mainly through immunosuppression and associated infections.</li>
            <li>HPV and HBV vaccines help prevent virus-associated cancers.</li>
            <li>Persistent infection and host immune factors are important in viral oncogenesis.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Oncogenic Viruses and Virus-Associated Cancers</h2>

        <h3>1. Definition</h3>
        <p>Oncogenic viruses are viruses that contribute to the development of malignancy through cellular transformation, chronic inflammation, immune suppression or disruption of normal cell-cycle regulation.</p>

        <h3>2. Major Oncogenic Viruses</h3>
        <ul>
            <li><strong>HPV:</strong> Cervical, anal and oropharyngeal cancers.</li>
            <li><strong>EBV:</strong> Burkitt lymphoma, Hodgkin lymphoma and nasopharyngeal carcinoma.</li>
            <li><strong>HBV:</strong> Hepatocellular carcinoma.</li>
            <li><strong>HCV:</strong> Hepatocellular carcinoma and some B-cell lymphomas.</li>
            <li><strong>HTLV-1:</strong> Adult T-cell leukaemia/lymphoma.</li>
            <li><strong>HHV-8:</strong> Kaposi sarcoma.</li>
            <li><strong>MCPyV:</strong> Merkel cell carcinoma.</li>
        </ul>

        <h3>3. Important Oncogenic Mechanisms</h3>
        <ul>
            <li>Activation of cellular growth pathways.</li>
            <li>Inactivation of tumour-suppressor proteins.</li>
            <li>Chronic inflammation and repeated tissue injury.</li>
            <li>Integration of viral genetic material in selected infections.</li>
            <li>Immune evasion and reduced tumour immune surveillance.</li>
        </ul>

        <h3>4. Important Viral Proteins</h3>
        <ul>
            <li><strong>HPV E6:</strong> Promotes degradation of p53.</li>
            <li><strong>HPV E7:</strong> Interferes with Rb.</li>
            <li><strong>EBV LMP1:</strong> Promotes cellular survival and proliferation.</li>
            <li><strong>HTLV-1 Tax:</strong> Activates cellular signalling and proliferation.</li>
            <li><strong>HTLV-1 HBZ:</strong> Supports survival and proliferation of infected cells.</li>
            <li><strong>HBV HBx:</strong> Alters cellular signalling and gene regulation.</li>
            <li><strong>MCPyV T antigens:</strong> Interfere with cell-cycle regulation.</li>
        </ul>

        <h3>5. Diagnosis</h3>
        <ul>
            <li>Histopathology.</li>
            <li>Immunohistochemistry.</li>
            <li>PCR for viral nucleic acids.</li>
            <li>In situ hybridisation.</li>
            <li>Appropriate imaging and clinical assessment.</li>
        </ul>

        <h3>6. Prevention</h3>
        <ul>
            <li>HPV vaccination.</li>
            <li>HBV vaccination.</li>
            <li>Cervical cancer screening.</li>
            <li>Prevention and treatment of chronic viral hepatitis.</li>
            <li>Safe blood and injection practices.</li>
            <li>HIV prevention and effective antiretroviral treatment.</li>
        </ul>

        <h3>7. Examination Pearls</h3>
        <ul>
            <li>HPV 16 and 18 — important high-risk HPV types.</li>
            <li>HPV E6 — p53 degradation.</li>
            <li>HPV E7 — Rb inactivation.</li>
            <li>EBV — Burkitt lymphoma.</li>
            <li>HBV and HCV — hepatocellular carcinoma.</li>
            <li>HTLV-1 — adult T-cell leukaemia/lymphoma.</li>
            <li>HHV-8 — Kaposi sarcoma.</li>
            <li>MCPyV — Merkel cell carcinoma.</li>
            <li>HIV increases malignancy risk through immunosuppression.</li>
        </ul>
    `
},

{
    id: "antiviral-drugs-treatment",
    title: "47. Antiviral Drugs and Treatment of Viral Infections",

    detail: `
        <h2>1. Introduction</h2>
        <p>Antiviral drugs are medicines used to prevent or treat viral infections. They work by interfering with specific stages of the viral replication cycle or by modifying the host response to infection.</p>
        <p>Unlike antibacterial drugs, antiviral medicines must selectively inhibit viral processes while minimising damage to normal host cells.</p>

        <h2>2. General Principles of Antiviral Therapy</h2>
        <ul>
            <li><strong>Early treatment:</strong> Antiviral therapy is often most effective when started early in the course of infection.</li>
            <li><strong>Selective toxicity:</strong> Drugs target viral enzymes or processes that differ from those of human cells.</li>
            <li><strong>Specificity:</strong> Many antivirals are active against particular viruses rather than all viruses.</li>
            <li><strong>Combination therapy:</strong> Some infections, especially HIV and chronic hepatitis C in selected treatment settings, require combinations of antiviral medicines.</li>
            <li><strong>Resistance prevention:</strong> Appropriate drug combinations, adherence and correct dosing help reduce the development of antiviral resistance.</li>
            <li><strong>Supportive treatment:</strong> Hydration, oxygen, nutrition and management of complications may be essential alongside antiviral therapy.</li>
        </ul>

        <h2>3. Stages of Viral Replication Targeted by Antiviral Drugs</h2>
        <table>
            <tr><th>Replication stage</th><th>Drug action</th><th>Example</th></tr>
            <tr><td>Attachment and entry</td><td>Prevents virus from entering host cells</td><td>Maraviroc</td></tr>
            <tr><td>Uncoating</td><td>Interferes with release of viral genetic material</td><td>Amantadine against influenza A, where susceptibility exists</td></tr>
            <tr><td>Nucleic acid synthesis</td><td>Inhibits viral polymerases or reverse transcriptase</td><td>Acyclovir, tenofovir</td></tr>
            <tr><td>Integration</td><td>Prevents integration of viral DNA into host DNA</td><td>Dolutegravir</td></tr>
            <tr><td>Protein processing</td><td>Inhibits viral protease</td><td>Darunavir</td></tr>
            <tr><td>Assembly and release</td><td>Interferes with formation or release of new virions</td><td>Oseltamivir</td></tr>
        </table>

        <h2>4. Anti-Herpesvirus Drugs</h2>
        <p>Herpesviruses include herpes simplex virus types 1 and 2 (HSV-1 and HSV-2), varicella-zoster virus (VZV), cytomegalovirus (CMV) and other human herpesviruses.</p>

        <h3>A. Acyclovir</h3>
        <p>Acyclovir is an antiviral drug mainly used against HSV-1, HSV-2 and VZV.</p>
        <ul>
            <li>It is a guanosine nucleoside analogue.</li>
            <li>It is initially activated by viral thymidine kinase in susceptible infected cells.</li>
            <li>Cellular enzymes convert it into the active triphosphate form.</li>
            <li>It inhibits viral DNA polymerase and causes DNA chain termination.</li>
        </ul>
        <p><strong>Clinical uses:</strong></p>
        <ul>
            <li>Genital herpes.</li>
            <li>Herpes labialis in selected cases.</li>
            <li>Herpes simplex encephalitis, using intravenous treatment.</li>
            <li>Varicella and herpes zoster in selected patients.</li>
            <li>Neonatal herpes simplex infection, using intravenous acyclovir.</li>
        </ul>

        <h3>B. Valacyclovir</h3>
        <ul>
            <li>Oral prodrug of acyclovir.</li>
            <li>Has better oral bioavailability than acyclovir.</li>
            <li>Used for genital herpes, cold sores and herpes zoster.</li>
        </ul>

        <h3>C. Famciclovir</h3>
        <ul>
            <li>Oral prodrug of penciclovir.</li>
            <li>Used for selected HSV and VZV infections.</li>
        </ul>

        <h3>D. Ganciclovir and Valganciclovir</h3>
        <ul>
            <li>Important drugs for cytomegalovirus infections.</li>
            <li>Ganciclovir inhibits viral DNA polymerase after intracellular activation.</li>
            <li>Valganciclovir is an oral prodrug of ganciclovir.</li>
            <li>Used in selected CMV infections, including CMV disease in immunocompromised patients.</li>
            <li>Important adverse effects include bone marrow suppression, particularly neutropenia and anaemia.</li>
        </ul>

        <h3>E. Foscarnet</h3>
        <ul>
            <li>Directly inhibits viral DNA polymerase and other viral polymerases.</li>
            <li>Does not require activation by viral thymidine kinase.</li>
            <li>May be used for selected acyclovir-resistant HSV or ganciclovir-resistant CMV infections.</li>
            <li>Important adverse effects include kidney toxicity and electrolyte disturbances.</li>
        </ul>

        <h2>5. Anti-Influenza Drugs</h2>
        <p>Antiviral drugs for influenza are most useful when administered early, particularly in patients at increased risk of severe disease.</p>

        <h3>A. Oseltamivir</h3>
        <ul>
            <li>Oral neuraminidase inhibitor.</li>
            <li>Active against susceptible influenza A and B viruses.</li>
            <li>Prevents efficient release of newly formed viral particles from infected cells.</li>
            <li>Used for treatment and, in selected circumstances, post-exposure prophylaxis.</li>
        </ul>

        <h3>B. Zanamivir</h3>
        <ul>
            <li>Neuraminidase inhibitor administered by inhalation.</li>
            <li>Active against susceptible influenza A and B viruses.</li>
            <li>May cause bronchospasm and is generally avoided in patients with significant underlying airway disease.</li>
        </ul>

        <h3>C. Peramivir</h3>
        <ul>
            <li>Intravenous neuraminidase inhibitor.</li>
            <li>Used in selected patients with acute influenza.</li>
        </ul>

        <h3>D. Baloxavir Marboxil</h3>
        <ul>
            <li>Inhibits influenza virus cap-dependent endonuclease.</li>
            <li>Interferes with viral messenger RNA synthesis.</li>
            <li>Can be used as a single-dose oral treatment in eligible patients under applicable guidelines.</li>
        </ul>

        <h3>E. Amantadine and Rimantadine</h3>
        <ul>
            <li>Historically used against influenza A.</li>
            <li>Interfere with the M2 ion channel and viral uncoating.</li>
            <li>Widespread resistance means they are not recommended for routine treatment of currently circulating seasonal influenza viruses.</li>
        </ul>

        <h2>6. Antiretroviral Drugs Used in HIV Infection</h2>
        <p>HIV treatment involves combination antiretroviral therapy (ART), usually using medicines from different drug classes.</p>

        <h3>A. Nucleoside and Nucleotide Reverse Transcriptase Inhibitors (NRTIs)</h3>
        <p>These drugs inhibit HIV reverse transcriptase and interfere with viral DNA synthesis.</p>
        <ul>
            <li>Tenofovir.</li>
            <li>Lamivudine.</li>
            <li>Emtricitabine.</li>
            <li>Abacavir.</li>
            <li>Zidovudine.</li>
        </ul>

        <h3>B. Non-Nucleoside Reverse Transcriptase Inhibitors (NNRTIs)</h3>
        <p>These drugs bind to reverse transcriptase at a site different from that used by NRTIs and inhibit its activity.</p>
        <ul>
            <li>Efavirenz.</li>
            <li>Nevirapine.</li>
            <li>Rilpivirine.</li>
            <li>Doravirine.</li>
        </ul>

        <h3>C. Integrase Strand Transfer Inhibitors (INSTIs)</h3>
        <p>These drugs inhibit HIV integrase, preventing integration of viral DNA into the host genome.</p>
        <ul>
            <li>Dolutegravir.</li>
            <li>Bictegravir.</li>
            <li>Raltegravir.</li>
            <li>Cabotegravir.</li>
        </ul>

        <h3>D. Protease Inhibitors (PIs)</h3>
        <p>These drugs inhibit HIV protease, preventing the processing of viral polyproteins into functional proteins.</p>
        <ul>
            <li>Darunavir.</li>
            <li>Atazanavir.</li>
            <li>Lopinavir.</li>
        </ul>

        <h3>E. Entry and Fusion Inhibitors</h3>
        <ul>
            <li><strong>Maraviroc:</strong> Blocks the CCR5 co-receptor used by certain HIV strains to enter cells.</li>
            <li><strong>Enfuvirtide:</strong> Interferes with fusion between HIV and the host cell membrane.</li>
            <li><strong>Fostemsavir:</strong> Binds to HIV gp120 and prevents viral attachment to host cells.</li>
        </ul>

        <h3>F. Pharmacokinetic Boosters</h3>
        <ul>
            <li>Ritonavir and cobicistat inhibit drug-metabolising enzymes and increase concentrations of selected antiretroviral medicines.</li>
            <li>They are used as pharmacokinetic enhancers in certain ART combinations.</li>
        </ul>

        <h3>Principles of HIV Treatment</h3>
        <ul>
            <li>Combination ART is recommended for people living with HIV.</li>
            <li>Modern regimens commonly include an integrase inhibitor with two nucleoside or nucleotide reverse transcriptase inhibitors.</li>
            <li>Viral load monitoring helps assess treatment response.</li>
            <li>Adherence is essential for maintaining viral suppression.</li>
            <li>Resistance testing may be required in selected treatment situations.</li>
            <li>Undetectable viral load maintained on effective ART prevents sexual transmission of HIV (U=U).</li>
        </ul>

        <h2>7. Antiviral Drugs for Hepatitis B</h2>
        <p>Chronic hepatitis B can be treated using nucleos(t)ide analogues that suppress viral replication.</p>

        <h3>Important Drugs</h3>
        <ul>
            <li>Tenofovir disoproxil fumarate (TDF).</li>
            <li>Tenofovir alafenamide (TAF).</li>
            <li>Entecavir.</li>
            <li>Pegylated interferon alfa in selected patients.</li>
        </ul>

        <h3>Mechanism of Action</h3>
        <ul>
            <li>Tenofovir and entecavir inhibit HBV polymerase and suppress viral DNA synthesis.</li>
            <li>Pegylated interferon alfa modifies antiviral immune responses.</li>
        </ul>

        <h3>Treatment Goals</h3>
        <ul>
            <li>Suppress HBV replication.</li>
            <li>Reduce liver inflammation and disease progression.</li>
            <li>Reduce the risk of cirrhosis and hepatocellular carcinoma.</li>
            <li>Achieve sustained control of infection.</li>
        </ul>
        <p>Current medicines usually suppress HBV rather than completely eliminate persistent viral templates such as covalently closed circular DNA (cccDNA).</p>

        <h2>8. Antiviral Drugs for Hepatitis C</h2>
        <p>Hepatitis C is treated with direct-acting antivirals (DAAs), which target specific viral proteins required for replication.</p>

        <h3>A. NS3/4A Protease Inhibitors</h3>
        <ul>
            <li>Glecaprevir.</li>
            <li>Grazoprevir.</li>
            <li>Voxilaprevir.</li>
            <li>Inhibit viral polyprotein processing.</li>
        </ul>

        <h3>B. NS5A Inhibitors</h3>
        <ul>
            <li>Velpatasvir.</li>
            <li>Ledipasvir.</li>
            <li>Pibrentasvir.</li>
            <li>Interfere with viral replication complex function and assembly.</li>
        </ul>

        <h3>C. NS5B Polymerase Inhibitors</h3>
        <ul>
            <li>Sofosbuvir.</li>
            <li>Inhibits the HCV RNA-dependent RNA polymerase.</li>
            <li>Prevents viral RNA synthesis.</li>
        </ul>

        <h3>Treatment Outcomes</h3>
        <ul>
            <li>Combination DAA regimens can cure more than 95% of appropriately treated patients in many settings.</li>
            <li>Sustained virological response (SVR) is generally defined as undetectable HCV RNA 12 weeks after treatment completion.</li>
            <li>There is no licensed HCV vaccine currently available.</li>
        </ul>

        <h2>9. Antiviral Drugs for SARS-CoV-2</h2>
        <p>COVID-19 is caused by SARS-CoV-2, a coronavirus that replicates using an RNA-dependent RNA polymerase and a viral main protease.</p>

        <h3>A. Nirmatrelvir/Ritonavir</h3>
        <ul>
            <li>Nirmatrelvir inhibits the SARS-CoV-2 main protease (Mpro or 3CLpro).</li>
            <li>Ritonavir increases nirmatrelvir exposure by inhibiting its metabolism.</li>
            <li>Used early in eligible patients at increased risk of progression to severe COVID-19.</li>
            <li>Important drug-drug interactions must be assessed before prescribing.</li>
        </ul>

        <h3>B. Remdesivir</h3>
        <ul>
            <li>Nucleotide analogue prodrug.</li>
            <li>Inhibits viral RNA-dependent RNA polymerase.</li>
            <li>Used in selected patients, including some high-risk outpatients and hospitalised patients depending on clinical circumstances.</li>
        </ul>

        <h3>C. Molnupiravir</h3>
        <ul>
            <li>Nucleoside analogue that introduces errors during viral RNA replication.</li>
            <li>May be considered for selected high-risk adults when preferred treatment options are unsuitable or unavailable, according to current guidelines.</li>
            <li>Has important reproductive safety restrictions and is not recommended during pregnancy.</li>
        </ul>

        <h2>10. Antiviral Treatment of Other Important Viral Infections</h2>

        <h3>A. Respiratory Syncytial Virus (RSV)</h3>
        <ul>
            <li>Management of most RSV infections is supportive.</li>
            <li>Ribavirin has been used in selected severe cases, particularly in some immunocompromised patients, but routine use is limited.</li>
            <li>Preventive monoclonal antibodies, such as nirsevimab, are used for eligible infants according to local recommendations.</li>
        </ul>

        <h3>B. Rabies</h3>
        <ul>
            <li>There is no reliably effective established antiviral treatment for symptomatic rabies.</li>
            <li>Prevention through prompt wound washing, rabies vaccination and rabies immunoglobulin when indicated is essential.</li>
            <li>Post-exposure prophylaxis should begin promptly after a potentially infectious exposure.</li>
        </ul>

        <h3>C. Cytomegalovirus</h3>
        <ul>
            <li>Ganciclovir and valganciclovir are important treatments for selected CMV infections.</li>
            <li>Foscarnet and cidofovir may be considered for selected resistant infections under specialist supervision.</li>
        </ul>

        <h3>D. Ebola Virus Disease</h3>
        <ul>
            <li>Supportive care, including fluid and electrolyte management, is essential.</li>
            <li>Inmazeb and Ebanga are monoclonal antibody treatments for eligible patients with Zaire ebolavirus disease.</li>
            <li>These treatments are not established treatments for all Ebola virus species.</li>
        </ul>

        <h2>11. Interferons as Antiviral Agents</h2>
        <p>Interferons are signalling proteins produced by host cells in response to viral infection. They help establish an antiviral state in neighbouring cells and activate immune responses.</p>

        <h3>Types</h3>
        <ul>
            <li><strong>Type I:</strong> Interferon alfa and interferon beta.</li>
            <li><strong>Type II:</strong> Interferon gamma.</li>
            <li><strong>Type III:</strong> Interferon lambda.</li>
        </ul>

        <h3>Antiviral Actions</h3>
        <ul>
            <li>Induce antiviral proteins that interfere with viral replication.</li>
            <li>Enhance natural killer cell activity.</li>
            <li>Increase expression of major histocompatibility complex molecules.</li>
            <li>Help coordinate innate and adaptive immune responses.</li>
        </ul>
        <p>Pegylated interferon alfa has been used in selected chronic viral hepatitis treatment settings, although direct-acting antivirals and newer therapies have replaced it in many circumstances.</p>

        <h2>12. Antiviral Drug Resistance</h2>
        <p>Antiviral resistance occurs when genetic changes in a virus reduce its susceptibility to a particular antiviral medicine.</p>

        <h3>Mechanisms of Resistance</h3>
        <ul>
            <li>Mutations in viral enzymes targeted by antiviral drugs.</li>
            <li>Changes in viral drug-binding sites.</li>
            <li>Alterations in viral activation pathways, such as loss or modification of viral thymidine kinase.</li>
            <li>Selection of resistant viral variants during incomplete viral suppression.</li>
        </ul>

        <h3>Examples</h3>
        <ul>
            <li>HIV mutations may cause resistance to reverse transcriptase, protease or integrase inhibitors.</li>
            <li>HSV may develop acyclovir resistance through changes in thymidine kinase or viral DNA polymerase.</li>
            <li>Influenza viruses may develop resistance to neuraminidase inhibitors.</li>
            <li>HCV resistance-associated substitutions may affect response to some direct-acting antivirals.</li>
        </ul>

        <h3>Prevention of Resistance</h3>
        <ul>
            <li>Correct drug selection and dosing.</li>
            <li>Good patient adherence.</li>
            <li>Appropriate combination therapy where indicated.</li>
            <li>Resistance testing in selected cases.</li>
            <li>Monitoring of treatment response.</li>
        </ul>

        <h2>13. Important Adverse Effects of Antiviral Drugs</h2>
        <table>
            <tr><th>Drug</th><th>Important adverse effect</th></tr>
            <tr><td>Acyclovir</td><td>Kidney toxicity, particularly with intravenous administration and inadequate hydration</td></tr>
            <tr><td>Ganciclovir</td><td>Bone marrow suppression</td></tr>
            <tr><td>Foscarnet</td><td>Kidney toxicity and electrolyte abnormalities</td></tr>
            <tr><td>Oseltamivir</td><td>Nausea and vomiting</td></tr>
            <tr><td>Zanamivir</td><td>Bronchospasm</td></tr>
            <tr><td>Tenofovir disoproxil fumarate</td><td>Potential renal and bone toxicity</td></tr>
            <tr><td>Efavirenz</td><td>Central nervous system and neuropsychiatric effects</td></tr>
            <tr><td>Ritonavir</td><td>Numerous drug-drug interactions</td></tr>
            <tr><td>Interferon alfa</td><td>Flu-like symptoms and possible bone marrow suppression</td></tr>
        </table>
        <p>Adverse effects depend on the drug, dose, duration of treatment and patient characteristics. Renal and hepatic function, pregnancy status and potential drug interactions should be considered when prescribing.</p>

        <h2>14. Antiviral Drugs Compared with Antibacterial Drugs</h2>
        <table>
            <tr><th>Feature</th><th>Antiviral drugs</th><th>Antibacterial drugs</th></tr>
            <tr><td>Target</td><td>Viral replication processes</td><td>Bacterial structures and metabolic pathways</td></tr>
            <tr><td>Selective toxicity</td><td>Often more difficult because viruses use host cell machinery</td><td>Often easier because bacteria have structures absent in human cells</td></tr>
            <tr><td>Specificity</td><td>Frequently virus-specific</td><td>May cover several bacterial species</td></tr>
            <tr><td>Examples</td><td>Acyclovir, oseltamivir, tenofovir</td><td>Penicillin, doxycycline, ceftriaxone</td></tr>
            <tr><td>Resistance</td><td>Can develop through viral mutations</td><td>Can develop through bacterial genetic changes</td></tr>
        </table>

        <h2>15. Important Examination Points</h2>
        <ul>
            <li>Acyclovir inhibits viral DNA polymerase and is activated initially by viral thymidine kinase.</li>
            <li>Ganciclovir is important in the treatment of CMV infection.</li>
            <li>Oseltamivir inhibits influenza neuraminidase.</li>
            <li>Baloxavir inhibits influenza cap-dependent endonuclease.</li>
            <li>Tenofovir inhibits reverse transcriptase and HBV polymerase.</li>
            <li>Dolutegravir inhibits HIV integrase.</li>
            <li>Darunavir inhibits HIV protease.</li>
            <li>Maraviroc blocks the CCR5 co-receptor.</li>
            <li>Sofosbuvir inhibits HCV NS5B RNA polymerase.</li>
            <li>Velpatasvir inhibits HCV NS5A.</li>
            <li>Nirmatrelvir inhibits the SARS-CoV-2 main protease.</li>
            <li>Remdesivir inhibits viral RNA-dependent RNA polymerase.</li>
            <li>Antiviral resistance can develop through mutations in viral target proteins.</li>
            <li>Combination ART is essential in standard HIV treatment.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Antiviral Drugs and Treatment of Viral Infections</h2>

        <h3>1. Definition</h3>
        <p>Antiviral drugs inhibit viral replication or interfere with specific viral processes to prevent or treat viral infections.</p>

        <h3>2. Major Antiviral Drugs and Their Uses</h3>
        <ul>
            <li><strong>Acyclovir:</strong> HSV and VZV.</li>
            <li><strong>Valacyclovir:</strong> HSV and VZV.</li>
            <li><strong>Ganciclovir:</strong> CMV.</li>
            <li><strong>Foscarnet:</strong> Selected resistant HSV and CMV infections.</li>
            <li><strong>Oseltamivir:</strong> Influenza A and B.</li>
            <li><strong>Zanamivir:</strong> Influenza A and B.</li>
            <li><strong>Baloxavir:</strong> Influenza A and B.</li>
            <li><strong>Tenofovir:</strong> HIV and HBV.</li>
            <li><strong>Dolutegravir:</strong> HIV integrase inhibitor.</li>
            <li><strong>Darunavir:</strong> HIV protease inhibitor.</li>
            <li><strong>Sofosbuvir:</strong> HCV NS5B polymerase inhibitor.</li>
            <li><strong>Nirmatrelvir:</strong> SARS-CoV-2 main protease inhibitor.</li>
            <li><strong>Remdesivir:</strong> Viral RNA polymerase inhibitor.</li>
        </ul>

        <h3>3. Mechanisms of Action</h3>
        <ul>
            <li>Acyclovir — inhibits viral DNA polymerase.</li>
            <li>Oseltamivir — inhibits neuraminidase.</li>
            <li>Baloxavir — inhibits cap-dependent endonuclease.</li>
            <li>Tenofovir — inhibits reverse transcriptase and HBV polymerase.</li>
            <li>Dolutegravir — inhibits integrase.</li>
            <li>Darunavir — inhibits protease.</li>
            <li>Maraviroc — blocks CCR5-mediated entry.</li>
            <li>Sofosbuvir — inhibits HCV NS5B polymerase.</li>
            <li>Nirmatrelvir — inhibits SARS-CoV-2 main protease.</li>
            <li>Remdesivir — inhibits RNA-dependent RNA polymerase.</li>
        </ul>

        <h3>4. HIV Antiretroviral Drug Classes</h3>
        <ul>
            <li>NRTIs — tenofovir, lamivudine, emtricitabine.</li>
            <li>NNRTIs — efavirenz, nevirapine, rilpivirine.</li>
            <li>INSTIs — dolutegravir, bictegravir, raltegravir.</li>
            <li>Protease inhibitors — darunavir, atazanavir.</li>
            <li>Entry inhibitors — maraviroc, enfuvirtide, fostemsavir.</li>
        </ul>

        <h3>5. Hepatitis Treatment</h3>
        <ul>
            <li><strong>HBV:</strong> Tenofovir, entecavir and selected use of pegylated interferon alfa.</li>
            <li><strong>HCV:</strong> Direct-acting antivirals, including sofosbuvir, velpatasvir and glecaprevir.</li>
            <li>HCV treatment can achieve sustained virological response and cure most appropriately treated patients.</li>
        </ul>

        <h3>6. Important Adverse Effects</h3>
        <ul>
            <li>Acyclovir — kidney toxicity.</li>
            <li>Ganciclovir — bone marrow suppression.</li>
            <li>Foscarnet — kidney toxicity and electrolyte disturbances.</li>
            <li>Zanamivir — bronchospasm.</li>
            <li>Tenofovir disoproxil fumarate — potential renal and bone toxicity.</li>
            <li>Ritonavir — drug interactions.</li>
        </ul>

        <h3>7. Antiviral Resistance</h3>
        <ul>
            <li>Caused by mutations in viral genes.</li>
            <li>May alter drug-binding sites or viral enzyme activity.</li>
            <li>Can be reduced through adherence and appropriate combination therapy.</li>
            <li>Resistance testing may be required in selected infections.</li>
        </ul>

        <h3>8. Examination Pearls</h3>
        <ul>
            <li>Acyclovir — viral thymidine kinase activation.</li>
            <li>Ganciclovir — CMV treatment.</li>
            <li>Oseltamivir — neuraminidase inhibitor.</li>
            <li>Dolutegravir — integrase inhibitor.</li>
            <li>Darunavir — protease inhibitor.</li>
            <li>Maraviroc — CCR5 antagonist.</li>
            <li>Sofosbuvir — HCV NS5B inhibitor.</li>
            <li>Nirmatrelvir — SARS-CoV-2 main protease inhibitor.</li>
            <li>Remdesivir — RNA-dependent RNA polymerase inhibitor.</li>
            <li>Combination ART — standard approach to HIV treatment.</li>
        </ul>
    `
},

{
    id: "viral-vaccines-immunoprophylaxis",
    title: "48. Viral Vaccines and Immunoprophylaxis",

    detail: `
        <h2>1. Introduction</h2>
        <p>Vaccination is one of the most effective methods of preventing viral infections and reducing their complications. Vaccines stimulate the immune system to recognise viral antigens and develop protective immunity without causing the disease they are designed to prevent.</p>
        <p>Immunoprophylaxis refers to the prevention of infectious diseases through the use of vaccines or administration of ready-made antibodies.</p>

        <h2>2. Types of Immunity</h2>

        <h3>A. Active Immunity</h3>
        <p>Active immunity develops when an individual's immune system produces its own immune response following exposure to an antigen.</p>
        <ul>
            <li>May develop after natural infection.</li>
            <li>Can be induced through vaccination.</li>
            <li>Involves antibody production and cellular immune responses.</li>
            <li>Produces immunological memory.</li>
        </ul>

        <h3>B. Passive Immunity</h3>
        <p>Passive immunity occurs when ready-made antibodies are transferred to an individual.</p>
        <ul>
            <li>Provides immediate protection.</li>
            <li>Protection is usually temporary.</li>
            <li>Does not normally produce long-lasting immunological memory.</li>
            <li>Examples include maternal antibodies and administered immunoglobulins.</li>
        </ul>

        <h2>3. Types of Viral Vaccines</h2>

        <h3>A. Live Attenuated Vaccines</h3>
        <p>These vaccines contain living viruses that have been weakened so that they normally do not cause disease in healthy individuals.</p>
        <p><strong>Characteristics:</strong></p>
        <ul>
            <li>Replicate to a limited extent in the vaccinated person.</li>
            <li>Produce strong humoral and cellular immune responses.</li>
            <li>Often provide long-lasting immunity.</li>
            <li>May require fewer doses than some other vaccine types.</li>
            <li>Generally contraindicated during pregnancy and in certain severely immunocompromised individuals.</li>
        </ul>
        <p><strong>Examples:</strong></p>
        <ul>
            <li>Measles, mumps and rubella (MMR) vaccine.</li>
            <li>Oral polio vaccine (OPV).</li>
            <li>Varicella vaccine.</li>
            <li>Yellow fever vaccine.</li>
            <li>Rotavirus vaccines.</li>
            <li>Live attenuated influenza vaccine.</li>
        </ul>

        <h3>B. Inactivated (Killed) Vaccines</h3>
        <p>These vaccines contain viruses that have been rendered non-infectious through chemical or physical methods.</p>
        <p><strong>Characteristics:</strong></p>
        <ul>
            <li>Cannot replicate in the body.</li>
            <li>Cannot cause infection through replication of the vaccine virus.</li>
            <li>Usually produce strong antibody responses.</li>
            <li>May require multiple doses and booster vaccinations.</li>
            <li>Can generally be used in immunocompromised individuals, although immune responses may be reduced.</li>
        </ul>
        <p><strong>Examples:</strong></p>
        <ul>
            <li>Inactivated polio vaccine (IPV).</li>
            <li>Inactivated hepatitis A vaccine.</li>
            <li>Rabies vaccine.</li>
            <li>Some influenza vaccines.</li>
            <li>Some inactivated COVID-19 vaccines.</li>
        </ul>

        <h3>C. Subunit and Recombinant Vaccines</h3>
        <p>These vaccines contain selected viral antigens rather than the complete virus. The antigens may be produced using recombinant DNA technology.</p>
        <p><strong>Characteristics:</strong></p>
        <ul>
            <li>Contain specific viral proteins or antigenic components.</li>
            <li>Cannot cause infection through replication of the virus.</li>
            <li>May require adjuvants and booster doses.</li>
        </ul>
        <p><strong>Examples:</strong></p>
        <ul>
            <li>Hepatitis B vaccine, which contains recombinant hepatitis B surface antigen (HBsAg).</li>
            <li>Recombinant HPV vaccines containing virus-like particles (VLPs).</li>
        </ul>

        <h3>D. Virus-Like Particle (VLP) Vaccines</h3>
        <p>Virus-like particles resemble the external structure of viruses but lack the viral genetic material required for replication.</p>
        <ul>
            <li>Can stimulate strong antibody responses.</li>
            <li>Cannot replicate because they do not contain the viral genome.</li>
            <li>Used in HPV vaccines and hepatitis B vaccines.</li>
        </ul>

        <h3>E. Viral Vector Vaccines</h3>
        <p>These vaccines use a modified virus as a carrier to deliver genetic instructions for producing an antigen from the target virus.</p>
        <p><strong>Characteristics:</strong></p>
        <ul>
            <li>Deliver genetic material encoding a viral antigen.</li>
            <li>Stimulate antibody and cellular immune responses.</li>
            <li>May use replicating or non-replicating vectors.</li>
        </ul>
        <p><strong>Examples:</strong></p>
        <ul>
            <li>Some adenovirus-vectored COVID-19 vaccines.</li>
            <li>Ervebo, a recombinant vesicular stomatitis virus-vectored vaccine against Zaire ebolavirus.</li>
        </ul>

        <h3>F. Nucleic Acid Vaccines</h3>

        <p><strong>1. mRNA vaccines</strong></p>
        <ul>
            <li>Contain messenger RNA encoding a viral antigen.</li>
            <li>Host cells temporarily produce the antigen.</li>
            <li>The immune system recognises the antigen and develops an immune response.</li>
            <li>Examples include several COVID-19 vaccines.</li>
        </ul>

        <p><strong>2. DNA vaccines</strong></p>
        <ul>
            <li>Contain DNA encoding a viral antigen.</li>
            <li>Host cells use the genetic instructions to produce the antigen.</li>
            <li>Can stimulate both antibody and cellular immune responses.</li>
        </ul>

        <h2>4. Mechanism of Action of Vaccines</h2>
        <ol>
            <li>A vaccine introduces viral antigens or genetic instructions encoding an antigen.</li>
            <li>Antigen-presenting cells take up and process the antigen.</li>
            <li>Antigens are presented to T lymphocytes.</li>
            <li>Helper T cells stimulate B lymphocytes and support cellular immune responses.</li>
            <li>B cells differentiate into plasma cells that produce antibodies.</li>
            <li>Memory B and T cells develop and provide a faster response during future exposure.</li>
        </ol>

        <h2>5. Humoral and Cellular Immunity</h2>

        <h3>A. Humoral Immunity</h3>
        <ul>
            <li>Mediated by antibodies produced by B lymphocytes.</li>
            <li>Antibodies can neutralise viruses and prevent attachment to host cells.</li>
            <li>Can promote opsonisation and other immune mechanisms.</li>
        </ul>

        <h3>B. Cell-Mediated Immunity</h3>
        <ul>
            <li>Involves T lymphocytes.</li>
            <li>CD4-positive helper T cells coordinate immune responses.</li>
            <li>CD8-positive cytotoxic T cells destroy infected cells displaying viral antigens.</li>
            <li>Important in controlling viruses that replicate inside host cells.</li>
        </ul>

        <h2>6. Important Human Viral Vaccines</h2>
        <table>
            <tr><th>Viral infection</th><th>Vaccine</th><th>Type</th></tr>
            <tr><td>Poliomyelitis</td><td>OPV</td><td>Live attenuated</td></tr>
            <tr><td>Poliomyelitis</td><td>IPV</td><td>Inactivated</td></tr>
            <tr><td>Measles</td><td>Measles-containing vaccine</td><td>Live attenuated</td></tr>
            <tr><td>Mumps</td><td>MMR</td><td>Live attenuated</td></tr>
            <tr><td>Rubella</td><td>MMR</td><td>Live attenuated</td></tr>
            <tr><td>Hepatitis B</td><td>HBV vaccine</td><td>Recombinant subunit</td></tr>
            <tr><td>Hepatitis A</td><td>Hepatitis A vaccine</td><td>Usually inactivated</td></tr>
            <tr><td>Human papillomavirus</td><td>HPV vaccine</td><td>VLP-based recombinant</td></tr>
            <tr><td>Rabies</td><td>Rabies vaccine</td><td>Inactivated</td></tr>
            <tr><td>Varicella</td><td>Varicella vaccine</td><td>Live attenuated</td></tr>
            <tr><td>Yellow fever</td><td>Yellow fever vaccine</td><td>Live attenuated</td></tr>
            <tr><td>Rotavirus</td><td>Rotavirus vaccine</td><td>Live attenuated</td></tr>
            <tr><td>COVID-19</td><td>Several vaccine platforms</td><td>mRNA, viral vector, protein subunit and inactivated</td></tr>
            <tr><td>Ebola</td><td>Ervebo</td><td>Recombinant viral vector</td></tr>
        </table>

        <h2>7. Passive Immunoprophylaxis</h2>
        <p>Passive immunoprophylaxis involves administration of antibodies to provide immediate but temporary protection against infection or severe disease.</p>

        <h3>A. Normal Human Immunoglobulin</h3>
        <ul>
            <li>Contains pooled antibodies from human donors.</li>
            <li>Provides temporary protection against selected infections in specific clinical circumstances.</li>
        </ul>

        <h3>B. Specific Immunoglobulins</h3>
        <ul>
            <li><strong>Hepatitis B immunoglobulin (HBIG):</strong> Used for selected hepatitis B exposures and newborns of mothers with hepatitis B infection, alongside appropriate vaccination.</li>
            <li><strong>Rabies immunoglobulin (RIG):</strong> Provides immediate passive antibodies following qualifying rabies exposures.</li>
            <li><strong>Varicella-zoster immunoglobulin (VZIG):</strong> Used for selected high-risk individuals following exposure to varicella.</li>
            <li><strong>Tetanus immunoglobulin:</strong> Used in selected tetanus-prone wound situations; it is not a viral immunoglobulin.</li>
        </ul>

        <h3>C. Monoclonal Antibodies</h3>
        <p>Monoclonal antibodies are laboratory-produced antibodies that recognise specific antigens or viral proteins.</p>
        <ul>
            <li>Nirsevimab provides passive protection against RSV lower respiratory tract disease in eligible infants.</li>
            <li>Palivizumab has been used for RSV prophylaxis in selected high-risk infants.</li>
            <li>Some monoclonal antibodies have been developed for prevention or treatment of selected viral infections.</li>
        </ul>

        <h2>8. Post-Exposure Prophylaxis (PEP)</h2>
        <p>Post-exposure prophylaxis refers to interventions administered after a possible exposure to prevent infection or disease.</p>

        <h3>A. Rabies PEP</h3>
        <ul>
            <li>Immediate and thorough washing of the wound with soap and running water.</li>
            <li>Rabies vaccination according to exposure category and national guidelines.</li>
            <li>Rabies immunoglobulin for eligible severe exposures in previously unvaccinated individuals.</li>
            <li>Previously vaccinated individuals generally require a different vaccine schedule and do not receive rabies immunoglobulin.</li>
        </ul>

        <h3>B. Hepatitis B PEP</h3>
        <ul>
            <li>Depends on vaccination history and hepatitis B status of the exposed person and source.</li>
            <li>May involve hepatitis B vaccination, HBIG or both.</li>
            <li>Prompt assessment is important after occupational or other significant exposure.</li>
        </ul>

        <h3>C. HIV PEP</h3>
        <ul>
            <li>Antiretroviral medicines are used after qualifying exposure to prevent HIV infection.</li>
            <li>Should be initiated as soon as possible, ideally within 24 hours and no later than 72 hours after exposure.</li>
            <li>A standard course lasts 28 days.</li>
            <li>Clinical assessment and follow-up HIV testing are required.</li>
        </ul>

        <h2>9. Vaccination in Special Populations</h2>

        <h3>A. Pregnant Women</h3>
        <ul>
            <li>Some inactivated and non-live vaccines can be administered during pregnancy when indicated.</li>
            <li>Live attenuated vaccines such as MMR and varicella are generally contraindicated during pregnancy.</li>
            <li>Vaccination recommendations depend on the vaccine and national guidelines.</li>
        </ul>

        <h3>B. Immunocompromised Individuals</h3>
        <ul>
            <li>Live attenuated vaccines may be contraindicated in severe immunosuppression.</li>
            <li>Non-live vaccines are generally safer but may produce reduced immune responses.</li>
            <li>Vaccination timing should be planned according to the individual's immune status and treatment.</li>
        </ul>

        <h3>C. Infants and Children</h3>
        <ul>
            <li>Vaccination schedules are designed to protect children before exposure to important infections.</li>
            <li>Maternal antibodies may influence responses to certain vaccines.</li>
            <li>Routine immunisation schedules differ between countries.</li>
        </ul>

        <h2>10. Vaccine Adverse Events and Contraindications</h2>

        <h3>A. Common Adverse Events</h3>
        <ul>
            <li>Pain, redness and swelling at the injection site.</li>
            <li>Mild fever.</li>
            <li>Fatigue and headache.</li>
            <li>Transient muscle aches.</li>
        </ul>

        <h3>B. Rare Serious Adverse Events</h3>
        <ul>
            <li>Anaphylaxis.</li>
            <li>Rare vaccine-specific neurological or inflammatory complications.</li>
            <li>Very rare complications associated with particular vaccine platforms.</li>
        </ul>

        <h3>C. Contraindications and Precautions</h3>
        <ul>
            <li>A severe allergic reaction to a previous dose or a vaccine component is an important contraindication.</li>
            <li>Live vaccines are generally avoided in severe immunosuppression and pregnancy.</li>
            <li>Moderate or severe acute illness may require postponing vaccination.</li>
            <li>Specific contraindications depend on the vaccine product and applicable guidelines.</li>
        </ul>

        <h2>11. Vaccine Cold Chain</h2>
        <p>The cold chain is the system used to maintain vaccines at recommended temperatures from manufacture to administration.</p>
        <ul>
            <li>Protects vaccine potency.</li>
            <li>Requires appropriate storage, transportation and temperature monitoring.</li>
            <li>Most routine vaccines are stored at 2°C to 8°C, although some products have different storage requirements.</li>
            <li>Freezing can damage certain vaccines, especially some aluminium-adjuvanted vaccines.</li>
            <li>Heat exposure can reduce vaccine effectiveness.</li>
        </ul>

        <h2>12. Herd Immunity</h2>
        <p>Herd immunity occurs when a sufficiently large proportion of a population becomes immune, reducing the spread of an infectious agent and indirectly protecting susceptible individuals.</p>
        <ul>
            <li>Can develop through vaccination or natural infection.</li>
            <li>Vaccination is the safer way to build population immunity.</li>
            <li>The level of immunity required depends on the transmissibility of the pathogen and vaccine effectiveness.</li>
            <li>Herd immunity is difficult to achieve for some infections because of waning immunity, viral variation or incomplete vaccine protection against transmission.</li>
        </ul>

        <h2>13. Vaccine Effectiveness and Efficacy</h2>
        <ul>
            <li><strong>Vaccine efficacy:</strong> Measures how well a vaccine prevents an outcome under controlled clinical trial conditions.</li>
            <li><strong>Vaccine effectiveness:</strong> Measures how well a vaccine performs under real-world conditions.</li>
            <li>Effectiveness may be influenced by age, immune status, circulating viral variants, vaccine storage and time since vaccination.</li>
            <li>Vaccines may prevent severe disease more effectively than they prevent all infections.</li>
        </ul>

        <h2>14. Importance of Viral Vaccination in Public Health</h2>
        <ul>
            <li>Reduces illness, complications and deaths.</li>
            <li>Prevents outbreaks and epidemics.</li>
            <li>Can eliminate or eradicate selected viral diseases through sustained vaccination and surveillance.</li>
            <li>Reduces healthcare costs and economic losses.</li>
            <li>Protects vulnerable individuals through population-level immunity.</li>
        </ul>

        <h2>15. Important Examination Points</h2>
        <ul>
            <li>Live attenuated vaccines contain weakened viruses capable of limited replication.</li>
            <li>Inactivated vaccines contain viruses that cannot replicate.</li>
            <li>HBV vaccine is a recombinant subunit vaccine containing HBsAg.</li>
            <li>HPV vaccines use virus-like particles.</li>
            <li>OPV is live attenuated, while IPV is inactivated.</li>
            <li>MMR is a live attenuated vaccine.</li>
            <li>Rabies vaccine is inactivated.</li>
            <li>Passive immunity provides immediate but temporary protection.</li>
            <li>Maternal antibodies provide natural passive immunity.</li>
            <li>Vaccines stimulate active immunity and immunological memory.</li>
            <li>Herd immunity reduces transmission within a population.</li>
            <li>The cold chain maintains vaccine potency.</li>
            <li>Live vaccines are generally contraindicated during pregnancy and severe immunosuppression.</li>
        </ul>
    `,

    revision: `
        <h2>Quick Revision: Viral Vaccines and Immunoprophylaxis</h2>

        <h3>1. Definition</h3>
        <p>Immunoprophylaxis is the prevention of infectious diseases through vaccination or administration of ready-made antibodies.</p>

        <h3>2. Types of Immunity</h3>
        <ul>
            <li><strong>Active immunity:</strong> The body produces its own antibodies and memory cells.</li>
            <li><strong>Passive immunity:</strong> Ready-made antibodies are transferred to an individual.</li>
        </ul>

        <h3>3. Types of Viral Vaccines</h3>
        <ul>
            <li><strong>Live attenuated:</strong> MMR, OPV, varicella and yellow fever.</li>
            <li><strong>Inactivated:</strong> IPV, rabies and hepatitis A vaccines.</li>
            <li><strong>Recombinant subunit:</strong> Hepatitis B vaccine.</li>
            <li><strong>VLP-based:</strong> HPV and hepatitis B vaccines.</li>
            <li><strong>Viral vector:</strong> Ervebo and selected COVID-19 vaccines.</li>
            <li><strong>mRNA:</strong> Selected COVID-19 vaccines.</li>
            <li><strong>DNA:</strong> Genetic instructions encoding viral antigens.</li>
        </ul>

        <h3>4. Important Differences</h3>
        <table>
            <tr><th>Feature</th><th>Active immunity</th><th>Passive immunity</th></tr>
            <tr><td>Antibodies</td><td>Produced by the recipient</td><td>Received from another source</td></tr>
            <tr><td>Onset</td><td>Usually slower</td><td>Immediate</td></tr>
            <tr><td>Duration</td><td>Often long-lasting</td><td>Temporary</td></tr>
            <tr><td>Memory</td><td>Usually develops</td><td>Does not normally develop</td></tr>
            <tr><td>Example</td><td>Vaccination</td><td>Immunoglobulin administration</td></tr>
        </table>

        <h3>5. Important Viral Vaccines</h3>
        <ul>
            <li>Polio — OPV and IPV.</li>
            <li>Measles, mumps and rubella — MMR.</li>
            <li>Hepatitis B — recombinant HBsAg vaccine.</li>
            <li>HPV — virus-like particle vaccine.</li>
            <li>Rabies — inactivated vaccine.</li>
            <li>Yellow fever — live attenuated vaccine.</li>
            <li>Varicella — live attenuated vaccine.</li>
            <li>Ebola — Ervebo, a recombinant viral vector vaccine against Zaire ebolavirus.</li>
        </ul>

        <h3>6. Passive Immunoprophylaxis</h3>
        <ul>
            <li>HBIG — hepatitis B exposure prophylaxis.</li>
            <li>RIG — rabies exposure prophylaxis.</li>
            <li>VZIG — selected varicella exposures.</li>
            <li>Nirsevimab — RSV prevention in eligible infants.</li>
        </ul>

        <h3>7. Post-Exposure Prophylaxis</h3>
        <ul>
            <li><strong>Rabies:</strong> Wound washing, vaccine and immunoglobulin when indicated.</li>
            <li><strong>Hepatitis B:</strong> Vaccine and HBIG depending on exposure and vaccination status.</li>
            <li><strong>HIV:</strong> Start PEP as soon as possible and no later than 72 hours; treatment course is 28 days.</li>
        </ul>

        <h3>8. Important Vaccine Concepts</h3>
        <ul>
            <li><strong>Cold chain:</strong> Maintains vaccine potency during storage and transport.</li>
            <li><strong>Herd immunity:</strong> Population immunity reduces transmission.</li>
            <li><strong>Vaccine efficacy:</strong> Performance under clinical trial conditions.</li>
            <li><strong>Vaccine effectiveness:</strong> Performance in real-world conditions.</li>
        </ul>

        <h3>9. Examination Pearls</h3>
        <ul>
            <li>OPV — live attenuated.</li>
            <li>IPV — inactivated.</li>
            <li>MMR — live attenuated.</li>
            <li>HBV — recombinant subunit.</li>
            <li>HPV — virus-like particles.</li>
            <li>Rabies vaccine — inactivated.</li>
            <li>Passive immunity — immediate but temporary.</li>
            <li>Active immunity — immunological memory.</li>
            <li>Live vaccines — generally avoided in pregnancy and severe immunosuppression.</li>
            <li>Herd immunity — indirect population protection.</li>
        </ul>
    `
},

{
    id: "viral-diagnostics-laboratory-diagnosis",
    title: "49. Viral Diagnostics and Laboratory Diagnosis of Viral Infections",

    detail: `
        <h3>1. Introduction</h3>
        <p>Viral diagnosis is the process of identifying a viral infection using clinical information and appropriate laboratory investigations. Laboratory diagnosis helps confirm infection, guide treatment, monitor disease progression, identify outbreaks and support infection prevention and control.</p>

        <p>The choice of diagnostic method depends on the suspected virus, stage of infection, specimen type, clinical presentation and availability of laboratory facilities.</p>

        <h3>2. Objectives of Viral Laboratory Diagnosis</h3>
        <ul>
            <li>Confirm the presence of a viral infection.</li>
            <li>Identify the causative virus or viral type.</li>
            <li>Distinguish current infection from previous exposure where possible.</li>
            <li>Determine viral load and monitor response to treatment.</li>
            <li>Identify antiviral resistance or clinically important viral variants when indicated.</li>
            <li>Support surveillance, outbreak investigation and public health interventions.</li>
        </ul>

        <h3>3. Specimen Collection and Transport</h3>
        <p>Correct specimen collection and handling are essential for reliable viral diagnosis. The specimen should be appropriate for the suspected infection and collected at a suitable stage of illness.</p>

        <h4>Common clinical specimens</h4>
        <ul>
            <li><strong>Respiratory infections:</strong> Nasopharyngeal or nasal swabs, throat swabs, sputum and lower respiratory tract specimens when indicated.</li>
            <li><strong>Central nervous system infections:</strong> Cerebrospinal fluid (CSF).</li>
            <li><strong>Hepatitis:</strong> Blood or serum.</li>
            <li><strong>HIV infection:</strong> Whole blood, plasma or dried blood spots, depending on the test.</li>
            <li><strong>Gastrointestinal infections:</strong> Stool specimens.</li>
            <li><strong>Skin and mucocutaneous infections:</strong> Vesicle fluid, lesion swabs or tissue samples.</li>
            <li><strong>Systemic infections:</strong> Blood, plasma or serum.</li>
        </ul>

        <h4>Important specimen-handling principles</h4>
        <ul>
            <li>Use the correct sterile collection container or appropriate swab system.</li>
            <li>Collect specimens before antiviral treatment when feasible, without delaying urgent care.</li>
            <li>Label specimens accurately and provide relevant clinical information.</li>
            <li>Use the recommended transport medium where applicable.</li>
            <li>Maintain the temperature and transport conditions specified for the test and specimen.</li>
            <li>Prevent contamination, leakage and unnecessary delays.</li>
            <li>Follow appropriate biosafety and packaging requirements.</li>
        </ul>

        <h3>4. Major Methods of Viral Diagnosis</h3>

        <h4>A. Nucleic Acid Amplification Tests (NAATs)</h4>
        <p>These tests detect viral genetic material, either DNA or RNA. They are among the most important methods for diagnosing many acute viral infections.</p>

        <p><strong>Polymerase Chain Reaction (PCR):</strong> PCR amplifies specific DNA sequences so that they can be detected even when present in small quantities.</p>

        <p><strong>Reverse Transcription PCR (RT-PCR):</strong> RNA is first converted into complementary DNA (cDNA) using reverse transcriptase. The resulting DNA is then amplified. This method is widely used for RNA viruses.</p>

        <p><strong>Real-time PCR (qPCR):</strong> Monitors amplification as it occurs and can provide quantitative estimates of viral nucleic acid in a specimen.</p>

        <p><strong>Multiplex PCR:</strong> Detects several viral targets in one test, which is useful when different viruses cause similar clinical presentations.</p>

        <p><strong>Advantages:</strong></p>
        <ul>
            <li>High analytical sensitivity and specificity when properly designed and validated.</li>
            <li>Can detect infection early, before antibodies develop.</li>
            <li>Can identify several viruses using multiplex methods.</li>
            <li>Quantitative assays can help monitor viral load.</li>
        </ul>

        <p><strong>Limitations:</strong></p>
        <ul>
            <li>Contamination may produce false-positive results.</li>
            <li>Poor sampling or low viral concentration may cause false-negative results.</li>
            <li>Detection of viral nucleic acid does not always prove that infectious virus is present.</li>
            <li>Specialized equipment, trained personnel and quality control are required.</li>
        </ul>

        <h4>B. Antigen Detection Tests</h4>
        <p>Antigen tests detect viral proteins or other viral components in clinical specimens. They are useful for rapid diagnosis of selected infections.</p>

        <p>Common methods include:</p>
        <ul>
            <li><strong>Rapid antigen tests:</strong> Often use immunochromatographic lateral-flow technology.</li>
            <li><strong>Enzyme Immunoassays (EIA/ELISA):</strong> Use antibodies to detect specific viral antigens.</li>
            <li><strong>Immunofluorescence assays:</strong> Use fluorescently labelled antibodies to detect viral antigens in cells or specimens.</li>
        </ul>

        <p><strong>Examples:</strong></p>
        <ul>
            <li>Influenza antigen detection.</li>
            <li>Respiratory Syncytial Virus (RSV) antigen detection.</li>
            <li>Hepatitis B surface antigen (HBsAg) testing.</li>
            <li>Rotavirus antigen detection in stool.</li>
        </ul>

        <p><strong>Advantages:</strong> Rapid results, relatively simple procedures and usefulness in point-of-care settings.</p>
        <p><strong>Limitations:</strong> Sensitivity varies between tests. A negative antigen result does not always exclude infection, particularly when viral antigen concentration is low.</p>

        <h4>C. Serological Tests</h4>
        <p>Serology detects antibodies produced by the host in response to viral infection or vaccination. It is particularly useful for assessing previous exposure, immune response and selected infections.</p>

        <p><strong>Immunoglobulin M (IgM):</strong> Often appears during recent infection, although its timing and persistence vary between viruses. IgM alone should not automatically be interpreted as proof of an acute infection.</p>

        <p><strong>Immunoglobulin G (IgG):</strong> Usually develops later and may persist for years or throughout life. It can indicate previous infection or vaccination.</p>

        <p><strong>Common serological methods:</strong></p>
        <ul>
            <li>Enzyme-linked immunosorbent assay (ELISA).</li>
            <li>Chemiluminescent immunoassay (CLIA).</li>
            <li>Rapid antibody tests.</li>
            <li>Neutralization tests.</li>
            <li>Western blot or immunoblot assays in selected diagnostic settings.</li>
        </ul>

        <p><strong>Paired serum samples:</strong> Comparing an acute-phase sample with a convalescent-phase sample may demonstrate seroconversion or a significant rise in antibody titre, supporting recent infection.</p>

        <p><strong>Limitations:</strong> Antibodies may take days or weeks to develop. Cross-reactivity, previous vaccination and persistent antibodies can complicate interpretation.</p>

        <h4>D. Viral Culture</h4>
        <p>Viral culture involves growing viruses in living cells under controlled laboratory conditions. Viruses cannot multiply in ordinary artificial culture media because they require living host cells.</p>

        <p><strong>Systems used for viral cultivation:</strong></p>
        <ul>
            <li><strong>Cell cultures:</strong> Primary cell cultures, diploid cell strains and continuous cell lines.</li>
            <li><strong>Embryonated eggs:</strong> Used for selected viruses, including influenza viruses in vaccine production and laboratory work.</li>
            <li><strong>Laboratory animals:</strong> Historically important and now used selectively in specialized research and investigations.</li>
        </ul>

        <p><strong>Cytopathic effects (CPE):</strong> Some viruses produce visible changes in infected cells, such as:</p>
        <ul>
            <li>Cell rounding and degeneration.</li>
            <li>Cell lysis and detachment.</li>
            <li>Syncytium formation.</li>
            <li>Inclusion body formation.</li>
        </ul>

        <p>Examples of viruses associated with characteristic cytopathic effects include herpes simplex virus, adenovirus and respiratory syncytial virus.</p>

        <p><strong>Advantages:</strong> Can demonstrate replication-competent virus and provide isolates for further characterization.</p>
        <p><strong>Limitations:</strong> Culture may be slow, technically demanding and insensitive for viruses that do not grow readily in available cell systems. It requires appropriate containment and expertise.</p>

        <h4>E. Electron Microscopy</h4>
        <p>Electron microscopy uses a beam of electrons to visualize structures much smaller than those visible with an ordinary light microscope. It can demonstrate viral particles based on their morphology.</p>

        <p><strong>Applications:</strong></p>
        <ul>
            <li>Visualization of viral morphology.</li>
            <li>Investigation of selected outbreaks or unusual specimens.</li>
            <li>Detection of certain viruses in high concentrations in clinical material.</li>
        </ul>

        <p><strong>Limitations:</strong> It requires expensive equipment, specialized expertise and often a relatively high concentration of viral particles. It is not routinely used as the primary diagnostic method for most viral infections.</p>

        <h3>5. Viral Load Testing</h3>
        <p>Viral load refers to the amount of viral genetic material in a defined volume of a clinical specimen, commonly measured using quantitative molecular methods.</p>

        <p><strong>Clinical applications include:</strong></p>
        <ul>
            <li><strong>HIV:</strong> Monitoring response to antiretroviral therapy and detecting virological failure.</li>
            <li><strong>Hepatitis B:</strong> Measuring HBV DNA to assess viral replication and guide management.</li>
            <li><strong>Hepatitis C:</strong> Detecting and quantifying HCV RNA, including assessment of treatment response.</li>
            <li><strong>Cytomegalovirus:</strong> Monitoring viral replication in selected immunocompromised patients.</li>
        </ul>

        <p>Viral load results must be interpreted using the specific assay, specimen type and clinical context. A viral load measurement does not necessarily indicate the number of infectious viral particles.</p>

        <h3>6. Genotyping and Antiviral Resistance Testing</h3>
        <p>Genotyping identifies genetic differences between viral strains or variants. Resistance testing detects mutations associated with reduced susceptibility to antiviral medicines.</p>

        <p><strong>Applications include:</strong></p>
        <ul>
            <li>HIV resistance testing to guide antiretroviral treatment.</li>
            <li>HCV genotyping in selected clinical settings.</li>
            <li>Characterization of influenza and other viruses for surveillance.</li>
            <li>Investigation of viral outbreaks and transmission patterns.</li>
        </ul>

        <p>Methods include sequencing, targeted mutation assays and other molecular techniques. The choice depends on the virus and clinical question.</p>

        <h3>7. Examples of Laboratory Diagnosis of Important Viral Infections</h3>
        <ul>
            <li><strong>HIV:</strong> Validated antigen-antibody testing algorithms are used for diagnosis. HIV RNA testing is important in selected early-infection, indeterminate or infant-diagnosis settings. Viral load is used for treatment monitoring.</li>
            <li><strong>Hepatitis B:</strong> HBsAg helps identify current infection; anti-HBc, anti-HBs and HBV DNA help clarify infection status and viral replication.</li>
            <li><strong>Hepatitis C:</strong> Anti-HCV antibody indicates exposure, while HCV RNA testing identifies current viraemia.</li>
            <li><strong>Influenza:</strong> Molecular testing is generally preferred when laboratory confirmation is required; antigen tests may provide rapid results.</li>
            <li><strong>COVID-19:</strong> SARS-CoV-2 NAATs detect viral RNA, while antigen tests detect viral proteins.</li>
            <li><strong>Herpes simplex virus:</strong> PCR or another validated NAAT on lesion material or CSF is commonly used, depending on the clinical presentation.</li>
            <li><strong>Rabies:</strong> Diagnosis may require specialized testing of appropriate specimens, including molecular and antigen-detection methods. Testing strategy depends on whether the patient is living or post-mortem.</li>
            <li><strong>Rotavirus:</strong> Stool antigen detection or molecular testing can support diagnosis.</li>
            <li><strong>Dengue:</strong> NS1 antigen or molecular testing is useful early in illness; IgM serology becomes more useful later. Interpretation depends on illness timing and possible flavivirus cross-reactivity.</li>
        </ul>

        <h3>8. Interpretation of Viral Test Results</h3>
        <p>Laboratory results should be interpreted together with symptoms, exposure history, specimen quality and the timing of collection.</p>

        <ul>
            <li><strong>Positive molecular test:</strong> Indicates that the targeted viral nucleic acid was detected. It does not always establish the presence of infectious virus.</li>
            <li><strong>Negative molecular test:</strong> Does not completely exclude infection if the specimen was collected too early or late, was inadequate, or the viral concentration was below the assay detection limit.</li>
            <li><strong>Positive IgM:</strong> May support recent infection, but false-positive reactions and persistent IgM can occur.</li>
            <li><strong>Positive IgG:</strong> May indicate previous infection or vaccination; interpretation depends on the virus and clinical context.</li>
            <li><strong>Positive antigen test:</strong> Supports the presence of the targeted viral antigen, with interpretation depending on test performance and clinical context.</li>
        </ul>

        <h3>9. Quality Assurance and Biosafety</h3>
        <p>Reliable viral diagnosis requires strict laboratory quality management and appropriate biosafety procedures.</p>

        <ul>
            <li>Use validated diagnostic assays and follow manufacturer instructions.</li>
            <li>Include appropriate positive and negative controls.</li>
            <li>Monitor equipment performance and reagent quality.</li>
            <li>Use trained personnel and documented standard operating procedures.</li>
            <li>Prevent contamination, especially during molecular testing.</li>
            <li>Apply risk-based biosafety measures and appropriate personal protective equipment.</li>
            <li>Follow national and institutional requirements for handling, packaging and transporting infectious specimens.</li>
            <li>Participate in external quality assessment where available.</li>
        </ul>

        <h3>10. Advantages of Modern Molecular Diagnostics</h3>
        <ul>
            <li>Rapid and sensitive detection of many viral pathogens.</li>
            <li>Early diagnosis before antibody development.</li>
            <li>Simultaneous detection of multiple pathogens using multiplex assays.</li>
            <li>Quantification of viral nucleic acid in validated assays.</li>
            <li>Support for surveillance, outbreak investigations and resistance monitoring.</li>
        </ul>

        <h3>11. Limitations and Challenges of Viral Diagnosis</h3>
        <ul>
            <li>High cost of some molecular platforms.</li>
            <li>Limited access to specialized laboratories in some settings.</li>
            <li>Need for trained personnel and reliable supply chains.</li>
            <li>False-negative results due to poor specimen collection or inappropriate timing.</li>
            <li>False-positive results caused by contamination or cross-reactivity.</li>
            <li>Difficulty interpreting results when viral nucleic acid or antibodies persist after the acute illness.</li>
        </ul>

        <h3>12. Key Examination Points</h3>
        <ul>
            <li>PCR detects and amplifies specific DNA sequences.</li>
            <li>RT-PCR includes a reverse-transcription step to detect RNA targets.</li>
            <li>Antigen tests detect viral proteins.</li>
            <li>Serological tests detect host antibodies such as IgM and IgG.</li>
            <li>Viral culture requires living cells or another suitable living system.</li>
            <li>Cytopathic effects are visible changes produced in infected cells.</li>
            <li>Electron microscopy can visualize viral particles but is not a routine first-line test for most infections.</li>
            <li>Viral load testing is important in monitoring selected chronic viral infections.</li>
            <li>Specimen quality, collection timing and correct interpretation are essential for accurate diagnosis.</li>
        </ul>
    `,

    revision: `
        <h3>Quick Revision: Viral Diagnostics</h3>

        <h4>1. Main Diagnostic Methods</h4>
        <ul>
            <li><strong>NAAT/PCR:</strong> Detects viral DNA or RNA.</li>
            <li><strong>RT-PCR:</strong> Converts RNA into cDNA before amplification.</li>
            <li><strong>Antigen testing:</strong> Detects viral proteins.</li>
            <li><strong>Serology:</strong> Detects antibodies such as IgM and IgG.</li>
            <li><strong>Viral culture:</strong> Demonstrates replication-competent virus in suitable living systems.</li>
            <li><strong>Electron microscopy:</strong> Visualizes viral particles.</li>
        </ul>

        <h4>2. IgM and IgG</h4>
        <ul>
            <li><strong>IgM:</strong> Often associated with recent infection, but timing and persistence vary.</li>
            <li><strong>IgG:</strong> Often indicates previous exposure or vaccination.</li>
            <li>Paired serum samples can demonstrate seroconversion or a significant rise in antibody titre.</li>
        </ul>

        <h4>3. Important Diagnostic Examples</h4>
        <ul>
            <li><strong>HIV:</strong> Antigen-antibody algorithms; HIV RNA in selected situations; viral load for monitoring.</li>
            <li><strong>HBV:</strong> HBsAg, anti-HBc, anti-HBs and HBV DNA.</li>
            <li><strong>HCV:</strong> Anti-HCV antibody followed by HCV RNA to identify current infection.</li>
            <li><strong>Influenza:</strong> Molecular testing and antigen detection.</li>
            <li><strong>COVID-19:</strong> NAAT or antigen testing.</li>
            <li><strong>HSV:</strong> PCR/NAAT on appropriate lesion or CSF specimens.</li>
            <li><strong>Dengue:</strong> NS1 antigen or NAAT early; IgM later.</li>
            <li><strong>Rotavirus:</strong> Stool antigen test or molecular test.</li>
        </ul>

        <h4>4. Viral Load</h4>
        <p>Measures the amount of viral nucleic acid in a specimen. Used in HIV, HBV, HCV and selected CMV infections.</p>

        <h4>5. Viral Culture</h4>
        <p>Requires living cells or another suitable living system. Cytopathic effects include cell rounding, lysis, syncytium formation and inclusion bodies.</p>

        <h4>6. Important Limitations</h4>
        <ul>
            <li>A negative test does not always exclude infection.</li>
            <li>Positive PCR does not necessarily mean infectious virus is present.</li>
            <li>Antibodies may persist after infection or vaccination.</li>
            <li>Specimen collection and transport strongly affect test accuracy.</li>
        </ul>

        <h4>7. High-Yield Examination Facts</h4>
        <ul>
            <li>PCR detects viral nucleic acid.</li>
            <li>ELISA can detect viral antigens or antibodies, depending on its design.</li>
            <li>Viral culture demonstrates replication-competent virus.</li>
            <li>Electron microscopy identifies viral morphology.</li>
            <li>Genotyping and sequencing help characterize viral variants and resistance.</li>
            <li>Quality assurance and biosafety are essential in virology laboratories.</li>
        </ul>
    `
},

{
    id: "viral-epidemiology-surveillance-outbreak-investigation",
    title: "50. Viral Epidemiology, Surveillance and Outbreak Investigation",

    detail: `
        <h3>1. Introduction to Viral Epidemiology</h3>
        <p>Viral epidemiology is the study of the distribution, frequency, determinants and patterns of viral infections in human populations. It examines how viruses spread, the factors influencing transmission and the methods used to prevent and control viral diseases.</p>

        <p>It combines virology, epidemiology, public health, immunology and environmental health to understand and control viral infections.</p>

        <h3>2. Objectives of Viral Epidemiology</h3>
        <ul>
            <li>Determine the distribution of viral infections in populations.</li>
            <li>Identify sources and routes of viral transmission.</li>
            <li>Identify populations at increased risk of infection.</li>
            <li>Detect outbreaks and monitor emerging viral diseases.</li>
            <li>Evaluate vaccination programmes and other preventive interventions.</li>
            <li>Guide public health policies and disease-control strategies.</li>
            <li>Monitor changes in viral strains and transmission patterns.</li>
        </ul>

        <h3>3. Important Epidemiological Terms</h3>

        <h4>A. Incidence</h4>
        <p>Incidence refers to the occurrence of new cases of a disease in a population over a specified period.</p>

        <h4>B. Prevalence</h4>
        <p>Prevalence refers to the proportion of a population that has a disease at a particular time or during a specified period.</p>

        <h4>C. Endemic Disease</h4>
        <p>An endemic disease is consistently present within a particular geographical area or population at an expected level.</p>
        <p><strong>Example:</strong> Some viral infections, such as yellow fever, occur endemically in parts of Africa and South America.</p>

        <h4>D. Epidemic</h4>
        <p>An epidemic occurs when the number of disease cases in a population or geographical area exceeds what is normally expected during a particular period.</p>

        <h4>E. Pandemic</h4>
        <p>A pandemic is an epidemic that spreads across multiple countries or continents and affects large populations.</p>
        <p><strong>Example:</strong> The COVID-19 pandemic.</p>

        <h4>F. Sporadic Disease</h4>
        <p>A sporadic disease occurs infrequently and irregularly, with cases appearing occasionally rather than continuously.</p>

        <h4>G. Case Fatality Ratio (CFR)</h4>
        <p>The case fatality ratio measures the proportion of identified cases of a disease that result in death within a defined period.</p>
        <p><strong>Formula:</strong></p>
        <p>CFR = (Deaths among cases / Total identified cases) × 100</p>
        <p>Interpretation depends on accurate case identification, follow-up and reporting.</p>

        <h3>4. Factors Influencing the Spread of Viral Infections</h3>
        <p>Several factors determine whether a virus can spread successfully within a population.</p>

        <h4>A. Agent Factors</h4>
        <ul>
            <li>Infectivity: Ability of a virus to establish infection.</li>
            <li>Pathogenicity: Ability to cause clinical disease.</li>
            <li>Virulence: Degree of severity of disease caused.</li>
            <li>Infectious dose: Amount of virus required to establish infection under particular conditions.</li>
            <li>Environmental stability: Ability of the virus to remain infectious outside the host.</li>
            <li>Genetic variation: Mutations and genetic reassortment may alter viral characteristics.</li>
        </ul>

        <h4>B. Host Factors</h4>
        <ul>
            <li>Age and immune system development.</li>
            <li>Vaccination and previous exposure.</li>
            <li>Pregnancy and underlying medical conditions.</li>
            <li>Nutritional status.</li>
            <li>Genetic susceptibility.</li>
            <li>Behaviour and occupational exposure.</li>
        </ul>

        <h4>C. Environmental Factors</h4>
        <ul>
            <li>Climate and seasonal changes.</li>
            <li>Population density and overcrowding.</li>
            <li>Sanitation and access to clean water.</li>
            <li>Housing and ventilation.</li>
            <li>Vector abundance and distribution.</li>
            <li>International travel and population movement.</li>
        </ul>

        <h3>5. Routes of Transmission of Viral Infections</h3>

        <h4>A. Respiratory Transmission</h4>
        <p>Respiratory viruses spread through infectious respiratory particles released during breathing, speaking, coughing and sneezing.</p>
        <p><strong>Examples:</strong> Influenza virus, SARS-CoV-2, measles virus and respiratory syncytial virus.</p>

        <h4>B. Faecal-Oral Transmission</h4>
        <p>Transmission occurs when infectious material from faeces contaminates food, water, hands or surfaces and is subsequently ingested.</p>
        <p><strong>Examples:</strong> Poliovirus, hepatitis A virus, hepatitis E virus and rotavirus.</p>

        <h4>C. Blood-Borne Transmission</h4>
        <p>Occurs through exposure to infected blood or contaminated blood products and equipment.</p>
        <p><strong>Examples:</strong> HIV, hepatitis B virus and hepatitis C virus.</p>

        <h4>D. Sexual Transmission</h4>
        <p>Some viruses spread through sexual contact involving infected genital secretions, mucosal surfaces or skin lesions.</p>
        <p><strong>Examples:</strong> HIV, herpes simplex virus, human papillomavirus and hepatitis B virus.</p>

        <h4>E. Vertical Transmission</h4>
        <p>Vertical transmission refers to transmission from an infected mother to her child during pregnancy, childbirth or breastfeeding.</p>
        <p><strong>Examples:</strong> HIV, hepatitis B virus, cytomegalovirus, rubella virus and Zika virus.</p>

        <h4>F. Vector-Borne Transmission</h4>
        <p>Occurs when infected arthropods transmit viruses between hosts.</p>
        <p><strong>Examples:</strong> Dengue virus, yellow fever virus, Zika virus and chikungunya virus.</p>

        <h4>G. Zoonotic Transmission</h4>
        <p>Zoonotic viral infections are transmitted from animals to humans through direct contact, animal secretions, bites, contaminated environments or vectors.</p>
        <p><strong>Examples:</strong> Rabies virus, Ebola virus, certain influenza A viruses and some hantaviruses.</p>

        <h3>6. The Chain of Infection</h3>
        <p>The chain of infection describes the links required for an infectious agent to spread from one host to another.</p>

        <ol>
            <li><strong>Infectious agent:</strong> The virus responsible for infection.</li>
            <li><strong>Reservoir:</strong> The natural environment or host in which the virus normally exists.</li>
            <li><strong>Portal of exit:</strong> The route through which the virus leaves the infected host.</li>
            <li><strong>Mode of transmission:</strong> The mechanism through which the virus spreads.</li>
            <li><strong>Portal of entry:</strong> The route through which the virus enters a new host.</li>
            <li><strong>Susceptible host:</strong> An individual who can become infected.</li>
        </ol>

        <p>Breaking any link in this chain can help prevent transmission.</p>

        <h3>7. Basic Reproduction Number (R0)</h3>
        <p>The basic reproduction number, R0, is the average number of secondary infections caused by one infected person in a completely susceptible population under specified conditions.</p>

        <ul>
            <li><strong>R0 greater than 1:</strong> Transmission can increase in the population.</li>
            <li><strong>R0 equal to 1:</strong> Transmission may remain approximately stable.</li>
            <li><strong>R0 less than 1:</strong> Transmission tends to decline.</li>
        </ul>

        <p><strong>Important:</strong> R0 is not a fixed property of a virus alone. It depends on biological, behavioural and environmental conditions.</p>

        <h4>Effective Reproduction Number (Rt)</h4>
        <p>Rt represents the average number of secondary infections caused by an infected individual at a particular time, taking into account existing immunity and current conditions.</p>

        <h3>8. Viral Reservoirs and Zoonotic Infections</h3>
        <p>A reservoir is a host or environment in which an infectious agent normally lives and multiplies or persists.</p>

        <h4>Types of reservoirs</h4>
        <ul>
            <li><strong>Human reservoirs:</strong> Infected individuals who maintain transmission within human populations.</li>
            <li><strong>Animal reservoirs:</strong> Animal populations that maintain viruses capable of infecting humans.</li>
            <li><strong>Environmental reservoirs:</strong> Environmental sources that can maintain certain infectious agents.</li>
        </ul>

        <h4>Examples of zoonotic viruses</h4>
        <ul>
            <li>Rabies virus – maintained in various mammalian hosts.</li>
            <li>Ebola virus – associated with wildlife transmission and subsequent human-to-human spread.</li>
            <li>Avian influenza viruses – associated with infected birds and other susceptible animals.</li>
            <li>Hantaviruses – associated with infected rodents.</li>
            <li>Mpox virus – associated with animal reservoirs and human-to-human transmission.</li>
        </ul>

        <h3>9. Viral Surveillance</h3>
        <p>Viral surveillance is the continuous and systematic collection, analysis, interpretation and dissemination of information about viral infections.</p>

        <h4>Objectives of surveillance</h4>
        <ul>
            <li>Detect unusual increases in viral infections.</li>
            <li>Identify new and emerging viral pathogens.</li>
            <li>Monitor disease trends and geographical distribution.</li>
            <li>Detect changes in circulating viral strains.</li>
            <li>Monitor vaccine effectiveness and disease burden.</li>
            <li>Guide public health responses.</li>
        </ul>

        <h4>Types of surveillance</h4>

        <p><strong>1. Passive surveillance</strong></p>
        <p>Healthcare facilities and laboratories routinely report cases to public health authorities.</p>
        <p>It is relatively inexpensive but may miss cases because reporting depends on routine healthcare systems.</p>

        <p><strong>2. Active surveillance</strong></p>
        <p>Public health authorities actively search for cases through healthcare facilities, laboratories and community investigations.</p>
        <p>It may identify more cases but requires greater resources.</p>

        <p><strong>3. Sentinel surveillance</strong></p>
        <p>Selected healthcare facilities or laboratories monitor specific diseases to identify trends in a defined population.</p>

        <p><strong>4. Syndromic surveillance</strong></p>
        <p>Uses clinical symptoms and syndromes, such as acute respiratory illness or acute watery diarrhoea, to identify possible outbreaks before laboratory confirmation is available.</p>

        <p><strong>5. Laboratory-based surveillance</strong></p>
        <p>Uses laboratory-confirmed results to monitor circulating viral pathogens and their characteristics.</p>

        <p><strong>6. Genomic surveillance</strong></p>
        <p>Uses viral genome sequencing and analysis to identify variants, monitor genetic changes and support investigation of transmission patterns.</p>

        <h3>10. Outbreak Investigation</h3>
        <p>An outbreak investigation is a systematic process used to determine the existence, cause, extent and transmission pattern of an unusual increase in disease cases.</p>

        <h4>Steps in outbreak investigation</h4>

        <p><strong>Step 1: Prepare for field investigation</strong></p>
        <ul>
            <li>Assemble an investigation team.</li>
            <li>Arrange appropriate protective equipment and laboratory supplies.</li>
            <li>Review available information about the suspected infection.</li>
            <li>Coordinate with relevant health authorities.</li>
        </ul>

        <p><strong>Step 2: Establish whether an outbreak exists</strong></p>
        <p>Compare the observed number of cases with the expected number for that population, place and period.</p>

        <p><strong>Step 3: Verify the diagnosis</strong></p>
        <p>Review clinical findings and laboratory results to establish the suspected disease and identify the causative virus where possible.</p>

        <p><strong>Step 4: Develop a case definition</strong></p>
        <p>A case definition is a standard set of criteria used to classify individuals as suspected, probable or confirmed cases.</p>
        <p>It commonly includes:</p>
        <ul>
            <li>Clinical criteria.</li>
            <li>Person characteristics.</li>
            <li>Place of exposure or residence.</li>
            <li>Time period.</li>
            <li>Laboratory evidence where appropriate.</li>
        </ul>

        <p><strong>Step 5: Identify and count cases</strong></p>
        <p>Use interviews, healthcare records, laboratory reports and contact investigations to identify additional cases.</p>

        <p><strong>Step 6: Describe the outbreak by person, place and time</strong></p>
        <ul>
            <li><strong>Person:</strong> Age, sex, occupation and other relevant characteristics.</li>
            <li><strong>Place:</strong> Geographical distribution and locations of exposure.</li>
            <li><strong>Time:</strong> Date of symptom onset, exposure and diagnosis.</li>
        </ul>

        <p><strong>Step 7: Develop hypotheses</strong></p>
        <p>Formulate possible explanations concerning the source, transmission route and risk factors associated with the outbreak.</p>

        <p><strong>Step 8: Evaluate hypotheses</strong></p>
        <p>Use epidemiological studies, laboratory findings and environmental investigations to assess the proposed explanations.</p>

        <p><strong>Step 9: Implement control measures</strong></p>
        <p>Control measures should begin as soon as sufficient evidence is available. It is not always necessary to complete every investigation step before acting.</p>

        <p><strong>Step 10: Communicate findings</strong></p>
        <p>Prepare reports and communicate findings to healthcare workers, public health authorities, affected communities and other relevant stakeholders.</p>

        <h3>11. The Epidemic Curve</h3>
        <p>An epidemic curve is a graph showing the number of new cases according to the date or time of symptom onset.</p>

        <p>It helps investigators understand the pattern and possible source of an outbreak.</p>

        <h4>Common epidemic curve patterns</h4>

        <p><strong>A. Point-source outbreak</strong></p>
        <p>Occurs when many individuals are exposed to the same source over a relatively short period. Cases often rise rapidly and then decline.</p>

        <p><strong>B. Continuous common-source outbreak</strong></p>
        <p>Occurs when individuals are exposed to a common source over an extended period. Cases may continue to occur as long as the source remains active.</p>

        <p><strong>C. Propagated outbreak</strong></p>
        <p>Occurs when infection spreads from person to person, often producing successive waves of cases.</p>

        <h3>12. Epidemiological Study Designs</h3>

        <h4>A. Descriptive Studies</h4>
        <p>Describe disease occurrence according to person, place and time. They help generate hypotheses.</p>

        <h4>B. Cross-Sectional Studies</h4>
        <p>Measure exposure and disease status in a population at a particular time or during a defined period. They are commonly used to estimate prevalence.</p>

        <h4>C. Case-Control Studies</h4>
        <p>Compare individuals with a disease (cases) and those without it (controls) to identify previous exposures associated with infection.</p>

        <h4>D. Cohort Studies</h4>
        <p>Follow exposed and unexposed individuals over time to compare the occurrence of disease.</p>

        <h4>E. Experimental Studies</h4>
        <p>Investigators assign an intervention, such as a vaccine, to evaluate its effects under an appropriate study design.</p>

        <h3>13. Laboratory Support During Viral Outbreaks</h3>
        <p>Laboratories play an important role in confirming suspected outbreaks and monitoring the viruses responsible.</p>

        <ul>
            <li><strong>NAAT/PCR:</strong> Detects viral genetic material.</li>
            <li><strong>Antigen testing:</strong> Detects selected viral proteins.</li>
            <li><strong>Serology:</strong> Helps identify antibodies and investigate previous or recent exposure.</li>
            <li><strong>Sequencing:</strong> Identifies genetic variants and supports genomic surveillance.</li>
            <li><strong>Virus isolation:</strong> May be used in specialized laboratories for selected investigations.</li>
        </ul>

        <p>Results must be interpreted alongside clinical and epidemiological findings. Appropriate specimen handling, quality assurance and biosafety are essential.</p>

        <h3>14. Prevention and Control of Viral Outbreaks</h3>

        <h4>A. Vaccination</h4>
        <p>Vaccination reduces susceptibility to selected viral infections and can reduce severe disease and transmission.</p>
        <p><strong>Examples:</strong> Measles, polio, influenza, hepatitis B, yellow fever and COVID-19 vaccines.</p>

        <h4>B. Isolation and Infection Prevention</h4>
        <ul>
            <li>Appropriate isolation of infectious patients.</li>
            <li>Hand hygiene.</li>
            <li>Respiratory hygiene and cough etiquette.</li>
            <li>Appropriate use of personal protective equipment.</li>
            <li>Environmental cleaning and ventilation where relevant.</li>
        </ul>

        <h4>C. Contact Tracing</h4>
        <p>Identifies individuals who may have been exposed to an infected person so that they can receive appropriate information, assessment, testing, monitoring or preventive interventions.</p>

        <h4>D. Vector Control</h4>
        <p>Reduces transmission of mosquito- and tick-borne viruses through measures such as eliminating breeding sites, using insecticide-treated nets where appropriate and implementing vector-control programmes.</p>

        <h4>E. Safe Blood and Injection Practices</h4>
        <ul>
            <li>Screen donated blood according to national standards.</li>
            <li>Use sterile needles and syringes.</li>
            <li>Prevent reuse of contaminated medical equipment.</li>
            <li>Apply standard precautions in healthcare settings.</li>
        </ul>

        <h4>F. Health Education</h4>
        <p>Communities should receive accurate information about transmission, symptoms, prevention and when to seek medical care.</p>

        <h3>15. Emerging and Re-emerging Viral Infections</h3>

        <p><strong>Emerging viral infections</strong> are infections that have newly appeared in a population or are rapidly increasing in incidence or geographical range.</p>

        <p><strong>Re-emerging viral infections</strong> are previously recognized infections that increase again after a period of decline.</p>

        <h4>Factors contributing to emergence</h4>
        <ul>
            <li>Viral mutation and genetic reassortment.</li>
            <li>International travel and trade.</li>
            <li>Urbanization and population growth.</li>
            <li>Deforestation and habitat destruction.</li>
            <li>Climate and environmental changes.</li>
            <li>Increased contact between humans and animals.</li>
            <li>Low vaccination coverage.</li>
            <li>Weak public health and surveillance systems.</li>
        </ul>

        <h4>Examples</h4>
        <ul>
            <li>COVID-19 – caused by SARS-CoV-2.</li>
            <li>Ebola virus disease – caused by ebolaviruses.</li>
            <li>Mpox – caused by monkeypox virus.</li>
            <li>Avian influenza – caused by certain influenza A viruses.</li>
            <li>Dengue – increasingly important in many tropical and subtropical regions.</li>
            <li>Chikungunya – a mosquito-borne viral disease.</li>
        </ul>

        <h3>16. One Health Approach</h3>
        <p>One Health is an integrated approach that recognizes the close connection between human health, animal health and the environment.</p>

        <p>It is particularly important in controlling zoonotic viral infections.</p>

        <h4>Components of One Health</h4>
        <ul>
            <li>Collaboration between human healthcare and veterinary services.</li>
            <li>Wildlife disease monitoring.</li>
            <li>Environmental surveillance.</li>
            <li>Joint outbreak investigation.</li>
            <li>Information sharing between sectors.</li>
            <li>Community participation and health education.</li>
        </ul>

        <h3>17. Viral Epidemiology in Public Health</h3>
        <p>Viral epidemiology supports public health through:</p>
        <ul>
            <li>Early detection and response to outbreaks.</li>
            <li>Planning and evaluation of immunization programmes.</li>
            <li>Identification of high-risk populations.</li>
            <li>Monitoring disease trends and geographical spread.</li>
            <li>Development of infection prevention policies.</li>
            <li>Allocation of healthcare resources.</li>
            <li>International cooperation and information sharing.</li>
        </ul>

        <h3>18. Key Examination Points</h3>
        <ul>
            <li>Epidemiology studies the distribution and determinants of disease in populations.</li>
            <li>Incidence measures new cases; prevalence measures existing cases.</li>
            <li>An epidemic exceeds the expected level of disease occurrence.</li>
            <li>A pandemic involves widespread international or intercontinental transmission.</li>
            <li>R0 describes potential transmission in a completely susceptible population under specified conditions.</li>
            <li>Rt describes transmission under current conditions.</li>
            <li>Surveillance involves systematic collection, analysis and interpretation of health data.</li>
            <li>Outbreak investigations commonly use person, place and time analysis.</li>
            <li>An epidemic curve displays cases according to time of symptom onset.</li>
            <li>One Health links human, animal and environmental health.</li>
            <li>Vaccination, infection prevention, surveillance and health education are important outbreak-control measures.</li>
        </ul>
    `,

    revision: `
        <h3>Quick Revision: Viral Epidemiology and Outbreak Investigation</h3>

        <h4>1. Important Definitions</h4>
        <ul>
            <li><strong>Incidence:</strong> Number or rate of new cases over a specified period.</li>
            <li><strong>Prevalence:</strong> Proportion of a population with disease at a given time or during a defined period.</li>
            <li><strong>Endemic:</strong> Disease consistently present at an expected level.</li>
            <li><strong>Epidemic:</strong> Cases exceed the expected level.</li>
            <li><strong>Pandemic:</strong> Epidemic spreading across multiple countries or continents.</li>
            <li><strong>Sporadic:</strong> Occurring irregularly and infrequently.</li>
            <li><strong>CFR:</strong> Proportion of identified cases resulting in death within a defined period.</li>
        </ul>

        <h4>2. Routes of Viral Transmission</h4>
        <ul>
            <li>Respiratory – influenza, measles, SARS-CoV-2.</li>
            <li>Faecal-oral – poliovirus, HAV, HEV, rotavirus.</li>
            <li>Blood-borne – HIV, HBV, HCV.</li>
            <li>Sexual – HIV, HPV, HSV, HBV.</li>
            <li>Vertical – HIV, CMV, rubella, HBV.</li>
            <li>Vector-borne – dengue, yellow fever, Zika.</li>
            <li>Zoonotic – rabies, Ebola, hantaviruses.</li>
        </ul>

        <h4>3. Chain of Infection</h4>
        <ol>
            <li>Infectious agent.</li>
            <li>Reservoir.</li>
            <li>Portal of exit.</li>
            <li>Mode of transmission.</li>
            <li>Portal of entry.</li>
            <li>Susceptible host.</li>
        </ol>

        <h4>4. Reproduction Numbers</h4>
        <ul>
            <li><strong>R0 greater than 1:</strong> Potential for increasing transmission in a susceptible population.</li>
            <li><strong>R0 equal to 1:</strong> Transmission may remain stable.</li>
            <li><strong>R0 less than 1:</strong> Transmission tends to decline.</li>
            <li><strong>Rt:</strong> Average secondary infections under current conditions.</li>
        </ul>

        <h4>5. Types of Surveillance</h4>
        <ul>
            <li><strong>Passive:</strong> Routine reporting of cases.</li>
            <li><strong>Active:</strong> Authorities actively search for cases.</li>
            <li><strong>Sentinel:</strong> Selected facilities monitor disease trends.</li>
            <li><strong>Syndromic:</strong> Uses symptoms and clinical syndromes.</li>
            <li><strong>Laboratory-based:</strong> Uses laboratory-confirmed results.</li>
            <li><strong>Genomic:</strong> Uses sequencing to monitor viral genetic changes.</li>
        </ul>

        <h4>6. Steps in Outbreak Investigation</h4>
        <ol>
            <li>Prepare for field investigation.</li>
            <li>Establish whether an outbreak exists.</li>
            <li>Verify the diagnosis.</li>
            <li>Develop a case definition.</li>
            <li>Identify and count cases.</li>
            <li>Describe cases by person, place and time.</li>
            <li>Develop hypotheses.</li>
            <li>Evaluate hypotheses.</li>
            <li>Implement control measures.</li>
            <li>Communicate findings.</li>
        </ol>

        <h4>7. Epidemic Curve Patterns</h4>
        <ul>
            <li><strong>Point source:</strong> Short exposure period with a rapid rise and subsequent decline.</li>
            <li><strong>Continuous common source:</strong> Prolonged exposure with cases occurring over an extended period.</li>
            <li><strong>Propagated:</strong> Person-to-person spread, often producing successive waves.</li>
        </ul>

        <h4>8. Epidemiological Study Designs</h4>
        <ul>
            <li>Descriptive – describes disease patterns.</li>
            <li>Cross-sectional – measures disease and exposure at a particular time.</li>
            <li>Case-control – compares previous exposures in cases and controls.</li>
            <li>Cohort – follows exposed and unexposed groups.</li>
            <li>Experimental – evaluates an assigned intervention.</li>
        </ul>

        <h4>9. Outbreak Prevention and Control</h4>
        <ul>
            <li>Vaccination.</li>
            <li>Isolation when indicated.</li>
            <li>Contact tracing.</li>
            <li>Hand hygiene and appropriate PPE.</li>
            <li>Vector control.</li>
            <li>Safe blood and injection practices.</li>
            <li>Health education.</li>
            <li>Laboratory and genomic surveillance.</li>
        </ul>

        <h4>10. One Health</h4>
        <p>Integrates human health, animal health and environmental health to prevent and control infectious diseases, especially zoonoses.</p>

        <h4>11. High-Yield Examination Facts</h4>
        <ul>
            <li>Incidence = new cases.</li>
            <li>Prevalence = existing cases.</li>
            <li>R0 = transmission potential in a completely susceptible population.</li>
            <li>Rt = transmission under current conditions.</li>
            <li>Passive surveillance relies on routine reporting.</li>
            <li>Active surveillance involves actively searching for cases.</li>
            <li>An epidemic curve plots cases against time.</li>
            <li>Genomic surveillance monitors viral genetic changes.</li>
            <li>One Health integrates human, animal and environmental health.</li>
        </ul>
    `
},

{
    id: "viral-infection-prevention-control-public-health",
    title: "51. Viral Infection Prevention, Control and Public Health Management",

    detail: `
        <h3>1. Introduction</h3>
        <p>Viral infection prevention and control involves measures designed to prevent the transmission of viruses, reduce the occurrence of infections, protect vulnerable populations and limit the impact of viral diseases.</p>
        <p>These measures are applied in healthcare facilities, households, schools, workplaces and the wider community.</p>

        <h3>2. Objectives of Viral Infection Prevention and Control</h3>
        <ul>
            <li>Prevent the spread of viral infections.</li>
            <li>Reduce illness, complications and deaths.</li>
            <li>Protect healthcare workers and vulnerable populations.</li>
            <li>Prevent healthcare-associated viral infections.</li>
            <li>Control outbreaks and epidemics.</li>
            <li>Promote vaccination and community awareness.</li>
            <li>Reduce the economic and social burden of viral diseases.</li>
        </ul>

        <h3>3. Standard Precautions</h3>
        <p>Standard precautions are minimum infection prevention practices applied to all patients, regardless of their suspected or confirmed infection status.</p>

        <h4>A. Hand Hygiene</h4>
        <p>Hand hygiene is one of the most important methods of preventing transmission of infectious agents.</p>
        <ul>
            <li>Wash hands with soap and water when hands are visibly dirty or contaminated.</li>
            <li>Use an alcohol-based hand rub when appropriate.</li>
            <li>Perform hand hygiene before and after patient contact.</li>
            <li>Perform hand hygiene before aseptic procedures.</li>
            <li>Perform hand hygiene after contact with blood, body fluids or contaminated surfaces.</li>
        </ul>

        <h4>B. Personal Protective Equipment (PPE)</h4>
        <p>PPE creates a barrier between healthcare workers and potentially infectious materials.</p>
        <ul>
            <li><strong>Gloves:</strong> Protect hands during anticipated contact with blood, body fluids or contaminated materials.</li>
            <li><strong>Gowns:</strong> Protect clothing and skin from contamination.</li>
            <li><strong>Medical masks:</strong> Provide protection against respiratory droplets and splashes in appropriate situations.</li>
            <li><strong>Respirators:</strong> Provide respiratory protection when indicated, particularly during activities involving airborne transmission risks.</li>
            <li><strong>Eye protection:</strong> Protects the eyes from splashes and sprays.</li>
        </ul>
        <p>PPE should be selected according to the anticipated exposure and transmission risk. Correct donning, removal and disposal are essential.</p>

        <h4>C. Respiratory Hygiene and Cough Etiquette</h4>
        <ul>
            <li>Cover the mouth and nose when coughing or sneezing.</li>
            <li>Use disposable tissues and discard them safely.</li>
            <li>Perform hand hygiene after respiratory secretions are handled.</li>
            <li>Encourage appropriate masking when indicated.</li>
            <li>Improve ventilation in indoor environments.</li>
        </ul>

        <h4>D. Safe Injection Practices</h4>
        <ul>
            <li>Use a sterile needle and syringe for each injection.</li>
            <li>Never reuse disposable needles or syringes.</li>
            <li>Use aseptic techniques during medication preparation.</li>
            <li>Dispose of sharps in approved puncture-resistant containers.</li>
            <li>Follow appropriate procedures for handling blood and contaminated equipment.</li>
        </ul>

        <h4>E. Environmental Cleaning</h4>
        <p>Regular cleaning and appropriate disinfection reduce contamination of frequently touched surfaces and medical equipment.</p>
        <ul>
            <li>Clean surfaces using appropriate cleaning agents.</li>
            <li>Use disinfectants effective against the suspected pathogen.</li>
            <li>Follow recommended contact times and dilution instructions.</li>
            <li>Clean reusable medical equipment between patients.</li>
            <li>Manage healthcare waste safely.</li>
        </ul>

        <h3>4. Transmission-Based Precautions</h3>
        <p>Transmission-based precautions are additional measures used when standard precautions alone are insufficient to prevent the spread of certain infections.</p>

        <h4>A. Contact Precautions</h4>
        <p>Used for infections spread through direct contact with an infected person or indirect contact with contaminated surfaces and objects.</p>
        <p>Measures include:</p>
        <ul>
            <li>Appropriate gloves and gowns.</li>
            <li>Dedicated patient-care equipment where possible.</li>
            <li>Environmental cleaning and disinfection.</li>
            <li>Limiting unnecessary patient movement.</li>
        </ul>
        <p>Examples include infections involving direct contact with infectious skin lesions or contaminated body fluids.</p>

        <h4>B. Droplet Precautions</h4>
        <p>Used for infections transmitted through infectious respiratory particles that can reach the mucous membranes of susceptible individuals.</p>
        <p>Measures may include:</p>
        <ul>
            <li>Appropriate medical masks.</li>
            <li>Patient placement and separation where indicated.</li>
            <li>Respiratory hygiene.</li>
            <li>Eye protection when exposure to splashes or sprays is anticipated.</li>
        </ul>
        <p>Examples include certain presentations of influenza and meningococcal disease; precautions should follow pathogen-specific guidance.</p>

        <h4>C. Airborne Precautions</h4>
        <p>Used for infections transmitted through infectious particles that can remain suspended in the air and be inhaled.</p>
        <p>Measures may include:</p>
        <ul>
            <li>Appropriate fit-tested respirators, such as N95 or equivalent respirators.</li>
            <li>Airborne infection isolation rooms when available and indicated.</li>
            <li>Appropriate ventilation.</li>
            <li>Limiting patient movement and using a medical mask on the patient when appropriate.</li>
        </ul>
        <p>Examples include measles and varicella. Pulmonary tuberculosis is also an important airborne infection, although it is bacterial rather than viral.</p>

        <h3>5. Vaccination as a Prevention Strategy</h3>
        <p>Vaccination is one of the most effective public health measures for preventing selected viral infections.</p>

        <h4>Types of Viral Vaccines</h4>
        <ul>
            <li><strong>Live attenuated vaccines:</strong> Contain weakened viruses, such as measles, mumps and rubella vaccines.</li>
            <li><strong>Inactivated vaccines:</strong> Contain viruses that cannot replicate, such as inactivated polio vaccine.</li>
            <li><strong>Recombinant protein vaccines:</strong> Contain selected viral proteins, such as hepatitis B vaccine.</li>
            <li><strong>Virus-like particle vaccines:</strong> Present viral structural proteins without containing infectious viral genomes, such as HPV vaccines.</li>
            <li><strong>Viral vector vaccines:</strong> Use a modified vector to deliver genetic instructions for an antigen.</li>
            <li><strong>mRNA vaccines:</strong> Deliver messenger RNA that instructs cells to produce a viral antigen.</li>
        </ul>

        <h4>Benefits of Vaccination</h4>
        <ul>
            <li>Reduces the risk of infection for vaccines that prevent infection.</li>
            <li>Reduces severe disease and complications.</li>
            <li>Can reduce transmission within communities.</li>
            <li>Protects individuals who cannot receive certain vaccines through indirect population protection.</li>
            <li>Helps control and, in some cases, eliminate or eradicate diseases.</li>
        </ul>

        <h3>6. Herd Immunity</h3>
        <p>Herd immunity occurs when a sufficiently large proportion of a population is immune to an infectious disease, reducing the likelihood of sustained transmission and indirectly protecting susceptible individuals.</p>
        <p>The level of population immunity required depends on the infectiousness of the pathogen, vaccine effectiveness, duration of immunity and contact patterns.</p>
        <p><strong>Important:</strong> Herd immunity is not achieved equally for all viruses, and vaccination does not always completely prevent infection or transmission.</p>

        <h3>7. Isolation and Quarantine</h3>

        <h4>A. Isolation</h4>
        <p>Isolation separates people who are infected or suspected of having an infectious disease from those who are not infected, according to the applicable public health guidance.</p>

        <h4>B. Quarantine</h4>
        <p>Quarantine restricts or monitors the movement of people who have been exposed to an infectious disease but are not yet known to be infected.</p>

        <h4>Differences Between Isolation and Quarantine</h4>
        <ul>
            <li><strong>Isolation:</strong> Applies to people with an infection or suspected infection.</li>
            <li><strong>Quarantine:</strong> Applies to people who may have been exposed.</li>
        </ul>
        <p>Public health authorities should apply these measures proportionately, based on the disease, exposure risk, available evidence and applicable law.</p>

        <h3>8. Prevention of Important Viral Infections</h3>

        <h4>A. HIV Prevention</h4>
        <ul>
            <li>Correct and consistent condom use.</li>
            <li>HIV testing and counselling.</li>
            <li>Pre-exposure prophylaxis (PrEP) for eligible individuals.</li>
            <li>Post-exposure prophylaxis (PEP) after qualifying exposures, started as soon as possible and no later than 72 hours after exposure.</li>
            <li>Effective antiretroviral therapy for people living with HIV.</li>
            <li>Prevention of mother-to-child transmission.</li>
            <li>Safe blood transfusion and injection practices.</li>
        </ul>
        <p>People living with HIV who maintain a sustained undetectable viral load do not sexually transmit HIV. This is commonly summarized as Undetectable = Untransmittable (U=U).</p>

        <h4>B. Hepatitis B Prevention</h4>
        <ul>
            <li>Hepatitis B vaccination.</li>
            <li>Screening of blood donations.</li>
            <li>Safe injection practices.</li>
            <li>Prevention of sexual transmission.</li>
            <li>Testing during pregnancy and appropriate prevention of perinatal transmission.</li>
            <li>Hepatitis B immunoglobulin and vaccination after qualifying exposures when indicated.</li>
        </ul>

        <h4>C. Hepatitis C Prevention</h4>
        <ul>
            <li>Safe injection practices.</li>
            <li>Screening of blood donations.</li>
            <li>Prevention of exposure to contaminated blood.</li>
            <li>Harm-reduction services for people who inject drugs.</li>
            <li>Testing and treatment of infected individuals.</li>
        </ul>
        <p>There is currently no widely licensed hepatitis C vaccine.</p>

        <h4>D. Influenza Prevention</h4>
        <ul>
            <li>Annual vaccination according to public health recommendations.</li>
            <li>Hand hygiene.</li>
            <li>Respiratory hygiene and cough etiquette.</li>
            <li>Appropriate ventilation and staying home when ill.</li>
            <li>Antiviral prophylaxis in selected high-risk situations when indicated.</li>
        </ul>

        <h4>E. Rabies Prevention</h4>
        <ul>
            <li>Vaccination of dogs and other relevant animal populations.</li>
            <li>Avoiding contact with potentially rabid animals.</li>
            <li>Immediate washing of bite wounds with soap and running water for approximately 15 minutes.</li>
            <li>Prompt medical assessment after possible exposure.</li>
            <li>Appropriate rabies vaccine and rabies immunoglobulin or approved monoclonal antibody products when indicated.</li>
        </ul>
        <p>Rabies is preventable after exposure when appropriate post-exposure prophylaxis is provided promptly and correctly.</p>

        <h4>F. Measles Prevention</h4>
        <ul>
            <li>High routine vaccination coverage.</li>
            <li>Rapid identification and isolation of suspected cases.</li>
            <li>Contact investigation.</li>
            <li>Appropriate post-exposure vaccination or immunoglobulin for eligible contacts.</li>
            <li>Rapid outbreak response and community education.</li>
        </ul>

        <h4>G. Mosquito-Borne Viral Infections</h4>
        <p>Examples include dengue, yellow fever, chikungunya and Zika.</p>
        <ul>
            <li>Eliminate stagnant water and mosquito breeding sites.</li>
            <li>Use insecticide-treated mosquito nets where appropriate.</li>
            <li>Use suitable insect repellents.</li>
            <li>Wear protective clothing.</li>
            <li>Implement environmental and community vector-control programmes.</li>
            <li>Use available vaccines for eligible populations where recommended.</li>
        </ul>

        <h3>9. Infection Prevention in Healthcare Facilities</h3>
        <p>Healthcare facilities can contribute to viral transmission if infection prevention practices are inadequate.</p>

        <h4>Essential measures</h4>
        <ul>
            <li>Apply standard precautions to every patient.</li>
            <li>Use additional precautions according to suspected transmission routes.</li>
            <li>Ensure adequate hand hygiene facilities.</li>
            <li>Provide appropriate PPE and staff training.</li>
            <li>Maintain environmental cleaning schedules.</li>
            <li>Ensure safe injection and sharps disposal.</li>
            <li>Use appropriate patient placement and ventilation.</li>
            <li>Identify and report suspected healthcare-associated outbreaks.</li>
            <li>Promote vaccination of healthcare workers where indicated.</li>
        </ul>

        <h3>10. Community-Based Prevention</h3>
        <p>Community participation is essential for successful prevention and control of viral diseases.</p>
        <ul>
            <li>Promote vaccination programmes.</li>
            <li>Provide accurate health education.</li>
            <li>Improve access to testing and treatment.</li>
            <li>Encourage early reporting of suspected outbreaks.</li>
            <li>Promote safe food and water practices for enteric viral infections.</li>
            <li>Support vector control and environmental sanitation.</li>
            <li>Address misinformation and vaccine hesitancy through respectful communication.</li>
        </ul>

        <h3>11. Public Health Management During Viral Outbreaks</h3>
        <p>Public health management requires coordinated action among healthcare facilities, laboratories, government authorities and affected communities.</p>

        <h4>Major components</h4>
        <ol>
            <li><strong>Early detection:</strong> Identify unusual disease patterns through surveillance.</li>
            <li><strong>Laboratory confirmation:</strong> Confirm suspected infections using appropriate tests.</li>
            <li><strong>Risk assessment:</strong> Determine the potential impact and likelihood of further transmission.</li>
            <li><strong>Case management:</strong> Provide appropriate clinical care and infection prevention measures.</li>
            <li><strong>Contact management:</strong> Identify and assess exposed individuals.</li>
            <li><strong>Community engagement:</strong> Communicate clearly and encourage cooperation.</li>
            <li><strong>Resource mobilization:</strong> Provide personnel, medicines, PPE, vaccines and laboratory supplies.</li>
            <li><strong>Monitoring and evaluation:</strong> Assess whether control measures are reducing transmission.</li>
        </ol>

        <h3>12. Risk Communication and Community Engagement</h3>
        <p>Risk communication is the timely exchange of accurate information and advice between public health authorities, healthcare workers and communities during health threats.</p>

        <h4>Principles of effective communication</h4>
        <ul>
            <li>Provide clear, accurate and understandable information.</li>
            <li>Communicate early and regularly.</li>
            <li>Be transparent about uncertainty.</li>
            <li>Address rumours and misinformation respectfully.</li>
            <li>Use appropriate local languages and communication channels.</li>
            <li>Listen to community concerns and involve local leaders.</li>
            <li>Protect confidentiality and avoid stigmatization.</li>
        </ul>

        <h3>13. Challenges in Viral Infection Prevention and Control</h3>
        <ul>
            <li>Viral mutation and emergence of new variants.</li>
            <li>Inadequate vaccination coverage.</li>
            <li>Limited laboratory and healthcare resources.</li>
            <li>Weak surveillance and reporting systems.</li>
            <li>Overcrowding and poor ventilation.</li>
            <li>Vaccine hesitancy and misinformation.</li>
            <li>International movement of people and goods.</li>
            <li>Limited access to antiviral medicines and preventive interventions.</li>
            <li>Stigma and discrimination affecting healthcare access.</li>
        </ul>

        <h3>14. Public Health and Viral Disease Control in Kenya</h3>
        <p>Viral infection prevention in Kenya requires coordinated efforts involving national and county health services, healthcare facilities, laboratories, communities and relevant public health partners.</p>

        <p>Important areas include:</p>
        <ul>
            <li>Routine childhood immunization and supplementary vaccination campaigns.</li>
            <li>HIV prevention, testing, treatment and prevention of mother-to-child transmission.</li>
            <li>Hepatitis B vaccination and blood safety.</li>
            <li>Surveillance and response to outbreaks such as measles, yellow fever, dengue and other emerging infections.</li>
            <li>Rabies prevention through animal vaccination and prompt human post-exposure care.</li>
            <li>Vector control and community education.</li>
            <li>Strengthening laboratory diagnosis and disease reporting.</li>
        </ul>

        <h3>15. Key Examination Points</h3>
        <ul>
            <li>Standard precautions apply to all patients.</li>
            <li>Hand hygiene is a fundamental infection prevention measure.</li>
            <li>PPE must be selected according to exposure risk.</li>
            <li>Contact, droplet and airborne precautions address different transmission risks.</li>
            <li>Vaccination is a major strategy for preventing viral infections.</li>
            <li>Isolation separates infected or suspected individuals from others.</li>
            <li>Quarantine applies to exposed individuals who are not known to be infected.</li>
            <li>HIV PrEP is used before exposure; PEP is used after a qualifying exposure.</li>
            <li>Rabies wound washing and prompt post-exposure prophylaxis are essential.</li>
            <li>Community engagement and surveillance are central to outbreak control.</li>
        </ul>
    `,

    revision: `
        <h3>Quick Revision: Viral Infection Prevention and Control</h3>

        <h4>1. Main Objectives</h4>
        <ul>
            <li>Prevent viral transmission.</li>
            <li>Reduce disease complications and deaths.</li>
            <li>Protect patients and healthcare workers.</li>
            <li>Control outbreaks and epidemics.</li>
            <li>Promote vaccination and public awareness.</li>
        </ul>

        <h4>2. Standard Precautions</h4>
        <ul>
            <li>Hand hygiene.</li>
            <li>Appropriate PPE.</li>
            <li>Respiratory hygiene.</li>
            <li>Safe injection practices.</li>
            <li>Environmental cleaning and disinfection.</li>
            <li>Safe handling of healthcare waste.</li>
        </ul>

        <h4>3. Transmission-Based Precautions</h4>
        <ul>
            <li><strong>Contact:</strong> Prevents direct and indirect contact transmission.</li>
            <li><strong>Droplet:</strong> Prevents exposure to infectious respiratory particles reaching mucous membranes.</li>
            <li><strong>Airborne:</strong> Prevents inhalation of infectious particles that remain suspended in air.</li>
        </ul>

        <h4>4. Viral Vaccine Types</h4>
        <ul>
            <li>Live attenuated.</li>
            <li>Inactivated.</li>
            <li>Recombinant protein.</li>
            <li>Virus-like particle.</li>
            <li>Viral vector.</li>
            <li>mRNA vaccines.</li>
        </ul>

        <h4>5. Isolation vs Quarantine</h4>
        <ul>
            <li><strong>Isolation:</strong> Separates infected or suspected individuals.</li>
            <li><strong>Quarantine:</strong> Restricts or monitors exposed individuals who are not known to be infected.</li>
        </ul>

        <h4>6. HIV Prevention</h4>
        <ul>
            <li>Condoms and safer sexual practices.</li>
            <li>HIV testing.</li>
            <li>PrEP before exposure.</li>
            <li>PEP after qualifying exposure, started as soon as possible and within 72 hours.</li>
            <li>Effective ART and prevention of mother-to-child transmission.</li>
            <li>U=U: Sustained undetectable viral load prevents sexual transmission.</li>
        </ul>

        <h4>7. Prevention of Other Viral Infections</h4>
        <ul>
            <li><strong>HBV:</strong> Vaccination, safe injections and blood screening.</li>
            <li><strong>HCV:</strong> Safe injections, blood safety and harm reduction.</li>
            <li><strong>Influenza:</strong> Vaccination, hygiene and appropriate respiratory precautions.</li>
            <li><strong>Rabies:</strong> Animal vaccination, immediate wound washing and prompt PEP.</li>
            <li><strong>Measles:</strong> High vaccination coverage and rapid outbreak response.</li>
            <li><strong>Dengue:</strong> Mosquito control and prevention of mosquito bites.</li>
        </ul>

        <h4>8. Healthcare Infection Prevention</h4>
        <ul>
            <li>Standard precautions for all patients.</li>
            <li>Appropriate additional precautions.</li>
            <li>Correct PPE use.</li>
            <li>Safe sharps disposal.</li>
            <li>Environmental cleaning.</li>
            <li>Staff education and vaccination where indicated.</li>
        </ul>

        <h4>9. Public Health Outbreak Management</h4>
        <ol>
            <li>Early detection.</li>
            <li>Laboratory confirmation.</li>
            <li>Risk assessment.</li>
            <li>Case management.</li>
            <li>Contact management.</li>
            <li>Community engagement.</li>
            <li>Resource mobilization.</li>
            <li>Monitoring and evaluation.</li>
        </ol>

        <h4>10. Key Examination Facts</h4>
        <ul>
            <li>Hand hygiene is a fundamental infection prevention measure.</li>
            <li>Standard precautions apply to every patient.</li>
            <li>Vaccination helps prevent selected viral diseases.</li>
            <li>PrEP is taken before HIV exposure; PEP follows qualifying exposure.</li>
            <li>Rabies is preventable after exposure with prompt, appropriate prophylaxis.</li>
            <li>Isolation is for infected or suspected individuals.</li>
            <li>Quarantine is for exposed individuals who are not known to be infected.</li>
            <li>Risk communication and community participation support outbreak control.</li>
        </ul>
    `
},

{
    id: "bacteriophages",
    title: "53. Bacteriophages",
    detail: `
        <h2>1. Introduction to Bacteriophages</h2>
        <p>Bacteriophages, commonly called phages, are viruses that specifically infect bacterial cells. They are widely distributed in the environment, including soil, water, sewage, and the human gastrointestinal tract.</p>
        <p>They cannot reproduce independently and require bacterial host cells for replication.</p>

        <h2>2. Structure of Bacteriophages</h2>
        <p>Many bacteriophages have a complex structure consisting of:</p>
        <ul>
            <li><strong>Head (capsid):</strong> Contains the viral genetic material.</li>
            <li><strong>Nucleic acid:</strong> May be DNA or RNA, although many well-studied phages contain double-stranded DNA.</li>
            <li><strong>Tail:</strong> Helps attach to the bacterial cell and deliver genetic material.</li>
            <li><strong>Tail fibres:</strong> Recognise and attach to specific bacterial surface receptors.</li>
            <li><strong>Base plate:</strong> Present in many complex-tailed phages and assists in attachment and genome delivery.</li>
        </ul>
        <p>Not all bacteriophages have tails. Their structures vary considerably.</p>

        <h2>3. Classification of Bacteriophages</h2>
        <p>Bacteriophages can be classified according to their genetic material, structure, and replication behaviour.</p>
        <ul>
            <li><strong>DNA phages:</strong> Contain DNA as their genetic material.</li>
            <li><strong>RNA phages:</strong> Contain RNA as their genetic material.</li>
            <li><strong>Virulent phages:</strong> Usually reproduce through the lytic cycle and destroy their bacterial hosts.</li>
            <li><strong>Temperate phages:</strong> Can establish a lysogenic relationship with their bacterial hosts.</li>
        </ul>

        <h2>4. Lytic Cycle</h2>
        <p>The lytic cycle results in the production of new bacteriophages and destruction of the bacterial host.</p>
        <ol>
            <li><strong>Adsorption:</strong> The phage attaches to specific receptors on the bacterial surface.</li>
            <li><strong>Penetration:</strong> The phage introduces its genetic material into the bacterial cell.</li>
            <li><strong>Biosynthesis:</strong> The host machinery is used to replicate phage nucleic acid and produce viral proteins.</li>
            <li><strong>Assembly:</strong> Newly synthesised viral components are assembled into complete phage particles.</li>
            <li><strong>Release:</strong> The bacterial cell usually undergoes lysis, releasing new phages.</li>
        </ol>

        <h2>5. Lysogenic Cycle</h2>
        <p>In the lysogenic cycle, a temperate bacteriophage establishes a relationship with the bacterial host without immediately destroying it.</p>
        <ul>
            <li>The phage attaches to the bacterium and introduces its genetic material.</li>
            <li>Phage DNA may integrate into the bacterial chromosome, forming a <strong>prophage</strong>.</li>
            <li>The prophage is replicated along with the bacterial chromosome during cell division.</li>
            <li>The bacterium remains alive and may pass the prophage to daughter cells.</li>
            <li>Under certain conditions, such as DNA damage, the prophage may undergo induction and enter the lytic cycle.</li>
        </ul>

        <h2>6. Comparison Between Lytic and Lysogenic Cycles</h2>
        <table>
            <thead>
                <tr><th>Feature</th><th>Lytic cycle</th><th>Lysogenic cycle</th></tr>
            </thead>
            <tbody>
                <tr><td>Phage behaviour</td><td>Active replication</td><td>Prophage may remain dormant</td></tr>
                <tr><td>Host cell</td><td>Usually destroyed</td><td>Initially remains alive</td></tr>
                <tr><td>Phage DNA</td><td>Replicated independently or using host machinery</td><td>May integrate into bacterial chromosome</td></tr>
                <tr><td>New phages</td><td>Produced during the cycle</td><td>Not necessarily produced immediately</td></tr>
            </tbody>
        </table>

        <h2>7. Lysogenic Conversion</h2>
        <p>Lysogenic conversion occurs when genes carried by a prophage change the characteristics of a bacterium, sometimes giving it the ability to produce toxins.</p>
        <p>Important examples include:</p>
        <ul>
            <li><strong>Corynebacterium diphtheriae:</strong> Toxin production is associated with a beta-corynephage carrying the diphtheria toxin gene.</li>
            <li><strong>Vibrio cholerae:</strong> Cholera toxin genes are carried by the CTXφ bacteriophage.</li>
            <li><strong>Streptococcus pyogenes:</strong> Some strains acquire toxin genes through bacteriophage-mediated gene transfer.</li>
        </ul>

        <h2>8. Bacteriophages and Bacterial Gene Transfer</h2>
        <p>Bacteriophages contribute to horizontal gene transfer through a process called <strong>transduction</strong>.</p>
        <ul>
            <li><strong>Generalised transduction:</strong> A phage accidentally packages fragments of bacterial DNA during the lytic cycle and transfers them to another bacterium. Potentially, many different bacterial genes can be transferred.</li>
            <li><strong>Specialised transduction:</strong> An improperly excised prophage transfers specific bacterial genes located near its integration site.</li>
        </ul>
        <p>Transduction is an important mechanism of bacterial genetic variation and evolution.</p>

        <h2>9. Bacteriophage Applications</h2>
        <ul>
            <li><strong>Phage therapy:</strong> Uses bacteriophages to target and kill susceptible bacterial pathogens, including some antibiotic-resistant bacteria. Its clinical use requires careful selection of suitable phages and specialist oversight.</li>
            <li><strong>Phage typing:</strong> Historically used to differentiate bacterial strains based on their susceptibility to specific phages.</li>
            <li><strong>Molecular biology:</strong> Phages and their components are used in genetic engineering, cloning, and laboratory research.</li>
            <li><strong>Food safety:</strong> Selected phage preparations can help reduce particular bacterial contaminants in foods.</li>
            <li><strong>Diagnostic research:</strong> Phage-based methods can help detect or identify bacterial pathogens.</li>
        </ul>

        <h2>10. Limitations and Challenges of Phage Therapy</h2>
        <ul>
            <li>Bacteria may develop resistance to particular bacteriophages.</li>
            <li>Phages often have a narrow host range.</li>
            <li>The immune system may neutralise administered phages.</li>
            <li>Phage selection, preparation, and quality control can be complex.</li>
            <li>Temperate phages are generally unsuitable for therapeutic use because they may transfer bacterial genes or integrate into bacterial genomes.</li>
        </ul>

        <h2>11. Clinical and Medical Importance</h2>
        <p>Bacteriophages are important in understanding bacterial virulence, toxin production, genetic variation, and the spread of antibiotic resistance genes. Their potential role in treating selected multidrug-resistant bacterial infections is an active area of research and clinical development.</p>

        <h2>12. Key Examination Points</h2>
        <ul>
            <li>Bacteriophages are viruses that infect bacteria.</li>
            <li>The lytic cycle results in bacterial cell destruction.</li>
            <li>The lysogenic cycle involves persistence of phage genetic material in the bacterial host.</li>
            <li>An integrated phage genome is called a prophage.</li>
            <li>Transduction is bacteriophage-mediated transfer of bacterial DNA.</li>
            <li>Generalised transduction can transfer many different bacterial genes.</li>
            <li>Specialised transduction transfers genes near the prophage integration site.</li>
            <li>Lysogenic conversion can make bacteria produce important toxins.</li>
            <li>Bacteriophages have applications in research, diagnostics, food safety, and phage therapy.</li>
        </ul>
    `,
    revision: `
        <h2>Bacteriophages — Quick Revision</h2>
        <ul>
            <li><strong>Definition:</strong> Viruses that infect bacterial cells.</li>
            <li><strong>Common structure:</strong> Head, nucleic acid, tail, and tail fibres in many complex phages.</li>
            <li><strong>Lytic cycle:</strong> Adsorption → Penetration → Biosynthesis → Assembly → Release.</li>
            <li><strong>Lysogenic cycle:</strong> Phage DNA persists in the bacterium, often as an integrated prophage.</li>
            <li><strong>Prophage:</strong> Phage genome integrated into a bacterial chromosome.</li>
            <li><strong>Induction:</strong> Activation of a prophage, potentially leading to the lytic cycle.</li>
            <li><strong>Transduction:</strong> Transfer of bacterial DNA by bacteriophages.</li>
            <li><strong>Generalised transduction:</strong> Transfer of potentially any bacterial gene.</li>
            <li><strong>Specialised transduction:</strong> Transfer of genes near the prophage integration site.</li>
            <li><strong>Lysogenic conversion:</strong> Phage genes alter bacterial characteristics, sometimes causing toxin production.</li>
            <li><strong>Diphtheria:</strong> Toxin production is associated with beta-corynephage.</li>
            <li><strong>Cholera:</strong> Cholera toxin genes are carried by CTXφ.</li>
            <li><strong>Phage therapy:</strong> Uses selected bacteriophages to target bacterial infections.</li>
        </ul>

        <h2>Important Differences</h2>
        <table>
            <thead><tr><th>Term</th><th>Meaning</th></tr></thead>
            <tbody>
                <tr><td>Lytic</td><td>Active phage replication and host-cell lysis</td></tr>
                <tr><td>Lysogenic</td><td>Persistence of phage genetic material in the host</td></tr>
                <tr><td>Prophage</td><td>Phage genome integrated into bacterial DNA</td></tr>
                <tr><td>Transduction</td><td>Phage-mediated bacterial gene transfer</td></tr>
                <tr><td>Lysogenic conversion</td><td>Alteration of bacterial phenotype by phage genes</td></tr>
            </tbody>
        </table>

        <h2>Exam Reminder</h2>
        <p>Do not confuse transduction with conjugation or transformation. Transduction requires a bacteriophage, conjugation involves direct bacterial contact, and transformation involves uptake of free DNA from the environment.</p>
    `
}



];


// ==========================================
// VIROLOGY MCQ QUESTION BANK
// ==========================================

const virologyQuestions = [

{
question: "Which component surrounds the viral genome?",
options: ["Capsid", "Ribosome", "Cell wall", "Mitochondrion"],
answer: 0,
explanation: "The capsid is the protein covering surrounding the viral genome."
},

{
question: "Which Baltimore group contains double-stranded RNA viruses?",
options: ["Group I", "Group II", "Group III", "Group IV"],
answer: 2,
explanation: "Group III viruses possess double-stranded RNA genomes. Rotavirus is an example."
},

{
question: "Which genome type is found in HIV?",
options: ["Double-stranded DNA", "Positive-sense RNA", "Double-stranded RNA", "Single-stranded DNA"],
answer: 1,
explanation: "HIV is a retrovirus with a positive-sense single-stranded RNA genome."
},

{
question: "Which enzyme converts retroviral RNA into DNA?",
options: ["Integrase", "Reverse transcriptase", "Protease", "Neuraminidase"],
answer: 1,
explanation: "Reverse transcriptase synthesizes DNA using the viral RNA template."
},

{
question: "Which virus is associated with antigenic shift?",
options: ["Influenza A", "HSV-1", "Rabies virus", "HPV"],
answer: 0,
explanation: "Influenza A can undergo antigenic shift through reassortment of genome segments."
},

{
question: "Which virus replicates primarily in the cytoplasm despite being a DNA virus?",
options: ["Adenovirus", "Herpesvirus", "Poxvirus", "Parvovirus B19"],
answer: 2,
explanation: "Poxviruses carry much of the machinery required for DNA replication and transcription in the cytoplasm."
},

{
question: "Which viral protein is the HIV capsid protein?",
options: ["gp120", "gp41", "p24", "p17"],
answer: 2,
explanation: "p24 is the HIV capsid protein."
},

{
question: "Which cell is the major target of HIV?",
options: ["Red blood cell", "CD4 T lymphocyte", "Platelet", "Mature erythrocyte"],
answer: 1,
explanation: "HIV primarily infects CD4-positive T lymphocytes."
},

{
question: "Which hepatitis virus requires HBV for its life cycle?",
options: ["HAV", "HCV", "HDV", "HEV"],
answer: 2,
explanation: "Hepatitis D virus requires hepatitis B surface antigen."
},

{
question: "Which hepatitis virus is transmitted mainly through the faecal-oral route?",
options: ["HAV", "HBV", "HCV", "HDV"],
answer: 0,
explanation: "Hepatitis A is mainly transmitted by the faecal-oral route."
},

{
question: "Which marker commonly indicates current HBV infection?",
options: ["Anti-HBs", "HBsAg", "Anti-HAV IgG", "Anti-HCV"],
answer: 1,
explanation: "HBsAg is a marker of current HBV infection, although interpretation requires the full serological pattern."
},

{
question: "Which virus is associated with infectious mononucleosis?",
options: ["EBV", "Poliovirus", "Rotavirus", "Rabies virus"],
answer: 0,
explanation: "Epstein-Barr virus is the classic cause of infectious mononucleosis."
},

{
question: "Which herpesvirus causes chickenpox and shingles?",
options: ["HSV-1", "CMV", "VZV", "EBV"],
answer: 2,
explanation: "Varicella-zoster virus causes primary varicella and reactivation as herpes zoster."
},

{
question: "Which virus is strongly associated with cervical cancer?",
options: ["HPV", "RSV", "HAV", "Rotavirus"],
answer: 0,
explanation: "Persistent infection with high-risk HPV types, especially HPV 16 and 18, is strongly associated with cervical cancer."
},

{
question: "Which virus causes bronchiolitis particularly in infants?",
options: ["RSV", "EBV", "HAV", "Rabies virus"],
answer: 0,
explanation: "Respiratory syncytial virus is a major cause of infant bronchiolitis."
},

{
question: "Which enzyme is targeted by oseltamivir?",
options: ["Reverse transcriptase", "Neuraminidase", "Integrase", "Protease"],
answer: 1,
explanation: "Oseltamivir inhibits influenza neuraminidase."
},

{
question: "Which virus is associated with a bullet-shaped morphology?",
options: ["Rabies virus", "Adenovirus", "Parvovirus", "Rotavirus"],
answer: 0,
explanation: "Rabies virus is characteristically bullet-shaped."
},

{
question: "Which virus is transmitted by Aedes mosquitoes and can cause severe joint pain?",
options: ["Chikungunya", "EBV", "CMV", "Poliovirus"],
answer: 0,
explanation: "Chikungunya commonly causes fever and severe arthralgia."
},

{
question: "Which laboratory method directly detects viral nucleic acid?",
options: ["PCR", "Gram staining", "KOH preparation", "Ziehl-Neelsen staining"],
answer: 0,
explanation: "PCR and related nucleic acid amplification tests detect viral genetic material."
},

{
question: "Which virus causes progressive multifocal leukoencephalopathy?",
options: ["JC virus", "HAV", "Influenza A", "VZV"],
answer: 0,
explanation: "JC virus can cause progressive multifocal leukoencephalopathy, especially in immunocompromised individuals."
},

{
question: "Which vaccine also protects against hepatitis D?",
options: ["Hepatitis A vaccine", "Hepatitis B vaccine", "Influenza vaccine", "HPV vaccine"],
answer: 1,
explanation: "HDV requires HBV, so preventing HBV infection also prevents HDV infection."
},

{
question: "Which virus is an important cause of congenital infection?",
options: ["CMV", "Rhinovirus only", "Norovirus only", "Poliovirus only"],
answer: 0,
explanation: "Cytomegalovirus is a major cause of congenital viral infection."
},

{
question: "Which virus has a segmented double-stranded RNA genome?",
options: ["Rotavirus", "HIV", "Rabies virus", "Dengue virus"],
answer: 0,
explanation: "Rotavirus belongs to Reoviridae and possesses a segmented double-stranded RNA genome."
},

{
question: "What is the principal purpose of the HIV viral load test?",
options: ["Measure viral replication", "Measure haemoglobin", "Identify blood group", "Measure platelet count"],
answer: 0,
explanation: "HIV viral load quantifies circulating viral RNA and is used to monitor treatment response."
},

{
question: "Which rabies intervention is essential after a potentially infectious animal bite?",
options: [
"Wait for symptoms",
"Immediate wound washing and urgent PEP assessment",
"Antibiotics alone",
"Routine vaccination after one year"
],
answer: 1,
explanation: "Immediate wound washing and urgent assessment for rabies post-exposure prophylaxis are essential."
},

{
    question: "Which viral component is responsible for attachment to specific host cell receptors?",
    options: [
        "Viral envelope glycoproteins",
        "Viral ribosomes",
        "Host cell mitochondria",
        "Bacterial flagella"
    ],
    answer: 0,
    explanation: "Viral surface proteins, including envelope glycoproteins, bind specific host cell receptors and determine cellular tropism."
},

{
    question: "Which enzyme is essential for replication of most RNA viruses?",
    options: [
        "DNA ligase",
        "RNA-dependent RNA polymerase",
        "DNA-dependent DNA polymerase",
        "Reverse transcriptase in all RNA viruses"
    ],
    answer: 1,
    explanation: "Most RNA viruses require RNA-dependent RNA polymerase to synthesize RNA from an RNA template."
},

{
    question: "Which of the following viruses is non-enveloped?",
    options: [
        "Herpes simplex virus",
        "Influenza virus",
        "Adenovirus",
        "HIV"
    ],
    answer: 2,
    explanation: "Adenovirus is a non-enveloped virus with an icosahedral capsid."
},

{
    question: "What is the main function of the viral capsid?",
    options: [
        "Protein synthesis",
        "Protection of the viral genome",
        "ATP production",
        "Formation of bacterial spores"
    ],
    answer: 1,
    explanation: "The capsid is a protein shell that protects the viral nucleic acid and helps deliver it into host cells."
},

{
    question: "Which viral symmetry is characteristic of adenovirus?",
    options: [
        "Helical",
        "Complex",
        "Icosahedral",
        "Bilateral"
    ],
    answer: 2,
    explanation: "Adenoviruses have an icosahedral capsid composed of capsomeres."
},

{
    question: "Which statement best describes an obligate intracellular parasite such as a virus?",
    options: [
        "It reproduces independently in nutrient agar",
        "It requires living host cells for replication",
        "It produces its own ribosomes",
        "It generates energy through independent metabolism"
    ],
    answer: 1,
    explanation: "Viruses lack the cellular machinery needed for independent replication and depend on living host cells."
},

{
    question: "Which of the following is a DNA virus?",
    options: [
        "Measles virus",
        "Poliovirus",
        "Parvovirus B19",
        "Influenza virus"
    ],
    answer: 2,
    explanation: "Parvovirus B19 is a small, non-enveloped, single-stranded DNA virus."
},

{
    question: "Which viral family includes viruses with a characteristic envelope and helical nucleocapsid?",
    options: [
        "Orthomyxoviridae",
        "Adenoviridae",
        "Papillomaviridae",
        "Parvoviridae"
    ],
    answer: 0,
    explanation: "Orthomyxoviruses, including influenza viruses, are enveloped viruses with helical nucleocapsids and segmented RNA genomes."
},

{
    question: "What is the term for the ability of a virus to infect particular tissues or cell types?",
    options: [
        "Antigenic drift",
        "Tissue tropism",
        "Latency",
        "Lysogeny"
    ],
    answer: 1,
    explanation: "Tissue tropism describes the preference or ability of a virus to infect particular cells or tissues, influenced by receptor availability and intracellular factors."
},

{
    question: "Which of the following best describes viral latency?",
    options: [
        "Continuous destruction of all host cells",
        "A period when the viral genome persists with limited or no production of infectious virus",
        "Replication exclusively outside host cells",
        "Permanent loss of the viral genome"
    ],
    answer: 1,
    explanation: "During latency, the viral genome persists in host cells with limited gene expression and without continuous production of infectious virions."
},

{
    question: "Which DNA virus is associated with cervical cancer?",
    options: ["Human papillomavirus", "Adenovirus", "Parvovirus B19", "Herpes simplex virus"],
    answer: 0,
    explanation: "High-risk HPV types, particularly 16 and 18, are strongly associated with cervical cancer."
},

{
    question: "Which human herpesvirus causes infectious mononucleosis?",
    options: ["HSV-1", "Epstein-Barr virus", "Varicella-zoster virus", "Cytomegalovirus only"],
    answer: 1,
    explanation: "Epstein-Barr virus commonly causes infectious mononucleosis, characterized by fever, pharyngitis and lymphadenopathy."
},

{
    question: "Which virus causes chickenpox and can reactivate to cause shingles?",
    options: ["HSV-2", "Varicella-zoster virus", "Epstein-Barr virus", "Human papillomavirus"],
    answer: 1,
    explanation: "Varicella-zoster virus causes primary varicella (chickenpox) and may reactivate later as herpes zoster (shingles)."
},

{
    question: "Which DNA virus is a major cause of hepatocellular carcinoma?",
    options: ["Hepatitis B virus", "Hepatitis A virus", "Rotavirus", "Norovirus"],
    answer: 0,
    explanation: "Chronic hepatitis B infection increases the risk of hepatocellular carcinoma, even sometimes without established cirrhosis."
},

{
    question: "Which characteristic is typical of Parvovirus B19?",
    options: ["Double-stranded DNA genome", "Single-stranded DNA genome", "Segmented RNA genome", "Double-stranded RNA genome"],
    answer: 1,
    explanation: "Parvovirus B19 is a small, non-enveloped virus with a single-stranded DNA genome."
},

{
    question: "Which disease is classically associated with human herpesvirus 6?",
    options: ["Roseola infantum", "Rabies", "Measles", "Mumps"],
    answer: 0,
    explanation: "Human herpesvirus 6 is a major cause of roseola infantum, which typically presents with high fever followed by a rash."
},

{
    question: "Which virus is associated with Burkitt lymphoma?",
    options: ["Epstein-Barr virus", "Rotavirus", "Influenza virus", "Rhinovirus"],
    answer: 0,
    explanation: "Epstein-Barr virus is associated with endemic Burkitt lymphoma and several other malignancies."
},

{
    question: "Which viral family includes herpes simplex viruses?",
    options: ["Herpesviridae", "Adenoviridae", "Picornaviridae", "Reoviridae"],
    answer: 0,
    explanation: "HSV-1 and HSV-2 belong to the Herpesviridae family, which contains enveloped double-stranded DNA viruses."
},

{
    question: "Which virus is associated with molluscum contagiosum?",
    options: ["Poxvirus", "Orthomyxovirus", "Retrovirus", "Calicivirus"],
    answer: 0,
    explanation: "Molluscum contagiosum is caused by a poxvirus and produces characteristic umbilicated skin papules."
},

{
    question: "Which virus is classically associated with erythema infectiosum (fifth disease)?",
    options: ["Parvovirus B19", "Epstein-Barr virus", "Cytomegalovirus", "Adenovirus"],
    answer: 0,
    explanation: "Parvovirus B19 causes erythema infectiosum, commonly presenting with a characteristic slapped-cheek rash in children."
},

{
    question: "Which virus causes measles?",
    options: ["Paramyxovirus", "Adenovirus", "Picornavirus", "Retrovirus"],
    answer: 0,
    explanation: "Measles virus belongs to the family Paramyxoviridae and causes a febrile illness with cough, coryza, conjunctivitis and rash."
},

{
    question: "Which virus is the most common cause of bronchiolitis in infants?",
    options: ["Respiratory syncytial virus", "Hepatitis B virus", "Rabies virus", "Epstein-Barr virus"],
    answer: 0,
    explanation: "Respiratory syncytial virus (RSV) is a leading cause of bronchiolitis and pneumonia in infants."
},

{
    question: "Which virus is transmitted mainly through the faecal-oral route and can cause paralytic poliomyelitis?",
    options: ["Poliovirus", "Influenza virus", "Rabies virus", "HIV"],
    answer: 0,
    explanation: "Poliovirus is transmitted primarily through the faecal-oral route and may invade the central nervous system, causing acute flaccid paralysis."
},

{
    question: "Which RNA virus is responsible for rabies?",
    options: ["Rhabdovirus", "Reovirus", "Coronavirus", "Calicivirus"],
    answer: 0,
    explanation: "Rabies virus belongs to the family Rhabdoviridae and has a characteristic bullet-shaped morphology."
},

{
    question: "Which virus is a major cause of the common cold?",
    options: ["Rhinovirus", "Hepatitis C virus", "Measles virus", "Yellow fever virus"],
    answer: 0,
    explanation: "Rhinoviruses, members of the Picornaviridae family, are the most common cause of the common cold."
},

{
    question: "Which virus causes mumps?",
    options: ["Mumps virus", "Rubella virus", "Rotavirus", "Parvovirus B19"],
    answer: 0,
    explanation: "Mumps virus is an enveloped RNA virus that commonly causes painful swelling of the parotid glands."
},

{
    question: "Which virus is associated with congenital cataracts, deafness and cardiac defects?",
    options: ["Rubella virus", "Norovirus", "Rhinovirus", "Rabies virus"],
    answer: 0,
    explanation: "Maternal rubella infection, particularly during early pregnancy, can cause congenital rubella syndrome."
},

{
    question: "Which virus is the major cause of severe viral gastroenteritis in young children worldwide?",
    options: ["Rotavirus", "Influenza virus", "Rabies virus", "HIV"],
    answer: 0,
    explanation: "Rotavirus is an important cause of severe diarrhoeal disease in infants and young children."
},

{
    question: "Which virus is associated with haemorrhagic fever and severe vascular leakage?",
    options: ["Dengue virus", "Rhinovirus", "Adenovirus", "Poliovirus"],
    answer: 0,
    explanation: "Severe dengue can cause plasma leakage, haemorrhage and shock."
},

{
    question: "Which RNA virus is transmitted by the bite of an infected Aedes mosquito and causes yellow fever?",
    options: ["Yellow fever virus", "Measles virus", "Rotavirus", "Respiratory syncytial virus"],
    answer: 0,
    explanation: "Yellow fever virus is a flavivirus transmitted by infected mosquitoes, including Aedes species."
},

{
    question: "Which hepatitis virus contains partially double-stranded circular DNA?",
    options: ["Hepatitis A virus", "Hepatitis B virus", "Hepatitis C virus", "Hepatitis E virus"],
    answer: 1,
    explanation: "Hepatitis B virus is a partially double-stranded circular DNA virus belonging to the Hepadnaviridae family."
},

{
    question: "Which hepatitis virus is most commonly associated with chronic infection following acute infection?",
    options: ["Hepatitis A virus", "Hepatitis C virus", "Hepatitis E virus", "Hepatitis A and E equally"],
    answer: 1,
    explanation: "Hepatitis C frequently progresses to chronic infection, which may lead to cirrhosis and hepatocellular carcinoma."
},

{
    question: "Which hepatitis virus is particularly associated with severe disease in pregnant women?",
    options: ["Hepatitis E virus", "Hepatitis A virus", "Hepatitis C virus", "Hepatitis D virus"],
    answer: 0,
    explanation: "Hepatitis E infection can cause severe, sometimes fulminant hepatitis during pregnancy, particularly in the third trimester."
},

{
    question: "Which hepatitis virus requires hepatitis B virus for its replication?",
    options: ["Hepatitis A virus", "Hepatitis C virus", "Hepatitis D virus", "Hepatitis E virus"],
    answer: 2,
    explanation: "Hepatitis D virus is a defective RNA virus that requires hepatitis B surface antigen to form infectious particles."
},

{
    question: "Which hepatitis virus is primarily transmitted through the faecal-oral route?",
    options: ["Hepatitis A virus", "Hepatitis B virus", "Hepatitis C virus", "Hepatitis D virus"],
    answer: 0,
    explanation: "Hepatitis A is mainly transmitted through contaminated food and water via the faecal-oral route."
},

{
    question: "Which enzyme allows HIV to convert its RNA genome into DNA?",
    options: ["Integrase", "Reverse transcriptase", "Protease", "Neuraminidase"],
    answer: 1,
    explanation: "HIV reverse transcriptase synthesizes DNA from the viral RNA genome."
},

{
    question: "Which HIV protein is primarily responsible for attachment to the CD4 receptor?",
    options: ["gp120", "gp41", "p24", "Reverse transcriptase"],
    answer: 0,
    explanation: "HIV gp120 binds to the CD4 receptor and a co-receptor, facilitating viral entry into host cells."
},

{
    question: "Which HIV enzyme integrates viral DNA into the host cell genome?",
    options: ["Protease", "Integrase", "Neuraminidase", "RNA polymerase"],
    answer: 1,
    explanation: "HIV integrase inserts viral DNA into the host cell chromosome, establishing a provirus."
},

{
    question: "Which cells are the principal targets of HIV infection?",
    options: ["CD4-positive T lymphocytes", "Red blood cells", "Platelets", "Mature neutrophils only"],
    answer: 0,
    explanation: "HIV primarily infects CD4-positive T helper lymphocytes, progressively weakening cell-mediated immunity."
},

{
    question: "Which laboratory test is commonly used to monitor immune function in people living with HIV?",
    options: ["CD4 T-cell count", "Serum sodium", "Haemoglobin electrophoresis", "Blood grouping"],
    answer: 0,
    explanation: "The CD4 T-cell count helps assess immune status and the risk of opportunistic infections in people living with HIV."
},

{
    question: "Which antiviral drug is commonly used to treat herpes simplex virus infections?",
    options: ["Acyclovir", "Oseltamivir", "Ribavirin", "Zidovudine"],
    answer: 0,
    explanation: "Acyclovir inhibits viral DNA polymerase and is commonly used to treat HSV infections."
},

{
    question: "Which antiviral drug is used for the treatment of influenza A and B?",
    options: ["Oseltamivir", "Acyclovir", "Tenofovir", "Ganciclovir"],
    answer: 0,
    explanation: "Oseltamivir is a neuraminidase inhibitor that reduces the release of newly formed influenza virions."
},

{
    question: "Which vaccine is routinely used to prevent infection with human papillomavirus?",
    options: ["HPV vaccine", "BCG vaccine", "OPV", "MMR vaccine"],
    answer: 0,
    explanation: "HPV vaccines protect against important high-risk HPV types associated with cervical and other cancers."
},

{
    question: "Which laboratory method detects viral genetic material by amplifying specific nucleic acid sequences?",
    options: ["PCR", "Gram staining", "Coagulase test", "Widal test"],
    answer: 0,
    explanation: "Polymerase chain reaction (PCR) amplifies specific DNA sequences. Reverse transcription PCR is used when the target is RNA."
},

{
    question: "Which vaccine provides protection against measles, mumps and rubella?",
    options: ["MMR vaccine", "Hepatitis B vaccine", "OPV", "Varicella vaccine"],
    answer: 0,
    explanation: "The MMR vaccine is a combined live attenuated vaccine that protects against measles, mumps and rubella."
}






];
