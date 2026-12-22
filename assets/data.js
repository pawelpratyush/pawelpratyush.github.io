/* =====================================================================
   SITE DATA — edit this file to update News, Publications and Talks.
   Everything on the site is rendered from here; no build step needed.
   ===================================================================== */

const SITE = {
  name: "Pawel Pratyush",
  location: "Rochester, NY",
  email: "pp5291@rit.edu",
  email2: "pawel.pavi@gmail.com",   // secondary email (Contact page)
  phone: "+16693073832",           // Contact page; shown as +1 (669) 307-3832
  scholar: "https://scholar.google.com/citations?user=iyaxgQQAAAAJ&hl=en",
  orcid: "https://orcid.org/0000-0002-4210-1200",
  researchgate: "https://www.researchgate.net/profile/Pawel-Pratyush-2",
  github: "https://github.com/pawelpratyush",
  linkedin: "https://www.linkedin.com/in/pawel-pratyush-35624222a",
  cv: "cv.pdf",            // long CV: keep the PDF next to index.html with this name
  cvShort: "cv-short.pdf", // short CV: same folder. Set to "" to drop the popup and link straight to the long one
  photo: "images/profile.jpg" // drop your photo here; initials are shown until then
};

/* ---------------------------------------------------------------------
   NEWS — newest first.
   date:  "YYYY-MM" (shown as "Mon YYYY") or "YYYY" when the month is unknown
   type:  publication | talk | award | grant | milestone | service | teaching | feature
   --------------------------------------------------------------------- */
