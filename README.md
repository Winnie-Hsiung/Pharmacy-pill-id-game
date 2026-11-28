# RxBench — Pharmacy Pill ID & Study Game

Practice identifying **500 real FDA medications** across **56 clinical drug classes** using official NIH National Library of Medicine studio macro photographs. Track your accuracy by drug class and automatically reinforce medications you miss.

---

## Play in Your Browser

Open the live webpage to play immediately on any phone, tablet, or computer—no account or download required:

- **Live Webpage:** `https://<YOUR_GITHUB_USERNAME>.github.io/<YOUR_REPO_NAME>/`

> **Tip:** All scores, streaks, and drug-class accuracy stats are saved privately in your browser on your device.

---

## Install as an App (Phone or Computer)

RxBench is an installable Progressive Web App (PWA). Once installed, it launches full-screen like a native app and works offline for previously viewed medications.

### iPhone & iPad (Safari)
1. Open the RxBench webpage in **Safari**.
2. Tap the **Share** icon (square with an upward arrow) at the bottom of the screen.
3. Scroll down and tap **Add to Home Screen**.
4. Tap **Add** — RxBench now appears on your Home Screen.

### Android (Chrome or Edge)
1. Open the RxBench webpage in **Chrome** (or **Edge**).
2. Tap **Install App** in the top bar of the game *(or tap the **⋮** menu → **Install app** / **Add to Home screen**)*.
3. Confirm **Install**.

### Windows, Mac, or Chromebook (Chrome, Edge, or Brave)
1. Open the RxBench webpage in your browser.
2. Click **Install App** in the game's top bar, or click the **Install** icon on the right side of the browser's address bar.

---

## Deploy This Package to GitHub Pages (No Coding Required)

This folder is a **user-only static package**—it needs no Node.js, no build tools, and no API keys.

1. Create a new public repository on [GitHub](https://github.com/new) (for example, `rxbench`).
2. Upload **all files in this folder** to the root of your repository (via GitHub's **Add file → Upload files**, or via `git push`).
   - Make sure `index.html`, `.nojekyll`, `manifest.webmanifest`, `sw.js`, and the `assets/` folder are at the top level of the `main` branch.
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` and folder `/ (root)`
   - Click **Save**.
5. After ~1 minute, GitHub shows your live URL:
   `https://<YOUR_GITHUB_USERNAME>.github.io/<YOUR_REPO_NAME>/`
   Update the **Live Webpage** link at the top of this README so visitors can click straight through to play or install.

---

## Study Features

- **500 Real Medications** with dual-side NIH macro photos and a touch/mouse **2.1× Loupe**
- **Two-Stage Clinical Recall**: Identify the medication name first, then verify its primary clinical function
- **Adaptive Spaced Repetition**: Missed pills automatically appear more often until mastered
- **Performance Dashboard**: Track overall accuracy, Name vs. Function split, weakest pills, and accuracy across all 56 drug classes
- **500-Drug Formulary Atlas**: Searchable reference with mechanism of action and high-yield exam pearls

---

## Privacy & Attribution

- **Privacy:** Zero accounts, zero ads, zero tracking. Study history stays locally in your browser (`localStorage`). See [PRIVACY_POLICY.md](./PRIVACY_POLICY.md).
- **Photo Source:** U.S. National Library of Medicine (NIH) Lister Hill National Center for Biomedical Communications (C3PI / RxIMAGE public domain dataset).
