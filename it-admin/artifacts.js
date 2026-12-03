/**
 * IT Administration portfolio artifacts.
 *
 * Add, remove, or reorder entries here. The page rebuilds from this array.
 * Required fields per entry: title, description, problem, approach, tools.
 * Optional: banner + bannerAlt (full-width figure), image + imageAlt (preview),
 * imageMaxWidth (for narrow previews such as phone screenshots), link + linkLabel.
 *
 * After editing, bump the ?v= value on the script tags in index.html so
 * browsers fetch the new copy straight away.
 */

window.ARTIFACTS = [
  {
    title: "Esports Lab Management System",
    description:
      "A locked-down, repeatable build for the gaming PCs in a university esports lab. Students sign in with their university accounts and land in a full-screen game launcher instead of the Windows desktop. Only the six approved titles run, administrators still get a normal desktop, and each machine is built from a scripted kit with a written deployment guide.",
    problem:
      "Shared lab PCs that any student can sign in to, running competitive games whose kernel-level anti-cheat rules out the usual answers. Cloned disk images and single-app kiosk mode both conflict with anti-cheat, and every machine needs its own identity for Entra, Intune, and endpoint protection.",
    approach:
      "A custom launcher written in C# replaces the desktop shell for standard users. An AppLocker allow-list limits what can run, a privilege-management policy elevates the one game that requires it and nothing else, and an audit after every sign-out logs any software that was not there before. A PowerShell installer applies all of it to a new machine in one run.",
    tools:
      "Windows 11 Education, Microsoft Entra ID, Intune, PDQ Connect, Shell Launcher, AppLocker, Admin By Request, Sophos Central, PowerShell, C#, Task Scheduler, Windows event logs.",
    banner: "esportslab.svg",
    bannerAlt: "Diagram titled 'One sign-in, two outcomes.' A university account sign-in splits two ways: a student, as a standard user, gets a full-screen game launcher, and an administrator gets the normal Windows desktop. Below, four controls are listed: Shell Launcher replaces the desktop shell for standard users, an AppLocker allow-list lets only approved apps and games run, Admin By Request elevates one pre-approved game, and a sign-out audit compares installed software to a baseline and logs changes.",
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
    image: "Chatbasescreenshot.png",
    imageWidth: 2061,
    imageHeight: 947,
    imageAlt: "Screenshot of the Huntington University help desk chatbot interface, showing a prompt asking 'How can I help you today?' with contact information for the IT help desk below.",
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
    title: "Account Removal on Jamf-Managed Macs",
    description:
      "A procedure for removing user accounts from Jamf-managed Macs, for example when a machine changes hands, without losing the ability to unlock or manage it. On an encrypted Mac, the account being removed is often the one holding the keys.",
    problem:
      "On a FileVault-encrypted Mac, accounts carry a Secure Token that lets them unlock the disk and grant that right to others. Remove the wrong account, or remove it the wrong way, and the Mac can be left with no one able to unlock it or enable new users. The fix is often a full erase.",
    approach:
      "Check before removing: which accounts hold a Secure Token, which can unlock FileVault, and whether the Mac's bootstrap token is escrowed to Jamf. Make sure a managed administrator account keeps a token, remove the account with macOS's own tools so its disk-unlock entry goes with it, then confirm the Mac still unlocks and still reports to Jamf.",
    tools:
      "macOS, Jamf Pro, FileVault, Secure Token, bootstrap token, macOS command-line tools.",
  },
];