const NEWS = [
  { date: "2026-12", type: "milestone",
    html: `Defended my <b>PhD proposal</b> at <b>RIT</b>: <i>Toward Effective and Reliable Adaptation of Protein LLMs for Residue-level Prediction</i>.` },
  { date: "2026-08", type: "publication",
    html: `Can a model built to <b>generate</b> proteins learn to <b>read</b> them one residue at a time? Our new bioRxiv preprint, <a href="https://doi.org/10.64898/2026.08.24.746791" target="_blank" rel="noopener">TaHL-PTM</a>, introduces <b>discriminatively guided fine-tuning</b> of generative protein LLMs, with robust prompting that yields stable site representations in token space, to pinpoint modification sites across six tasks.` },
  { date: "2026-08", type: "publication",
    html: `Submitted a book chapter to <b>Tools and Databases for Protein Bioinformatics</b> (Methods in Molecular Biology, Springer): a practical guide to PTM site prediction with <b>CaLMPhosKAN</b> and <b>LMCrot</b>.` },
  { date: "2026-07", type: "talk",
    html: `Can a model learn from what we already know about nearby residues, without fine-tuning the protein language model? In my <b>oral presentation</b> at <b>ISMB 2026</b>, I showed one way: keep the language model frozen, and let known modifications near a site adjust its features, position by position, through feature-wise linear modulation (FiLM).` },
  { date: "2026-07", type: "talk",
    html: `What happens when one token hides several amino acids with conflicting labels? Our <b>ISMB 2026</b> poster untangles this <b>label collision</b> in generative protein language models.` },
  { date: "2026", type: "award",
    html: `Received an <b>NSF Travel Fellowship</b>, awarded by ISCB through the National Science Foundation (NSF), for presenting at ISMB 2026.` },
  { date: "2026", type: "grant",
    html: `Awarded the <b>Empire AI Research Grant</b> (AI compute), New York State, as a major contributor, for doctoral research on a computationally efficient large language model for protein sequence representation.` },
  { date: "2026", type: "service",
    html: `Serving on the <b>Program Committee</b> for <b>AAAI 2027</b>.` },
  { date: "2026", type: "teaching",
    html: `Gave <b>guest lectures</b> in three RIT courses in Fall 2026: Natural Language Processing and Large Language Models I (PSYC 681), Foundations of Artificial Intelligence (IDAI 610), and Language Technology and Large Language Models (LING 351).` },
  { date: "2026", type: "teaching",
    html: `Served as a <b>Teaching Assistant</b> for Topics in Artificial Intelligence (Introduction to GenAI, CSCI 739) at RIT in Spring 2026.` },
  { date: "2025-08", type: "publication",
    html: `How do microbes survive extreme cold? Our bioRxiv preprint, <a href="https://doi.org/10.1101/2025.08.13.669380" target="_blank" rel="noopener">PLM-ICE</a>, uses a protein language model to find the <b>antifreeze and ice-nucleating proteins</b> that help them do it.` },
  { date: "2025-08", type: "teaching",
    html: `Started as a <b>Teaching Assistant</b> for Machine Learning (CSCI 605) in the Department of Computer Science at RIT.` },
  { date: "2025-07", type: "publication",
    html: `What does a protein actually do? Two new chapters in <i>Protein Function Prediction</i> (<b>Methods in Molecular Biology</b>) explore how <a href="https://doi.org/10.1007/978-1-0716-4662-5_3" target="_blank" rel="noopener">graph neural networks</a> and <a href="https://doi.org/10.1007/978-1-0716-4662-5_4" target="_blank" rel="noopener">multitask learning</a> help answer that.` },
  { date: "2025-07", type: "publication",
    html: `LLMs are changing how we study proteins, and we wrote <b>three chapters</b> on it for <i>Large Language Models (LLMs) in Protein Bioinformatics</i>: <a href="https://doi.org/10.1007/978-1-0716-4623-6_1" target="_blank" rel="noopener">a survey of protein language models</a>, <a href="https://doi.org/10.1007/978-1-0716-4623-6_15" target="_blank" rel="noopener">protein–protein interactions</a>, and my first-author chapter on <a href="https://doi.org/10.1007/978-1-0716-4623-6_19" target="_blank" rel="noopener">PTM site prediction</a>.` },
  { date: "2025", type: "service",
    html: `Serving on the <b>Program Committee</b> for <b>AAAI 2026</b>.` },
  { date: "2025-05", type: "publication",
    html: `Sequence tells only part of the story. <a href="https://doi.org/10.1093/bib/bbaf245" target="_blank" rel="noopener">PLM-DBPs</a>, now in <b>Briefings in Bioinformatics</b>, takes a <b>multimodal</b> approach to finding DNA-binding proteins in plants, adding <b>structure-aware</b> representations built from Foldseek 3Di structural tokens.` },
  { date: "2025-03", type: "publication",
    html: `Because of codon degeneracy, the coding DNA space contains at least as much information as the amino-acid space. My first-author paper <a href="https://doi.org/10.1093/bioinformatics/btaf124" target="_blank" rel="noopener">CaLMPhosKAN</a>, now in <b>Bioinformatics</b>, brings the two together with a wavelet-based Kolmogorov–Arnold network to predict phosphorylation sites. To our knowledge, it is the <b>first use of codon-aware embeddings</b> for residue-level prediction, backed by a reverse-translation and verification protocol that matches each codon sequence one-to-one with its amino-acid sequence.` },
  { date: "2025-01", type: "talk",
    html: `What can codons reveal about phosphorylation? Gave an <b>oral presentation</b> at the <b>AMS Joint Mathematics Meetings 2025</b> in Seattle on using codon-aware embeddings to find out.` },
  { date: "2025-01", type: "talk",
    html: `How about plants? <a href="https://meetings.ams.org/math/jmm2025/meetingapp.cgi/Paper/45755" target="_blank" rel="noopener">LMArabiPhos</a>, also an <b>oral presentation</b> at the <b>AMS Joint Mathematics Meetings 2025</b>, uses protein language model embeddings to predict phosphorylation sites in <i>Arabidopsis thaliana</i>.` },
  { date: "2024-11", type: "publication",
    html: `Two first-author chapters in <b>Methods in Molecular Biology</b>: <a href="https://doi.org/10.1007/978-1-0716-4196-5_16" target="_blank" rel="noopener">LMPTMSite</a>, which brings PTM site prediction based on protein language model representations into one platform, and a look at <a href="https://doi.org/10.1007/978-1-0716-4213-9_8" target="_blank" rel="noopener">predicting PTMs within protein supersecondary structures</a>.` },
  { date: "2024", type: "talk",
    html: `Gave a <b>Research-in-Ring talk</b> at RIT on how large language models turn protein sequences into representations that work across many downstream tasks.` },
  { date: "2024-08", type: "milestone",
    html: `Started my <b>PhD in Computing and Information Sciences</b> at the <b>Rochester Institute of Technology</b>, joining the Bioinformatics and Data Science Lab with Dr. Dukka KC.` },
  { date: "2024-08", type: "milestone",
    html: `Graduated with an <b>MS in Computer Science</b> from <b>Michigan Tech</b> (GPA 4.0/4.0).` },
  { date: "2024-07", type: "talk",
    html: `Two posters at <b>ISMB 2024</b> in Montréal: one opening up what a model sees around a <b>crotonylation</b> site, the other asking whether several protein language models are better than one for <b>O-GlcNAc</b> sites.` },
  { date: "2024-05", type: "feature",
    html: `<b>Michigan Tech's Computing News Blog</b> <a href="https://blogs.mtu.edu/computing/2024/05/02/paper-by-cs-grad-student-pawel-pratyush-published-in-bioinformatics-journal/" target="_blank" rel="noopener">featured my LMCrot paper</a> after its publication in <b>Bioinformatics</b>.` },
  { date: "2024", type: "teaching",
    html: `Served as a <b>Teaching Assistant</b> for Advanced Data Mining (CS 5831) at Michigan Tech in Spring 2024.` },
  { date: "2024-04", type: "publication",
    html: `How should a protein language model represent a single site? My first-author paper <a href="https://doi.org/10.1093/bioinformatics/btae290" target="_blank" rel="noopener">LMCrot</a>, now in <b>Bioinformatics</b>, predicts crotonylation sites with a <b>window-level embedding strategy that retains global context</b>, applicable to any residue-level task. It is also <b>interpretable</b>: attention weights and SHAP values reveal what drives its predictions.` },
  { date: "2023-12", type: "milestone",
    html: `Passed my <b>qualifying exam</b> at <b>Michigan Tech</b>.` },
  { date: "2023-11", type: "publication",
    html: `Are multiple protein language models better than one? For O-GlcNAc sites, mostly yes. <a href="https://doi.org/10.3390/ijms242116000" target="_blank" rel="noopener">Our study</a> in the <b>International Journal of Molecular Sciences</b> combines the decisions of Ankh, ESM-2 and ProtT5. To our knowledge, it is the <b>first to show the benefits of ensembling multiple protein language models</b> for PTM site prediction.` },
  { date: "2023-10", type: "talk",
    html: `Presented a poster at <a href="https://www.mtu.edu/icc/events/computing-mtu-showcase/showcase-ai/ai-poster-session/" target="_blank" rel="noopener"><b>Showcase [AI]</b></a> at Michigan Tech on PTM site prediction with an explainable protein language model.` },
  { date: "2023-07", type: "talk",
    html: `First ISMB talk! Gave an <b>oral presentation</b> at <b>ISMB 2023</b> in Lyon, France, on combining local and global context to find S-nitrosylation sites.` },
  { date: "2023-07", type: "publication",
    html: `Zoom in, then zoom out. <a href="https://doi.org/10.1021/acs.jproteome.2c00667" target="_blank" rel="noopener">LMPhosSite</a>, now in the <b>Journal of Proteome Research</b>, pairs the sequence right around a site with a language model's view of the whole protein to predict phosphorylation.` },
  { date: "2023", type: "teaching",
    html: `Taught at Michigan Tech as <b>Lab Instructor</b> for Data Science (UN 5550) in Spring 2023 and <b>Teaching Assistant</b> for Discrete Structures (CS 2311) in Fall 2023.` },
  { date: "2023", type: "service",
    html: `Co-founded the <b>Bioinformatics and Computational Biology Club (BCBC)</b> at Michigan Tech and served as Treasurer (2023–2024).` },
  { date: "2023-02", type: "publication",
    html: `My first journal paper as lead author is out! <a href="https://doi.org/10.1186/s12859-023-05164-9" target="_blank" rel="noopener">pLMSNOSite</a> in <b>BMC Bioinformatics</b> fuses locally learned, supervised static embeddings with global contextualized embeddings from a protein language model to find S-nitrosylation sites.` },
  { date: "2022-10", type: "publication",
    html: `Where it all started: <a href="https://doi.org/10.1038/s41598-022-21366-2" target="_blank" rel="noopener">LMSuccSite</a>, now in <b>Scientific Reports</b>, is arguably one of the <b>first uses of protein language models for residue-level prediction</b>, and to our knowledge the first for PTM sites, starting with succinylation.` },
  { date: "2022-10", type: "talk",
    html: `Presented a poster at the <a href="https://www.mtu.edu/icc/events/computing-mtu-showcase/fall-2022/" target="_blank" rel="noopener"><b>Computing[MTU] Showcase</b></a> at Michigan Tech on PTM site prediction using protein language model embeddings.` },
  { date: "2022-07", type: "publication",
    html: `Where will the next taxi be needed? <a href="https://doi.org/10.4218/etrij.2021-0123" target="_blank" rel="noopener">Our paper</a> in the <b>ETRI Journal</b> introduces the <b>combined covariates model (CCM)</b>, which forecasts demand across space and time by bringing together past demand, neighborhood influence, sociodemographics and points of interest. It outperformed the models that used only some of these covariates.` },
  { date: "2022-07", type: "talk",
    html: `My first ISMB poster! Co-authored work at <b>ISMB 2022</b> in Madison, WI, on using protein language models to spot succinylation sites.` },
  { date: "2022-06", type: "milestone",
    html: `Joined the <b>KC Lab</b> at Michigan Tech as a Research Assistant.` },
  { date: "2022-02", type: "feature",
    html: `Competed in the <b>ICPC North Central regional programming contest</b>, <a href="https://blogs.mtu.edu/computing/2022/02/28/in-icpc-programming-competition-mtu-students-place-10th/" target="_blank" rel="noopener">featured on Michigan Tech's Computing News Blog</a>.` },
  { date: "2022", type: "teaching",
    html: `Served as a <b>Teaching Assistant</b> for System Programming (CS 3411) at Michigan Tech in Spring 2022.` },
  { date: "2022-01", type: "milestone",
    html: `Started a fully funded <b>MS in Computer Science</b> at <b>Michigan Technological University</b>.` },
  { date: "2021-04", type: "milestone",
    html: `Graduated with a <b>BTech in Computer Science and Engineering</b> from <b>NIT Bhopal</b>.` }
];

