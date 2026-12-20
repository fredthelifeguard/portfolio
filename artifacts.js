/**
 * Portfolio artifacts.
 *
 * Add, remove, or reorder entries here — the page rebuilds from this array.
 * Required fields per entry: group, title, description, contribution, audience, value.
 * `group` must match one of the dropdown titles in ARTIFACT_GROUPS below.
 * Set `placeholder: true` to render the "To be populated" badge.
 */

/**
 * Dropdowns shown under "Selected work", in display order.
 * Set `open: true` on a dropdown to have it expanded when the page loads.
 */
window.ARTIFACT_GROUPS = [
  { title: "AIML 501", open: true },
  { title: "Past Classes" },
];

window.ARTIFACTS = [
  {
    group: "AIML 501",
    title: "Machine Learning Algorithm Types (Workshop 1.5)",
    description:
      "A one-page, textbook-style reference that sorts eleven widely used machine learning algorithms two ways: by how they learn (supervised or unsupervised) and by where they are used (tabular data, computer vision, natural language processing, and generative AI). The algorithms are grouped into five families that share a mechanism, each with a plain-language explanation and real-world examples.",
    contribution:
      "Technical capability made legible. Knowing which family of algorithm fits which kind of data is the first step in scoping any AI project, and explaining it in plain language is what lets non-technical stakeholders take part in that decision.",
    audience:
      "IT colleagues, faculty, and institutional decision-makers who need a working map of the algorithm landscape before weighing a vendor proposal or a project idea, and students meeting these terms for the first time.",
    value:
      "A single-page reference for matching a problem to an approach. Classic algorithms remain the usual first choice for spreadsheet-shaped institutional data, deep networks earn their cost on images and language, and generative models train on unlabeled data. Useful for keeping a project proportionate to the budget and the data actually on hand.",
    image: "algorithmtypes.png",
    imageWidth: 800,
    imageHeight: 1645,
    imageAlt: "One-page reference titled 'Machine Learning Algorithm Types.' A table lists eleven algorithms in five families (trees, lines and margins, pattern finders, deep networks, and generators), marking each as supervised or unsupervised and showing its application domains: tabular data, vision, NLP, and generative AI. Key terms, a section summary, and check-your-understanding questions surround the table.",
    link: "algorithmtypes.pdf",
    linkLabel: "View the reference sheet →",
  },
  {
    group: "AIML 501",
    title: "A Neural Network Is a Help Desk (Workshop 2.4)",
    description:
      "A fourteen-slide visual presentation that explains the six core components of a neural network (layers, neurons, weights, activation functions, loss functions, and optimization algorithms) through one running example: a help desk scoring how urgent a ticket is. It includes an architecture diagram tracing data from input to output, a worked weighted-sum calculation, and screenshots from my own TensorFlow Playground runs, three that failed and one that worked.",
    contribution:
      "Institutional fluency put to work as a teaching tool. Mapping each component onto a help desk role turns unfamiliar vocabulary into a system the audience already runs every day, and it is the same translation work that deploying AI for non-technical end-users requires.",
    audience:
      "IT staff, faculty, and institutional decision-makers who hear these terms in vendor pitches and want to know what they refer to, and students meeting neural networks for the first time.",
    value:
      "A plain-language model of how a neural network makes a prediction and improves on it: the structure predicts, the loss function grades, and the optimizer fixes the weights. The Playground runs show what each part contributes by showing what goes wrong without it, which is useful background for asking better questions about how a model was trained.",
    image: "neuralnetworkhelpdesk.png",
    imageWidth: 1280,
    imageHeight: 720,
    imageAlt: "Title slide of the presentation 'A Neural Network Is a Help Desk: Six components of a neural network, explained through a ticket queue,' with a diagram of a small neural network: three input nodes, two hidden layers of four nodes, and two output nodes.",
    link: "neuralnetworkhelpdesk.pdf",
    linkLabel: "View the presentation \u2192",
  },
  {
    group: "AIML 501",
    title: "Before the First Answer: What It Takes to Train a Large Language Model (Workshop 3.4)",
    description:
      "A one-page infographic that follows a large language model through the seven steps between a pile of text and a working chatbot: collecting the data, cleaning it, designing the network, pretraining, fine-tuning, safety testing, and deployment. Each step is drawn as a block sized by how much it consumes and tagged with what it spends: data, compute, energy, time, and people. The figures come from Meta, OpenAI, and outside researchers, and every estimate is marked as one.",
    contribution:
      "The humanities question put to a technical subject: what does this tool cost, and who pays for it? No technology is neutral, and most of this one's costs are spent before a user sees anything. The graphic counts people alongside chips and electricity, including the workers paid as little as $1.32 an hour to label harmful text, because people are the cost most accounts leave out.",
    audience:
      "Faculty, staff, and institutional decision-makers who use a chatbot every day and have never seen what stands behind one, and anyone weighing a vendor's claims about cost, energy use, or training data.",
    value:
      "A plain-language account of where the money, electricity, and labor in a large language model go. Pretraining is the largest step, chips cost more than staff and far more than electricity, practice runs cost more than the final training run, and the bill keeps growing after launch. Useful background for conversations about the environmental and labor footprint of AI, where the numbers are often missing.",
    image: "beforethefirstanswer.png",
    imageWidth: 1000,
    imageHeight: 1500,
    imageAlt: "Infographic titled 'Most of the cost is spent before the first answer.' Seven numbered blocks run down the page, one for each step in making a large language model: collect the data, clean and prepare, design the network, pretrain, fine-tune and align, test for safety, and deploy. The pretrain block is the tallest and darkest. It holds three large figures (39.3 million chip-hours, more than 16,000 AI chips, and 11,390 tons of CO2) and two bar charts of where the cost goes. The last block shows a chat window in which a user asks what to name a dog.",
    link: "beforethefirstanswer.pdf",
    linkLabel: "View the infographic \u2192",
  },
  {
    group: "AIML 501",
    title: "Lifting the Veil, Partway: Explainable AI (Workshop 4.4)",
    description:
      "A one-page infographic on explainable AI, the work of showing how a model reached an answer so people can check it, question it, and decide how far to trust it. It is laid out as a wedding invitation, because a wedding is a commitment made before everything is known. Five parts cover four reasons seeing inside a model is hard, the three parties who need an explanation (the builder, the user, and the person affected), and two ways to earn trust: checking from outside with validation and performance metrics, and looking inside with interpretability research from Anthropic, OpenAI, Google DeepMind, and Meta. One job-screening example runs through all three seats.",
    contribution:
      "The commitment to the people who depend on a system, applied to the question of trusting a model. What an explanation has to do depends on where someone sits. The engineer needs the cause, the organization needs proof the tool follows the rules it chose, and the applicant who was turned down needs a reason they can understand and contest. Those needs can clash, and the graphic keeps the third seat at the table.",
    audience:
      "Faculty, staff, and institutional decision-makers weighing whether to trust a model with decisions about people, skeptics included, and anyone who has been on the receiving end of an automated decision.",
    value:
      "A plain-language map of what can and cannot be known about why a model answered the way it did. Metrics show how often a model is wrong and interpretability shows part of why, and neither is enough alone. A model's own account of its reasoning is a claim to check, not a recording. Useful for asking a vendor what was validated, what can be explained, and who answers for the result.",
    image: "liftingtheveil.png",
    imageWidth: 1000,
    imageHeight: 1365,
    imageAlt: "Cover panel of the infographic, styled as a black wedding invitation with gold floral corners. It reads 'Explainable AI requests the honor of your presence at Lifting the veil, partway,' above a line drawing of an empty veil in fine white mesh with a gold beaded edge. Below it are the question 'Would you say I do before the veil came up?' and a short definition of explainable AI.",
    link: "liftingtheveil.pdf",
    linkLabel: "View the infographic \u2192",
  },
  {
    group: "AIML 501",
    title: "From Glass Box to Black Box: Choosing a Model You Can Explain (Workshop 5.4)",
    description:
      "A one-page decision matrix that compares seven widely used models on size, accuracy, speed, and whether they can tell you why: Random Forest and XGBoost for tabular data, MobileNetV2 and ResNet-50 for vision, DistilBERT and BERT-base for language, and a GPT-class model for generative AI. The rows run from the most transparent model to the most opaque and the shading darkens on the way down, so the layout makes the argument before any cell is read: as models grow, their reasons get harder to read. Three short rules above the table serve as the reading guide, and a final column names the job each model suits best.",
    contribution:
      "Engineering judgment about fit over power. The most capable model is not always the right one. Constraints vote first: if a model does not fit on the device, or the data cannot leave the building, it is out before accuracy is discussed. After that, risk sets the price of why. Nobody asks a photo sorter to explain itself, but the person whose loan was denied is owed a reason, and that decides which models are still on the table.",
    audience:
      "IT staff, faculty, and institutional decision-makers choosing a model or weighing a vendor's choice of one, and anyone who assumes the biggest model is the best one.",
    value:
      "A side-by-side reference for matching a model to a constraint and a level of risk. Small tree models still lead on spreadsheet data and can give a reason for each prediction. A shrunken language model keeps 97% of the original's ability while running 60% faster. A large generative model is the slowest and least explainable of the seven, and its own account of its reasoning is not evidence. Useful for asking what a task can tolerate in size, speed, and unexplained answers before asking which model scores highest.",
    image: "glassboxtoblackbox.png",
    imageWidth: 1000,
    imageHeight: 1286,
    imageAlt: "Infographic titled 'From Glass Box to Black Box.' Three numbered rules sit above a table: pick two, risk sets the price of why, and constraints vote first. The table has seven rows, one per model, running from Random Forest and XGBoost at the top through MobileNetV2, ResNet-50, DistilBERT, and BERT-base to a GPT-class model at the bottom. The row shading darkens from white to black on the way down. Columns give each model's size, accuracy, speed, explainability, and best use, with rows of dots rating speed and explainability. Labels mark the top of the table 'Glass box: logic you can read' and the bottom 'Black box: logic you can only probe.'",
    link: "glassboxtoblackbox.pdf",
    linkLabel: "View the decision matrix \u2192",
  },
  {
    group: "Past Classes",
    title: "AI/ML History Timeline (Workshop 1.5.1)",
    description:
      "Built a visual timeline tracking the development of artificial intelligence and machine learning from early symbolic systems through modern frontier models. Designed as both a personal learning artifact and a scannable reference for colleagues new to the field.",
    contribution:
      "Domain literacy. Understanding the historical lineage of AI/ML developments is a useful filter for separating genuine novelty from rebranded prior work when evaluating vendor claims.",
    audience:
      "IT colleagues, faculty, and institutional decision-makers who want orientation to the field without committing to a textbook. Useful in higher-ed conversations where stakeholders may not have a technical background.",
    value:
      "A reference resource for situating current AI developments in their historical context, especially helpful for explaining why a particular technology matters now versus five years ago.",
    image: "Timelinescreenshot.png",
    imageWidth: 2140,
    imageHeight: 912,
    imageAlt: "Screenshot of the AI/ML history timeline showing entries from 1950 through 1997, including the Turing Test, Dartmouth Workshop, and Deep Blue defeating Kasparov.",
    link: "https://www.tiki-toki.com/timeline/entry/2248215/AIML-Timeline/",
    linkLabel: "View the timeline \u2192",
  },
  {
    group: "Past Classes",
    title: "Machine Learning vs Deep Learning (Workshop 2.5)",
    description:
      "An informative, brief paper using real-world use cases to describe the differences between machine learning and deep learning.",
    contribution:
      "Demonstrates the ability to ground abstract knowledge in real-world examples and to make difficult concepts approachable for non-technical individuals.",
    audience:
      "Business leadership and other readers who would benefit from a stronger understanding of AI concepts.",
    value:
      "A written exploration of the distinction between classical machine learning and deep learning, framed around the engineering judgment that actually matters: matching the approach to the problem rather than defaulting to the more powerful tool. Uses spam filtering and computer vision as contrasting cases to show why 'more capable' and 'more appropriate' are different questions.",
    image: "mlvsdlinfographic.png",
    imageWidth: 600,
    imageHeight: 1499,
    imageAlt: "Infographic titled 'Machine Learning vs. Deep Learning Explained,' using a decision-tree format. A traditional programming section notes that a human writes the rules and no learning is involved, followed by side-by-side machine learning and deep learning columns posing questions that guide the reader toward the right approach for their problem.",
    link: "mlvsdl.pdf",
    linkLabel: "Read the paper \u2192",
  },
  {
    group: "Past Classes",
    title: "AI as a Learning Medium (Workshop 3.5)",
    description:
      "Used a conversational AI tutor to learn neural network fundamentals, then stepped back to evaluate the tool itself as a teaching medium: where the tutored, dialogic format genuinely aided understanding, and where it fell short of a lecture or a text. A reflection on AI-mediated learning from the inside.",
    contribution:
      "Pedagogical evaluation. Assessing where conversational AI succeeds and fails as a teaching tool, the meta-skill required to responsibly recommend or deploy AI tutors for faculty development and student learning, rather than simply consuming the output. Demonstrates judgment about the medium, not just familiarity with it.",
    audience:
      "Faculty, instructional designers, and committees weighing whether to bring AI tutoring tools onto campus. Useful for decision-makers who need someone able to critically assess AI as a learning medium before it reaches students, not just operate it.",
    value:
      "A firsthand, critical read on AI-mediated learning: what the format does well, where it misleads or oversimplifies, and what that implies for deploying these tools at an institution. The judgment that has to come before any responsible classroom recommendation.",
    image: "schoolai.png",
    imageWidth: 500,
    imageHeight: 176,
    imageAlt: "Screenshot of the SchoolAI tutoring session on neural network fundamentals.",
    link: "",  // SchoolAI session isn't publicly linkable; add a PDF export here to give this artifact an outbound link
  },
{
    group: "Past Classes",
    title: "AI Leadership & Governance Framework (Workshops 4.5 \u2192 6.5)",
    description:
      "A personal framework for leading AI adoption, built from a single foundational principle: AI is a contained tool, not a neutral one. Began in Workshop 4 as a governance framework with three operating practices; revised in Workshop 6 into a full leadership framework adding a mission statement, core values, measurable objectives, action plans, and evaluation mechanisms. The revision is deliberate: the framework's own evaluation section requires that it be versioned, revisited, and never silently out of date.",
    contribution:
      "AI governance and leadership judgment. Articulating not just whether a tool works but whether it should be adopted, where its data lives, and what bias it carries \u2014 then extending that judgment into a leadership posture: measurable objectives, a mentoring practice, and a feedback structure in which human colleagues remain the final check on AI-assisted conclusions.",
    audience:
      "IT and academic leadership, data governance stakeholders, and hiring committees looking for evidence that responsible-AI commitments can be made operational \u2014 vetted before deployment, evaluated on a schedule, and revised on the record.",
    value:
      "A clear, principled stance on AI adoption turned into operational practice: interrogate provenance, prefer infrastructure you control, and govern against a model's tendency to tell users what they want to hear. Version 2 demonstrates the framework doing what it prescribes \u2014 documented revision in response to evaluation.",
    banner: "containment.svg",
    bannerAlt: "Figure titled The Containment Spectrum, placing tools on an axis from tool-agnostic to bias-laden: a pencil at the agnostic end, a sword at the bias-laden end, an epee shown as bias contained by rule and guard, and artificial intelligence spanning the middle as a gradation rather than a point.",
    image: "frameworkpdf.png",
    imageWidth: 935,
    imageHeight: 750,
    imageAlt: "First page of the AI Leadership and Governance Framework PDF, showing the title, an orange divider rule, and the Introduction section establishing that AI is a contained tool rather than a neutral one.",
    link: "aileadershipframework.pdf",
    linkLabel: "Read the framework, v2 \u2192",
  },
  
];
