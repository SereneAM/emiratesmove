# UAE Relocation Calculator — Deployment Guide

## What you need before starting

- A computer (Mac, Windows, or Linux)
- 30–60 minutes
- Your domain name (already purchased)

You do NOT need any coding experience. Just follow each step exactly.

---

## Part 1: Install the tools (one-time setup)

### Step 1: Install Node.js

Go to https://nodejs.org and download the **LTS** version (the big green button). Run the installer with all default options.

To verify it worked, open **Terminal** (Mac) or **Command Prompt** (Windows) and type:

```
node --version
```

You should see something like `v20.x.x`. If you see an error, restart your computer and try again.

### Step 2: Install Git

- **Mac**: Open Terminal and type `git --version`. If it's not installed, it will prompt you to install it. Follow the prompts.
- **Windows**: Download from https://git-scm.com/download/win and install with all default options.

### Step 3: Create a GitHub account

Go to https://github.com and sign up for a free account if you don't already have one.

### Step 4: Create a Vercel account

Go to https://vercel.com and sign up using your GitHub account (click "Continue with GitHub"). This links the two accounts automatically.

---

## Part 2: Set up the project

### Step 5: Download and unzip the project

Download the `uae-calculator-site.zip` file I've provided. Unzip it somewhere easy to find, like your Desktop. You should see a folder called `uae-calculator-site` containing:

```
uae-calculator-site/
  app/
    Calculator.jsx    ← the calculator component
    globals.css       ← base styles
    layout.js         ← page layout + SEO metadata
    page.js           ← main page
  public/
    robots.txt        ← SEO file
  .gitignore
  next.config.js
  package.json
```

### Step 6: Install project dependencies

Open Terminal/Command Prompt and navigate to the project folder:

```
cd ~/Desktop/uae-calculator-site
```

(Adjust the path if you put it somewhere else.)

Then run:

```
npm install
```

This will download all the required libraries. It may take a minute or two.

### Step 7: Test locally

Run:

```
npm run dev
```

Open your browser and go to **http://localhost:3000**. You should see the calculator running. Try it out, make sure everything works.

Press `Ctrl+C` in the terminal to stop the local server when you're done testing.

---

## Part 3: Push to GitHub

### Step 8: Create a GitHub repository

1. Go to https://github.com/new
2. Repository name: `uae-calculator` (or whatever you prefer)
3. Keep it **Public** (Vercel free tier requires public repos, or you can use Vercel's Git integration)
4. Do NOT check "Add a README" or any other boxes
5. Click **Create repository**

### Step 9: Push your code

In your terminal (still in the project folder), run these commands one by one:

```
git init
git add .
git commit -m "Initial commit - UAE Relocation Calculator"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/uae-calculator.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

GitHub may ask you to sign in — follow the prompts. If it asks about authentication, you may need to create a Personal Access Token: https://github.com/settings/tokens (select "repo" scope).

---

## Part 4: Deploy to Vercel

### Step 10: Import project on Vercel

1. Go to https://vercel.com/dashboard
2. Click **"Add New..."** → **"Project"**
3. You should see your `uae-calculator` repository listed. Click **Import**.
4. Leave all settings as default (Vercel auto-detects Next.js)
5. Click **Deploy**

Vercel will build and deploy your site. This takes about 1–2 minutes. When it's done, you'll get a live URL like `uae-calculator-abc123.vercel.app`.

**Click the URL to verify your calculator is live on the internet.**

### Step 11: Connect your domain

1. In your Vercel project dashboard, go to **Settings** → **Domains**
2. Type your domain name (e.g., `uaecalculator.com`) and click **Add**
3. Vercel will show you DNS records to add. You'll typically need to either:

   **Option A — Nameservers (easiest):**
   Change your domain's nameservers to the ones Vercel provides. Do this in your domain registrar's settings (GoDaddy, Namecheap, Google Domains, etc.).

   **Option B — DNS records:**
   Add the specific A record and/or CNAME record that Vercel shows you. This is done in your domain registrar's DNS settings.

4. After updating DNS, wait 5–30 minutes for it to propagate
5. Vercel will automatically set up HTTPS (SSL certificate) for you

### Step 12: Verify everything works

Visit your domain in a browser. You should see the calculator with a padlock icon (HTTPS).

---

## Part 5: Customise before launch

### Update the email address

Open `app/Calculator.jsx` and search for `hello@uaecalculator.com`. Replace it with your actual email address.

### Update the SEO metadata

Open `app/layout.js` and update:
- The title and description (already set with good defaults)
- Add your actual domain URL if you want to add a canonical URL

### Update robots.txt

Open `public/robots.txt` and replace `www.yourdomain.com` with your actual domain.

### Add a favicon

Replace `public/favicon.ico` with your own favicon. You can generate one at https://favicon.io.

After making changes, push them live:

```
git add .
git commit -m "Update email and metadata"
git push
```

Vercel will automatically redeploy within about 60 seconds.

---

## Part 6: Add Google Analytics (for tracking traffic)

### Step 13: Set up Google Analytics

1. Go to https://analytics.google.com
2. Click **Start measuring**
3. Create an account and property for your site
4. You'll receive a **Measurement ID** that looks like `G-XXXXXXXXXX`

### Step 14: Add the tracking code

Open `app/layout.js` and add this inside the `<head>` tag, right before the closing `</head>`:

```jsx
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script
  dangerouslySetInnerHTML={{
    __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-XXXXXXXXXX');
    `,
  }}
/>
```

Replace `G-XXXXXXXXXX` with your actual Measurement ID.

Push the changes:

```
git add .
git commit -m "Add Google Analytics"
git push
```

---

## Ongoing: How to update the calculator

Whenever you want to make changes:

1. Edit the files locally
2. Test with `npm run dev` and check http://localhost:3000
3. When happy, push:

```
git add .
git commit -m "Description of what you changed"
git push
```

Vercel auto-deploys every push. Your site updates within ~60 seconds.

---

## Cost summary

| Item | Cost |
|------|------|
| Vercel hosting (free tier) | Free |
| GitHub (free tier) | Free |
| Google Analytics | Free |
| Domain name | ~$10–15/year (already purchased) |
| **Total** | **~$10–15/year** |

The Vercel free tier includes 100GB bandwidth/month, which comfortably handles tens of thousands of visitors. You'd only need to upgrade if the site becomes very popular, and by that point it should be generating revenue.

---

## Troubleshooting

**"npm: command not found"** → Node.js isn't installed properly. Restart your terminal and try again, or reinstall Node.js.

**"git: command not found"** → Git isn't installed. See Step 2.

**Build fails on Vercel** → Check the build logs in the Vercel dashboard. The most common issue is a typo in the code. Make sure it works locally first (`npm run dev`).

**Domain not working** → DNS changes can take up to 48 hours (usually much faster). Double-check the DNS records match what Vercel shows you.

**Site works but shows old version** → Vercel caches aggressively. Try a hard refresh (Ctrl+Shift+R) or wait a few minutes.