/* ---------------------------------------------------------------------
   PUBLICATIONS — grouped by year on the page; newest first.
   Use **double asterisks** around your own name to bold it.
   Optional links: doi, pdf, code
   type "preprint" is listed on the page but not counted in the home page totals.
   --------------------------------------------------------------------- */
const PUBLICATIONS = [
  { year: 2026, type: "preprint",
    title: "TaHL-PTM: Post-Translational Modification Prediction in Proteins via Target-Hooked Discriminative Fine-Tuning of Decoder-only Protein Language Models",
    authors: "Prasain B., **Pratyush P.**, Schulze S., KC D.B.",
    venue: "bioRxiv preprint", doi: "10.64898/2026.08.24.746791", review: true,
    fig: { src: "images/papers/tahl-ptm-full.webp", w: 3071, h: 837, alt: "Left: training framework of TaHL-PTM, with prompt formulation, low-rank adaptation of a causal protein language model, a discriminative classification head and a site-directed loss. Right: prompt formulations, contrasting standard BPE tokenization, where the target site is merged into a multi-residue token, with motif-centered and target-hooked prompts that use boundary markers", note: "Figs. 1 and 2 of the preprint, CC BY-NC-ND 4.0", cap: "Left: training framework. Right: BPE, motif-centered and target-hooked prompt tokenization.", home: "images/papers/tahl-ptm.webp" },
    key: "Discriminatively guided fine-tuning of generative protein language models for general PTM prediction, with robust prompting that yields stable site representations in token space.",
    blurb: "Fine-tunes decoder-only, generative protein language models to classify individual residues, across six modification tasks." },
  { year: 2026, type: "chapter",
    title: "PTM Prediction in Proteins with CaLMPhosKAN and LMCrot: Multi-Source Representation Fusion and Extended Context from Protein Embeddings",
    authors: "**Pratyush P.**, Prasain B., Chaudhari M., Soleimanpour M., KC D.B.",
    venue: "Tools and Databases for Protein Bioinformatics, Methods in Molecular Biology (forthcoming)",
    blurb: "A practical guide to predicting PTM sites with CaLMPhosKAN and LMCrot, which fuse representations from multiple sources and extend context with protein embeddings." },
  { year: 2025, type: "preprint",
    title: "PLM-ICE: A Protein Language Model-Based Approach for Prediction of Ice-Nucleating and Antifreeze Proteins",
    authors: "Ullah F., **Pratyush P.**, KC D.B., Techtmann S.",
    venue: "bioRxiv preprint", doi: "10.1101/2025.08.13.669380", review: true,
    blurb: "Uses a protein language model to find the antifreeze and ice-nucleating proteins that help microbes survive extreme cold." },
  { year: 2025, type: "journal",
    title: "PLM-DBPs: enhancing plant DNA-binding protein prediction by integrating sequence-based and structure-aware protein language models",
    authors: "Pokharel S., Barasa K., **Pratyush P.**, KC D.B.",
    venue: "Briefings in Bioinformatics, Vol. 26, Issue 3", doi: "10.1093/bib/bbaf245",
    blurb: "A multimodal approach to predicting DNA-binding proteins in plants. It fuses a sequence-based protein language model (ProtT5) with a structure-aware one (SaProt) that reads 3Di structural tokens, derived from 3D structures with Foldseek or predicted from sequence with ProstT5.",
    fig: { src: "images/papers/plm-dbps-full.webp", w: 2801, h: 800, alt: "Left: PLM-DBPs workflow, where sequence-based and structure-aware predictions are combined by score-level fusion. Centre: converting a sequence to 3Di tokens, either predicted by ProstT5 or derived from the 3D structure with Foldseek. Right: UMAP projections of raw and learned ProtT5 and SaProt representations, separating DNA-binding from non-DNA-binding proteins", note: "Figs. 1, 3 and 5 of the paper, CC BY 4.0", cap: "Left: workflow. Centre: 3Di tokens via ProstT5 or Foldseek. Right: UMAP of raw vs. learned features.", home: "images/papers/plm-dbps.webp" },
    code: "https://github.com/suresh-pokharel/PLM-DBPs" },
  { year: 2025, type: "journal",
    title: "CaLMPhosKAN: Prediction of General Phosphorylation Sites in Proteins via Fusion of Codon-Aware Embeddings with Amino Acid-Aware Embeddings and Wavelet-based Kolmogorov–Arnold Network",
    authors: "**Pratyush P.**, Carrier C., Pokharel S., Ismail H., Chaudhari M., KC D.B.",
    venue: "Bioinformatics, Vol. 41, Issue 4", doi: "10.1093/bioinformatics/btaf124",
    key: "To our knowledge, the first use of codon-aware embeddings for residue-level prediction, with a reverse-translation and verification protocol that guarantees one-to-one correspondence between codon and amino-acid sequences.",
    blurb: "Fuses codon-aware and amino-acid-aware embeddings with a wavelet-based Kolmogorov–Arnold Network to predict phosphorylation sites.",
    fig: { src: "images/papers/calmphoskan-full.webp", w: 3420, h: 932, alt: "Left: dataset preparation, reverse-translating protein sequences to their coding DNA through UniProt–RefSeq mapping and Needleman–Wunsch verification, and the surjective codon-to-amino-acid mapping. Right: architecture of CaLMPhosKAN", note: "Fig. 1 of the paper, CC BY 4.0", cap: "Left: reverse translation of proteins to coding DNA. Right: architecture.", home: "images/papers/calmphoskan.webp" },
    code: "https://github.com/KCLabMTU/CaLMPhosKAN" },
  { year: 2025, type: "chapter",
    title: "Large Language Model (LLM)-Based Advances in Prediction of Post-translational Modification Sites in Proteins",
    authors: "**Pratyush P.**, Pokharel S., Schulze S., Bramer L., Newman R.H., KC D.B.",
    venue: "Methods in Molecular Biology, vol. 2941", doi: "10.1007/978-1-0716-4623-6_19",
    blurb: "Maps how protein language models are used to predict PTM sites, from feature extraction and fine-tuning to multimodal, interpretable and graph-based methods.",
    fig: { src: "images/papers/chapter-ptm-trends.webp", w: 1663, h: 905, alt: "Flowchart of trends in PTM site prediction with language models, from feature extraction and fine-tuning to multimodal, interpretable and graph-based methods", note: "Fig. 1 of the chapter, © Springer Nature" } },
  { year: 2025, type: "chapter",
    title: "A Survey of Pretrained Protein Language Models",
    authors: "Pokharel S., **Pratyush P.**, Chaudhari M., Heinzinger M., Caragea D., Saigo H., KC D.B.",
    venue: "Methods in Molecular Biology, vol. 2941", doi: "10.1007/978-1-0716-4623-6_1",
    blurb: "Reviews protein language models by architecture (encoder-only, encoder–decoder and decoder-only) and how they are applied.",
    fig: { src: "images/papers/chapter-plm-survey.webp", w: 1663, h: 1045, alt: "Protein language models grouped into encoder-only, encoder–decoder and decoder-only architectures", note: "Fig. 1 of the chapter, © Springer Nature" } },
  { year: 2025, type: "chapter",
    title: "Large Context, Deeper Insights: Harnessing Large Language Models for Advancing Protein–Protein Interaction Analysis",
    authors: "U K., Zhang S., Pokharel S., **Pratyush P.**, et al.",
    venue: "Methods in Molecular Biology, vol. 2941", doi: "10.1007/978-1-0716-4623-6_15" },
  { year: 2025, type: "chapter",
    title: "Graph Neural Network-Based Approaches for Protein Function Prediction",
    authors: "Chaudhari M., Bahmani S., **Pratyush P.**, Garrett S., Thapa N.J., KC D.B.",
    venue: "Methods in Molecular Biology, vol. 2947", doi: "10.1007/978-1-0716-4662-5_3" },
  { year: 2025, type: "chapter",
    title: "Multitask Learning-Based Approaches for Protein Function Prediction",
    authors: "Bahmani S., Chaudhari M., Carrier C., Garrett S., **Pratyush P.**, KC D.B.",
    venue: "Methods in Molecular Biology, vol. 2947", doi: "10.1007/978-1-0716-4662-5_4" },
  { year: 2025, type: "chapter",
    title: "Advances in Prediction of Post-Translational Modification Sites Known to Localize in Protein Supersecondary Structures",
    authors: "**Pratyush P.**, KC D.B.",
    venue: "Protein Supersecondary Structures, Methods in Molecular Biology, vol. 2870", doi: "10.1007/978-1-0716-4213-9_8" },
  { year: 2024, type: "journal",
    title: "LMCrot: An enhanced protein crotonylation site predictor by leveraging an interpretable window-level embedding from a transformer-based protein language model",
    authors: "**Pratyush P.**, Bahmani S., Pokharel S., Ismail H., KC D.B.",
    venue: "Bioinformatics, Vol. 40, Issue 5", doi: "10.1093/bioinformatics/btae290",
    key: "A window-level embedding strategy, known as Full-Sequence Window Embeddings (FSWE), that keeps global protein context and applies to any residue- or peptide-level task. It has since been adopted beyond PTMs, for example in peptide turnover prediction",
    keyRef: ["Ishino et al., BMC Genomics, 2026", "10.1186/s12864-026-12558-5"],
    blurb: "Predicts crotonylation sites by fusing window-level protein language model embeddings, computed over the full-length sequence, with two local representations. Interpreted using attention weights and SHAP values.",
    fig: { src: "images/papers/lmcrot-full.webp", w: 2957, h: 798, alt: "Left: architecture of LMCrot, three base models feeding a meta-classifier. Right: heatmap of average attention weights for each token position, and the 3D structure showing the site of interest and region R1", note: "Figs. 1 and 5 of the paper, CC BY 4.0", cap: "Left: architecture. Right: attention heatmap and 3D structure around the site.", home: "images/papers/lmcrot.webp" },
    code: "https://github.com/KCLabMTU/LMCrot" },
  { year: 2024, type: "chapter",
    title: "LMPTMSite: A Platform for PTM Site Prediction in Proteins Leveraging Transformer-Based Protein Language Models",
    authors: "**Pratyush P.**, Pokharel S., Bahmani S., Ismail H., KC D.B.",
    venue: "Prediction of Protein Secondary Structure, Methods in Molecular Biology, vol. 2867", doi: "10.1007/978-1-0716-4196-5_16",
    blurb: "Brings PTM site prediction based on protein language model representations into one platform." },
  { year: 2023, type: "journal",
    title: "pLMSNOSite: an ensemble-based approach for predicting protein S-nitrosylation sites by integrating supervised word embedding and embedding from pre-trained protein language model",
    authors: "**Pratyush P.**, Pokharel S., Saigo H., et al.",
    venue: "BMC Bioinformatics 24, 41", doi: "10.1186/s12859-023-05164-9",
    blurb: "Fuses locally learned, supervised static embeddings with global contextualized embeddings from a protein language model to find S-nitrosylation sites.",
    fig: { src: "images/papers/plmsnosite.webp", w: 1992, h: 1140, alt: "Left: extracting the contextualized ProtT5 embedding of the site of interest from the full sequence. Right: architecture of pLMSNOSite, a word embedding module and a protein language model module feeding a meta-classifier", note: "Figs. 1 and 2 of the paper, CC BY 4.0", cap: "Left: site embedding extraction. Right: architecture." },
    code: "https://github.com/KCLabMTU/pLMSNOSite" },
  { year: 2023, type: "journal",
    title: "Integrating Embeddings from Multiple Protein Language Models to Improve Protein O-GlcNAc Site Prediction",
    authors: "Pokharel S., **Pratyush P.**, Ismail H.D., Ma J., KC D.B.",
    venue: "International Journal of Molecular Sciences, 24(21), 16000", doi: "10.3390/ijms242116000",
    key: "To our knowledge, the first to show the benefits of ensembling multiple protein language models for PTM site prediction.",
    blurb: "Combines the decisions of Ankh, ESM-2 and ProtT5 to predict O-GlcNAc sites.",
    fig: { src: "images/papers/lm-oglcnac-site.webp", w: 3082, h: 940, alt: "Left: extracting the per-residue embedding of the site of interest from a protein language model run on the full sequence. Right: model architecture, with Ankh, ESM-2 and ProtT5 classifiers combined by majority vote", note: "Figs. 2 and 4 of the paper, CC BY 4.0", cap: "Left: site embedding extraction. Right: majority vote of three protein language models." } },
  { year: 2023, type: "journal",
    title: "LMPhosSite: A Deep Learning-Based Approach for General Protein Phosphorylation Site Prediction Using Embeddings from the Local Window Sequence and Pretrained Protein Language Model",
    authors: "Pakhrin S., Pokharel S., **Pratyush P.**, Chaudhari M., Ismail H., KC D.B.",
    venue: "Journal of Proteome Research 22 (8), 2548–2557", doi: "10.1021/acs.jproteome.2c00667" },
  { year: 2022, type: "journal",
    title: "Improving protein succinylation sites prediction using embeddings from protein language model",
    authors: "Pokharel S., **Pratyush P.**, Heinzinger M., et al.",
    venue: "Scientific Reports 12, 16933", doi: "10.1038/s41598-022-21366-2",
    key: "Arguably one of the first uses of protein language models for residue-level prediction, and to our knowledge the first for PTM site prediction.",
    blurb: "Brings protein language model embeddings to the prediction of succinylation sites.",
    fig: { src: "images/papers/lmsuccsite-full.webp", w: 4288, h: 1453, alt: "LMSuccSite architecture (left and centre) and t-SNE plots of the learned embeddings before and after training, separating succinylated from non-succinylated sites (right)", note: "Figs. 1–3 and 5 of the paper, CC BY 4.0", cap: "Left: architecture. Right: t-SNE of features before and after training.", home: "images/papers/lmsuccsite.webp" },
    code: "https://github.com/KCLabMTU/LMSuccSite" },
  { year: 2022, type: "journal",
    title: "Taxi-demand forecasting using dynamic spatiotemporal analysis",
    authors: "Gangrade A., **Pratyush P.**, Hajela G.",
    venue: "ETRI Journal 44, 624–640", doi: "10.4218/etrij.2021-0123",
    blurb: "Forecasts taxi demand across the community areas of Chicago from trip records, demographics and points of interest.",
    fig: { src: "images/papers/taxi-demand.webp", w: 1800, h: 828, alt: "Hotspot maps of sociodemographic parameters across the community areas of Chicago", note: "Fig. 5 of the paper, ETRI Journal" } },
  { year: 2021, type: "preprint",
    title: "Nirikshak: A Clustering Based Autonomous API Testing Framework",
    authors: "Mahalwal Y., **Pratyush P.**, Poonia Y.",
    venue: "arXiv preprint, arXiv:2112.08315", doi: "10.48550/arXiv.2112.08315",
    blurb: "Generates and runs REST API tests on its own, then clusters the logs to show where an API fails.",
    fig: { src: "images/papers/nirikshak.webp", w: 1249, h: 862, alt: "Flow of the Nirikshak testing tool, from API description to report", note: "Fig. 3.2 of the paper, CC BY-NC-ND 4.0" },
    code: "https://github.com/yashmahalwal/nirikshak" },
  { year: 2021, type: "preprint",
    title: "Automation Of Transiting Exoplanet Detection, Identification and Habitability Assessment Using Machine Learning Approaches",
    authors: "**Pratyush P.**, Gangrade A.",
    venue: "arXiv preprint, arXiv:2112.03298", doi: "10.48550/arXiv.2112.03298",
    blurb: "Detects exoplanets from stellar light curves with stacked gradient-boosted trees, then identifies candidates and assesses their habitability.",
    fig: { src: "images/papers/exoplanet.webp", w: 1800, h: 700, alt: "Stacked gradient-boosting architecture for exoplanet detection", note: "Fig. 13 of the paper, CC BY 4.0" } }
];

