# JH Salat Tracker – Website

Landing page (বাংলা) for the **JH Salat Tracker** Android app: track your five daily prayers (Prayed / Jamat), streaks, reminders and home-screen widgets, plus Sura, Dua and Quranic Words.

**Live site:** `https://YOUR-USERNAME.github.io/jh-salat-tracker/` (after you turn on GitHub Pages, see below)

## What is in this repo
| Path | What it is |
|---|---|
| `index.html` | The whole landing page (one file, Bangla). Includes the live app preview. |
| `pages/sura.html`, `pages/dua.html`, `pages/words.html` | The app's own Sura, Dua and Quranic Words pages, opened inside the site. |
| `pages/brand.css`, `pages/fonts/` | Brand colours and fonts used by those pages. |
| `JH-Salat-Tracker.apk` | The Android app. The download buttons point to this file. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are. |

## Put it online with GitHub Pages (no coding)
1. On github.com click **New repository**. Name it `jh-salat-tracker` (any name works). Keep it **Public**. Create it.
2. Click **uploading an existing file**. Drag in **everything inside this folder** (`index.html`, `pages`, `JH-Salat-Tracker.apk`, `.nojekyll`, ...). Click **Commit changes**.
   Tip: if the web uploader skips the hidden `.nojekyll` file, use the command-line steps below instead.
3. Open **Settings → Pages**. Under **Build and deployment** choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. Wait about a minute. Your site appears at `https://YOUR-USERNAME.github.io/jh-salat-tracker/`.

## Or with git on your computer
```bash
git init
git add .
git commit -m "JH Salat Tracker website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/jh-salat-tracker.git
git push -u origin main
```
Then do step 3 above.

## Good to know
- **Sura, Dua and Quranic Words need internet.** Their text and audio load from Quran.com's online service (`api.quran.com`, `audio.qurancdn.com`), so they work on the hosted site but not when you double-click `index.html` on your computer. Please follow Quran.com's terms for that data. The 49 everyday duas, the prayer log, reminders and widgets work without internet.
- **The APK:** it is stored in the repo (about 3.5 MB). To publish new versions more cleanly, you can upload it under **Releases** instead and change the two download links in `index.html` (search for `JH-Salat-Tracker.apk`).
- **Custom domain:** Settings → Pages → Custom domain.
- **License:** add a license in GitHub (Add file → Create new file → `LICENSE`) that matches how you want to share the code.

---

## বাংলায় সংক্ষেপে
1. GitHub-এ নতুন **Public** রিপোজিটরি খুলুন (যেমন `jh-salat-tracker`)।
2. এই ফোল্ডারের **ভেতরের সব ফাইল** (`index.html`, `pages`, `JH-Salat-Tracker.apk`, `.nojekyll`) আপলোড করে **Commit** করুন।
3. **Settings → Pages → Deploy from a branch → main → / (root) → Save**।
4. এক মিনিট পর `https://আপনার-ইউজারনেম.github.io/jh-salat-tracker/` ঠিকানায় সাইট চালু হবে।
5. সূরা, দোয়া ও কুরআনের শব্দ পাতা ইন্টারনেটে চলে, তাই অনলাইনে হোস্ট করা সাইটেই চালু হবে।
