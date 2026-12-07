/**
 * AI portfolio artifacts.
 *
 * Add, remove, or reorder entries here. The page rebuilds from this array.
 * Required fields per entry: title, description, problem, approach, tools.
 * Optional: banner + bannerAlt (full-width figure), image + imageAlt (preview),
 * imageMaxWidth (for narrow previews such as phone screenshots), and either
 * link + linkLabel (one link) or links: [{ href, label }, ...] (several).
 *
 * After editing, bump the ?v= value on the script tags in index.html so
 * browsers fetch the new copy straight away.
 */

window.ARTIFACTS = [
  {
    title: "BoodleBox for Faculty: The Same Assignment, Told Twice",
    description:
      "The opening training session for a university's faculty on its new AI platform, built as a story instead of a feature tour. A 60-minute facilitator guide and a 14-slide deck follow one student's late-night assignment twice: first with AI used out of sight, then inside the platform, where her professor can see the work and teach from it. Delivered in August 2026 with a co-facilitator.",
    problem:
      "Faculty arrive anxious about AI and braced for a sales pitch. A list of features is forgotten within weeks, and naming the product too early turns a training session into an advertisement.",
    approach:
      "Three acts. The product is not named until minute 18, after the room has felt the problem and the three usual answers (ban it, ignore it, improvise alone) have each been shown to fail. The slides flip from dark to light at that moment. Live demos and a hands-on prompt follow, and the session ends on one small ask: pick one thing and try it this month.",
    tools:
      "BoodleBox, data storytelling (Knaflic, Storytelling with Data), session and facilitation design, live demonstration, FERPA-aware framing.",
    image: "boodlebox-session.png",
    imageWidth: 1784,
    imageHeight: 551,
    imageAlt: "Two slides from the session side by side. A dark slide asks 'What would this look like in the light?' A light slide answers 'FERPA-protected. Student work is never used to train AI.'",
    links: [
      { href: "boodlebox-facilitator-guide.pdf", label: "Read the facilitator guide →" },
      { href: "boodlebox-faculty-session-slides.pdf", label: "View the slides →" },
    ],
  },
  {
    title: "BoodleBox at Two Months: An Adoption Review",
    description:
      "A short analysis of how a university's faculty and staff were using its AI platform two months after everyone received a seat. It was written from the platform's own usage exports, for the people deciding what to change before the student rollout. In this public copy, department names are replaced with generic labels and per-person figures are left out.",
    problem:
      "Every faculty and staff member had a seat, but nobody knew how many were using it, who had stopped, or why.",
    approach:
      "Sorted 221 seats into regular users, people who tried it and stopped, and people who never logged in, then looked for what separated them. Usage was concentrated: 20 people sent 62% of all prompts. The strongest signal was neither department nor role but whether someone had uploaded their own documents: 22 of the 24 people with 50 or more uploads were still regular users, against 1 of the 29 with none. The review ends with three next steps, including a survey of non-adopters and a champion in each idle department.",
    tools:
      "BoodleBox admin console exports, usage analysis, data visualization, written recommendations.",
    image: "boodlebox-adoption.png",
    imageWidth: 1920,
    imageHeight: 920,
    imageAlt: "Bar chart of the share of people who are regular users, grouped by how many documents they have uploaded: 3% of those with none, 54% with one to nine, 76% with ten to forty-nine, and 92% with fifty or more.",
    link: "boodlebox-at-two-months.pdf",
    linkLabel: "Read the review →",
  },
  {
    title: "AI Help Desk Triage Assistant",
    description:
      "A working prototype of an AI assistant that takes first-line help desk questions for a university IT department. It answers from a redacted copy of the institution's knowledge base and asks a clarifying question before it assumes what the user needs.",
    problem:
      "Whether AI triage can take first-line questions off a small help desk's queue, and whether that can be done without handing live institutional data to a vendor.",
    approach:
      "Worked from observing real help desk requests through to a live prototype. The knowledge base was redacted and filled out with synthetic content instead of being connected to live data, which keeps the design FERPA-aware. It runs on a free-tier tool to show what is possible at no cost.",
    tools:
      "Chatbase, knowledge base curation and redaction, prompt design, design thinking, data governance.",
    image: "helpdesk-assistant.png",
    imageWidth: 1181,
    imageHeight: 440,
    imageAlt: "Screenshot of the help desk assistant's opening screen: the question 'How can I help you today?' above a text box that reads 'Ask me anything'.",
    link: "https://www.chatbase.co/NP0utbglTnwGv86Cgn5q6/help",
    linkLabel: "Open the live prototype →",
  },
  {
    title: "AI Leadership & Governance Framework",
    description:
      "A written framework for deciding whether an AI tool should be adopted at all, and on what terms. It starts from one principle, that AI is a contained tool and not a neutral one, and turns it into operating practices, measurable objectives, and a review schedule. The current version is a documented revision of the first.",
    problem:
      "IT is usually asked whether an AI tool works. The harder questions are where its data lives, what bias it carries, and who checks its output.",
    approach:
      "Three operating practices: interrogate where a tool and its data come from, prefer infrastructure the institution controls, and govern against a model's tendency to tell users what they want to hear. Version 2 adds a mission statement, core values, measurable objectives, action plans, and evaluation, with human colleagues as the final check on AI-assisted conclusions.",
    tools:
      "Policy writing, vendor and tool evaluation, data governance, risk assessment, versioned documentation.",
    banner: "containment.svg",
    bannerAlt: "Figure titled The Containment Spectrum, placing tools on an axis from tool-agnostic to bias-laden: a pencil at the agnostic end, a sword at the bias-laden end, an epee shown as bias contained by rule and guard, and artificial intelligence spanning the middle as a gradation rather than a point.",
    image: "frameworkpdf.png",
    imageWidth: 935,
    imageHeight: 750,
    imageAlt: "First page of the AI Leadership and Governance Framework PDF, showing the title, an orange divider rule, and the Introduction section establishing that AI is a contained tool rather than a neutral one.",
    link: "aileadershipframework.pdf",
    linkLabel: "Read the framework, v2 →",
  },
  {
    title: "Esports Lab Management System",
    description:
      "A locked-down, repeatable build for the gaming PCs in a university esports lab, written with Claude Code. Students sign in with their university accounts and land in a full-screen game launcher instead of the Windows desktop. Only the six approved titles run, administrators still get a normal desktop, and each machine is built from a scripted kit with a written deployment guide.",
    problem:
      "Shared lab PCs that any student can sign in to, running competitive games whose kernel-level anti-cheat rules out the usual answers. Cloned disk images and single-app kiosk mode both conflict with anti-cheat, and every machine needs its own identity for Entra, Intune, and endpoint protection.",
    approach:
      "A custom launcher written in C# replaces the desktop shell for standard users. An AppLocker allow-list limits what can run, a privilege-management policy elevates the one game that requires it and nothing else, and an audit after every sign-out logs any software that was not there before. A PowerShell installer applies all of it to a new machine in one run. The launcher's screen was worked out as an interactive mockup in the university's design system, shown below.",
    tools:
      "Claude Code, Windows 11 Education, Microsoft Entra ID, Intune, PDQ Connect, Shell Launcher, AppLocker, Admin By Request, Sophos Central, PowerShell, C#, Task Scheduler, Windows event logs.",
    banner: "esportslab.svg",
    bannerAlt: "Diagram titled 'One sign-in, two outcomes.' A university account sign-in splits two ways: a student, as a standard user, gets a full-screen game launcher, and an administrator gets the normal Windows desktop. Below, four controls are listed: Shell Launcher replaces the desktop shell for standard users, an AppLocker allow-list lets only approved apps and games run, Admin By Request elevates one pre-approved game, and a sign-out audit compares installed software to a baseline and logs changes.",
    image: "esports-launcher-mockup.png",
    imageWidth: 1920,
    imageHeight: 1080,
    imageAlt: "Mockup of the esports launcher on a dark screen with a University Esports wordmark. Under the heading 'Select your game' are six tiles: Fortnite, Marvel Rivals, Rocket League, League of Legends, Overwatch, and Valorant, each with a placeholder for its icon. The signed-in student's name and the station number sit at the top right, with Discord, Sign Out, and Restart Computer buttons along the bottom.",
    link: "esports-launcher-mockup.png",
    linkLabel: "View the launcher mockup at full size →",
  },
  {
    title: "Meal Tracker Web App",
    description:
      "A personal nutrition tracker that installs on a phone like an app. Typing a meal in plain language looks up its protein, fiber, and calories, and the log syncs across devices. It is small, but it is a complete service: a static front end, a serverless lookup service that holds the API keys, cloud sync, automated tests, and a setup guide.",
    problem:
      "Get plain-language food lookups and multi-device sync without running a server, without putting an API key in the browser, and without storing the data anywhere except the owner's own devices and Google Drive.",
    approach:
      "The app is static files on GitHub Pages. Lookups go through a Cloudflare Worker that keeps the keys as encrypted secrets and answers only requests that carry a passphrase. It uses Claude to parse the text, checks USDA and Open Food Facts for the numbers, and labels anything it had to estimate. Sync runs through Google sign-in, and the nutrition math is covered by 39 automated tests.",
    tools:
      "JavaScript, HTML and CSS, GitHub Pages, Cloudflare Workers, Claude API, USDA FoodData Central and Open Food Facts APIs, Google OAuth and Drive API, service worker for offline use.",
    image: "mealtracker.png",
    imageWidth: 430,
    imageHeight: 760,
    imageMaxWidth: "18rem",
    imageAlt: "Phone-sized screenshot of the meal tracker's Today screen: three rings for protein at breakfast, lunch, and supper, a whole-grain badge, bars for fiber and calories, a meal selector, and a text box asking 'What did you eat?'",
    link: "https://github.com/fredthelifeguard/meal-tracker",
    linkLabel: "View the source on GitHub →",
  },
];