/* ---------------------------------------------------------------------
   PRESENTATIONS & TALKS
   kind: oral | poster | talk
   url:  optional link to the abstract; makes the title clickable
   --------------------------------------------------------------------- */
const TALKS = [
  { year: 2026, kind: "oral",
    title: "Learning Protein Post-Translational Modification Sites Prediction via Spatially-Aware Local Conditioning of Embeddings on Proximal Evidences",
    authors: "**Pratyush P.**, Prasain B., Chaudhari M., KC D.B.",
    venue: "34th Conference on Intelligent Systems for Molecular Biology (ISMB 2026)" },
  { year: 2026, kind: "poster",
    title: "Improving Protein Post-Translational Modification Prediction with Label Collision Resolution and Discriminative Fine-Tuning of Generative Protein Language Model",
    authors: "Prasain B., **Pratyush P.**, Schulze S., KC D.B.",
    venue: "34th Conference on Intelligent Systems for Molecular Biology (ISMB 2026)" },
  { year: 2025, kind: "oral",
    title: "Predicting Protein Phosphorylation Sites using Codon-Aware Embeddings",
    authors: "**Pratyush P.**, Chaudhari M., Carrier C., Ismail H., KC D.B.",
    venue: "AMS Joint Mathematics Meetings (JMM 2025)" },
  { year: 2025, kind: "oral",
    title: "LMArabiPhos: Prediction of Phosphorylation Sites in Arabidopsis thaliana using Embeddings from a Pre-trained Protein Language Model",
    authors: "Chaudhari M., **Pratyush P.**, KC D.B.",
    venue: "AMS Joint Mathematics Meetings (JMM 2025)",
    url: "https://meetings.ams.org/math/jmm2025/meetingapp.cgi/Paper/45755" },
  { year: 2024, kind: "poster",
    title: "Improving Crotonylation Modification Site Prediction in Proteins using an Interpretable Window-level Embedding from a Protein Language Model",
    authors: "**Pratyush P.**, Bahmani S., Pokharel S., KC D.B.",
    venue: "32nd Conference on Intelligent Systems for Molecular Biology (ISMB 2024)" },
  { year: 2024, kind: "poster",
    title: "Integrating Embeddings from Multiple Protein Language Models to Improve Protein O-GlcNAc Site Prediction",
    authors: "Pokharel S., **Pratyush P.**, Ma J., KC D.B.",
    venue: "32nd Conference on Intelligent Systems for Molecular Biology (ISMB 2024)" },
  { year: 2024, kind: "talk",
    title: "Large Language Model-based Representation for Protein Downstream Tasks",
    authors: "**Pratyush P.**",
    venue: "Research-in-Ring (RIR) Talk, Golisano College of Computing and Information Sciences, RIT" },
  { year: 2023, kind: "oral",
    title: "Predicting S-nitrosylation Sites in Proteins by Combining Local Context and Global Context via Protein Language Models",
    authors: "**Pratyush P.**, Pokharel S., KC D.B.",
    venue: "31st Conference on Intelligent Systems for Molecular Biology (ISMB 2023)" },
  { year: 2022, kind: "poster",
    title: "Predicting Protein Succinylation Sites using Features Extracted from Protein Language Models",
    authors: "Pokharel S., **Pratyush P.**, Heinzinger M., KC D.B.",
    venue: "30th Conference on Intelligent Systems for Molecular Biology (ISMB 2022)" }
];

