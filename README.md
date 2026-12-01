# Village Up San Diego Website

Triton Consulting Group x VillageUp, Fall 2026 Project Repository.

This repo holds the code for the Village Up San Diego website. The site is hosted on Vercel, which automatically rebuilds and republishes the live site every time a change is saved to the `main` branch here on GitHub.

**If you're not a developer and just want to update text, swap an image, or change a link — read the guide below.** You don't need to install anything or use a terminal. Everything can be done in your web browser on GitHub.com.

---

## A Guide for Non-Technical Editors

### The Golden Rule

You can safely change **any text that's inside quotation marks** (`"like this"`). Don't delete or add quotation marks, commas, curly braces `{ }`, or anything else — just type your new words in between the existing quote marks, where the old words were.

✅ Safe: changing `"Our mission"` to `"Our Story"`
❌ Risky: deleting a whole line, or removing a `"` or `,`

If you're ever unsure whether something is "safe text" or "code," don't touch it — ask whoever manages the site for you, or just leave it as-is. GitHub keeps every old version of every file, so mistakes are never permanent (see "If something goes wrong" below).

### How to edit a file on GitHub (no coding required)

1. Go to the repository on GitHub.com (ask whoever gave you access for the link, or check your bookmarks/email).
2. Click into the folders to find the file you want (see the list below for where things live). Click the file name to open it.
3. Click the **pencil icon** (✏️) in the top-right of the file view — this opens the editor.
4. Click into the text and make your change, typing carefully between the quote marks.
5. Scroll to the bottom of the page. Under "Commit changes," you'll see a box to describe your change (e.g., "Update homepage headline"). Just type a short note like that.
6. Make sure **"Commit directly to the `main` branch"** is selected.
7. Click the green **"Commit changes"** button.

That's it — you've saved your change. Vercel will automatically rebuild the site, which usually takes **1–2 minutes**. Refresh the live website after a couple minutes to see it go live.

### Where to find things to edit

| What you want to change | File to open |
|---|---|
| Homepage headline, mission statement, and intro text | `frontend/src/pages/HomePage.tsx` |
| Stats (e.g. "37 founders amplified"), program descriptions, the featured event, partner names, photo gallery captions | `backend/src/data/content.ts` |
| Board of Directors, Advisors, Team names & roles | `frontend/src/data/people.ts` |
| Sponsor names, Partner names, "Supporter Impact" text | `frontend/src/data/supporters.ts` |
| Social media links, contact email, donate link | `frontend/src/links.ts` |
| Footer tagline / footer links | `frontend/src/components/Footer.tsx` |
| Text on other specific pages (Who We Are, What We Do, Take Action, Contact, Donate, Our Impact, Our Supporters) | the matching file in `frontend/src/pages/` (names match the page, e.g. `WhoWeArePage.tsx`, `DonatePage.tsx`) |

A lot of the text you'll find still says things like `[Director name]`, `*mission statement*`, or `[Event name]` in square brackets or asterisks — these are placeholders waiting for real content. Replacing that bracketed text is exactly the kind of edit this guide is for.

### How to replace or add an image

Image files (logo, photos, partner logos) live in `frontend/public/images/`.

**To upload a new image:**
1. Open the `frontend/public/images/` folder on GitHub.
2. Click **"Add file" → "Upload files"** (top right).
3. Drag in your image (PNG or JPG work best). Keep the file name simple — no spaces, e.g. `community-photo-1.jpg`.
4. Commit the change (same as above — a short note, then "Commit changes").

**Then tell the site where to use it.** Images aren't automatically picked up — you have to point a page at the file name:
- **Photo gallery** and **partner/sponsor logos**: open `backend/src/data/content.ts` (or `frontend/src/data/supporters.ts` for sponsors). Find the entry you want to update — it will say something like `src: null` or `logoUrl: null`. Change `null` to the path of your uploaded file in quotes, e.g. `src: "/images/community-photo-1.jpg"`.
- **Featured event photo**: same file, the `imageUrl: null` line under `featuredEvent`.
- **Site logo**: it's already set up at `frontend/public/images/village-up-logo.png` — to change it, just upload a new file with that *exact same name* to overwrite it (GitHub will warn you you're replacing a file — that's expected).

Note: individual Board/Advisor/Team member headshots aren't wired up yet in the code (they currently show a placeholder box) — adding that feature needs a developer.

### Checking that your change actually went live

1. After committing, wait 1–2 minutes.
2. Visit the live website and refresh the page (do a hard refresh if you don't see the change: `Cmd+Shift+R` on Mac, `Ctrl+Shift+R` on Windows).
3. If you have access to the Vercel dashboard (vercel.com), you can watch the deployment progress under your project's **"Deployments"** tab — a checkmark means it's live.

### If something goes wrong

Nothing you do through the GitHub web editor can permanently break anything — every past version is saved.

- **Undo a text edit:** go to the file on GitHub, click **"History"** (near the top of the file view), find the version from before your change, and click **"Revert"** (or copy the old text back in and commit it).
- **Site looks broken after a change:** if you have Vercel access, go to the **"Deployments"** tab, find the last deployment that looked right, click the **"⋯"** menu next to it, and choose **"Promote to Production"** — this instantly brings back the working version while you fix the edit.
- **Still stuck:** reach out to whoever set up the site/Vercel for you. Mention exactly what file you edited and what you typed — that makes it a 30-second fix for a developer.

### What *not* to touch

Unless a developer tells you to, leave these alone — they control how the site is built, not what it says:
- Anything ending in `.json`, `.ts` config files like `tsconfig.json`, `vite.config.ts`
- `package.json`, `package-lock.json`
- The `node_modules`, `dist`, or `.git` folders
- Anything in `backend/src` other than `backend/src/data/content.ts`



