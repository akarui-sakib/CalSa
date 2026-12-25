# CalSa — Nutrition Tracker

CalSa is a responsive, Bengali-friendly nutrition web app built with vanilla HTML, CSS and JavaScript. It combines an offline food library with optional conversational AI and a flexible meal-tracking experience. No framework, build step, server or account is required to run the frontend.

## Features

- **Calorie:** Browse 220 built-in foods, search in English, Bangla or Banglish, adjust portions, estimate calories and macronutrients, build meals and log daily intake. Add custom foods or look up packaged products through Open Food Facts.
- **Callorator:** Estimate BMR and TDEE, create a flexible weekly energy plan and select workout/rest days.
- **calAI:** Optional Groq or Gemini integration for conversational meal analysis, ingredient variations, portion estimates, questions and follow-ups. Online requests use the full submitted description; offline catalog mode works without an API key.
- **Profile:** Personalize themes, custom background colors and profile photo; retain meal history, plans, conversations and preferences locally.
- **PWA:** Local app icons, web app manifest and a service worker that precaches the app shell and food catalog. The core app works offline after an initial successful online load.

Nutrition estimates are approximate and intended for everyday awareness, not diagnosis or individualized medical advice.

## Project structure

```text
CalSa-Project/
├── index.html        # Page shell, metadata and external file references
├── styles.css        # Layout, typography, themes and responsive breakpoints
├── foods.js          # 220-food database, aliases and nutrition estimates
├── app.js            # UI, food search, planner, chat, storage and PWA registration
├── manifest.json     # PWA metadata, scope and install icons
├── sw.js             # Versioned offline app-shell cache
├── icon-192.png      # CalSa logo (192 × 192)
├── icon-512.png      # CalSa logo (512 × 512)
└── README.md         # Project documentation
```

## Tech stack

- HTML5, CSS3 and vanilla JavaScript
- Browser localStorage, Fetch API, Service Workers and Cache Storage
- Groq Chat Completions API and Google Gemini API (optional, user-supplied key)
- Open Food Facts (optional packaged-product search)
- Web App Manifest and locally hosted PNG app icons

## Run locally

1. Extract the ZIP and open a terminal in the folder containing `index.html`.
2. Start a local server:

   ```sh
   python -m http.server 8000
   ```

3. Visit [http://localhost:8000/](http://localhost:8000/).

Use localhost or HTTPS rather than opening the HTML through a `file://` URL, because service workers require a secure context.

## Deploy

### GitHub Pages

1. Create a repository and upload the **contents** of this folder at the repository root (so `index.html` is at the root).
2. In the repository's **Settings → Pages**, choose **Deploy from a branch**, select your branch and `/ (root)`, and save.
3. Open the published HTTPS URL. Relative asset paths, manifest scope and service worker scope work under the repository subfolder.

### Netlify

Drag the extracted project folder containing `index.html` into Netlify's manual deploy interface, or connect the GitHub repository. Use the project root as the publish directory; there is no build command. Open the deployed HTTPS URL.

## Install as a PWA

- **Android (Chrome):** Open the HTTPS site, open the browser menu, and choose **Install app** or **Add to home screen**.
- **iPhone/iPad (Safari):** Open the site, tap **Share → Add to Home Screen**, then confirm.
- **Desktop (Chrome/Edge):** Open the site and choose the install icon in the address bar or the app-install option in the browser menu.

Menu labels and installation availability vary by browser and OS. Load the app online once, let the service worker finish installing, and then try an offline reload. In Chrome DevTools, inspect **Application → Manifest** and **Service Workers** to confirm the install metadata and active worker. In **Network**, enable Offline and reload. Both PNG icons and app resources should still load.

### Offline behavior

The built-in 220-food database, calculator, daily logs, planner, themes and local profile work offline. Groq/Gemini calls and Open Food Facts require internet access. The service worker caches only the local app shell; it does not cache API calls, keys, or external search responses. To deploy changes, update the version identifier in `sw.js` (or regenerate the build hash) and upload all changed files together. The new worker activates when older controlled tabs are closed.

## AI setup and data privacy

Open **Profile → Free AI connection** and enter your own Groq or Google AI Studio key. No key is included in the source. The key is stored locally in the browser and is not encrypted; do not publish a real key or share exported browser data. A production shared service should use a secure backend to protect provider credentials.

When online AI is enabled, prompts, recent online conversation and daily calorie context are sent to the selected provider. Queries for packaged food are sent to Open Food Facts. Browser storage remains local to the origin; changing from a local file or another hostname to GitHub Pages will not automatically migrate existing data. Use the profile's data export to keep a backup.

## Credits

CalSa's existing design, app logic, original logo and regional food catalog are preserved. Nutrient values for homemade meals are illustrative estimates; food composition, servings and recipes vary. Reference links are available in the app's **Data & methods** dialog.