/* ---------------------------------------------------------------------
   FEATURED: "Selected publications" on the About page, matched by DOI.
   The first SELECTED_SHOWN are shown in full; the next three fade out behind the "See more" band.
   name: optional, for papers whose title does not start with the tool's name.
   --------------------------------------------------------------------- */
const SELECTED_SHOWN = 3;
const FEATURED = [
  { doi: "10.64898/2026.08.24.746791" },
  { doi: "10.1093/bioinformatics/btaf124" },
  { doi: "10.1093/bioinformatics/btae290" },
  { doi: "10.1093/bib/bbaf245" },
  { doi: "10.1186/s12859-023-05164-9" },
  { doi: "10.1038/s41598-022-21366-2", name: "LMSuccSite" },
  { doi: "10.3390/ijms242116000", name: "LM-OGlcNAc-Site" },
  { doi: "10.1101/2025.08.13.669380" }
];

/* ---------------------------------------------------------------------
   TASKS: the task map on the Research page.
   status: "done"     = published tool (solid tile)
           "progress" = working on it now (tinted tile)
           "next"     = interested (dashed tile, right-hand column)
   links:  [label, DOI] pairs: the tools, or the chapters that discuss the task.
   To move a task across the map, change its status and links.
   --------------------------------------------------------------------- */
const CH = {
  mtl: ["Multitask chapter", "10.1007/978-1-0716-4662-5_4"],
  gnn: ["GNN chapter", "10.1007/978-1-0716-4662-5_3"],
  ppi: ["PPI chapter", "10.1007/978-1-0716-4623-6_15"],
  sss: ["Supersecondary chapter", "10.1007/978-1-0716-4213-9_8"]
};
const TASKS = [
  { level: "Residue level", unit: "one prediction per amino acid", glyph: "residue", tasks: [
    { name: "Phosphorylation sites", status: "done", links: [["CaLMPhosKAN", "10.1093/bioinformatics/btaf124"], ["LMPhosSite", "10.1021/acs.jproteome.2c00667"]] },
    { name: "Crotonylation sites", status: "done", links: [["LMCrot", "10.1093/bioinformatics/btae290"]] },
    { name: "S-nitrosylation sites", status: "done", links: [["pLMSNOSite", "10.1186/s12859-023-05164-9"]] },
    { name: "Succinylation sites", status: "done", links: [["LMSuccSite", "10.1038/s41598-022-21366-2"]] },
    { name: "O-GlcNAc sites", status: "done", links: [["LM-OGlcNAc-Site", "10.3390/ijms242116000"]] },
    { name: "DNA- and RNA-binding residues", status: "next", links: [CH.mtl] },
    { name: "Protein\u2013protein binding sites", status: "next", links: [CH.ppi] },
    { name: "Metal-binding sites", status: "next", links: [CH.mtl] },
    { name: "Acetylation, ubiquitination and methylation sites", status: "next", links: [CH.sss] }
  ] },
  { level: "Protein level", unit: "one prediction per protein", glyph: "protein", tasks: [
    { name: "DNA-binding proteins", status: "done", links: [["PLM-DBPs", "10.1093/bib/bbaf245"]] },
    { name: "RNA-binding proteins", status: "progress", links: [] },
    { name: "Ice-binding proteins", status: "progress", links: [["PLM-ICE preprint", "10.1101/2025.08.13.669380"]] },
    { name: "Ice-nucleating proteins", status: "progress", links: [["PLM-ICE preprint", "10.1101/2025.08.13.669380"]] },
    { name: "Gene Ontology function", status: "next", links: [CH.gnn, CH.mtl] }
  ] },
  { level: "Interaction level", unit: "one prediction per protein pair", glyph: "pair",
    note: "Surveyed so far in two book chapters.", tasks: [
    { name: "Protein\u2013protein interactions", status: "next", links: [CH.ppi, CH.gnn] }
  ] }
];
