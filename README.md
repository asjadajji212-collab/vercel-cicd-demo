# Vercel CI/CD Demo (GitHub Actions → Jest tests → Vercel)

Push karo → GitHub Actions pipeline chalti hai → **Jest tests** → pass hon to **Vercel par auto deploy**.
Vercel ki apni Git integration use **nahi** hoti; sab kuch pipeline se hota hai (secrets ke through).

## Project structure

```
.github/workflows/deploy.yml   <- CI/CD pipeline (test + deploy jobs)
public/index.html              <- Live site (yahi change kar ke demo dena)
src/app.js                     <- Chhoti logic
tests/app.test.js              <- Jest automated tests
vercel.json                    <- Vercel ki git auto-deploy OFF (sirf pipeline deploy kare)
package.json / package-lock.json
```

## One-time setup

### 1) GitHub repo banao aur code push karo
```powershell
git init
git add .
git commit -m "Initial commit: CI/CD pipeline for Vercel"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```
(Pehla push par deploy job fail hogi kyunke secrets abhi nahi dale — koi baat nahi.)

### 2) Vercel ki 3 values nikalo
1. **VERCEL_TOKEN** → vercel.com → Account Settings → **Tokens** → *Create Token* → copy.
2. **VERCEL_ORG_ID** aur **VERCEL_PROJECT_ID** → project folder mein terminal kholo:
   ```powershell
   npx vercel login
   ```
   ```powershell
   npx vercel link
   ```
   Is se `.vercel/project.json` file banti hai, us mein `orgId` aur `projectId` hote hain.
   (`.vercel/` gitignore mein hai, push nahi hoga.)

> Note: `vercel link` sirf ek khaali project banata/jorta hai. Vercel dashboard par **"Connect Git Repository" mat karna** — deploy sirf GitHub Actions karega.

### 3) GitHub par Secrets add karo
Repo → **Settings → Secrets and variables → Actions → New repository secret**:

| Name | Value |
|------|-------|
| `VERCEL_TOKEN` | step 2 ka token |
| `VERCEL_ORG_ID` | `project.json` ka `orgId` |
| `VERCEL_PROJECT_ID` | `project.json` ka `projectId` |

### 4) Pipeline dobara chalao
Repo → **Actions** tab → failed run → *Re-run all jobs* (ya koi chhota change push karo).
Deploy job ke log ke end mein **production URL** milega.

## Evaluation demo (teacher ke saamne)
1. `public/index.html` mein `<h1>` ya "Version 1" ko change karo (e.g. "Version 2").
2. Push:
   ```powershell
   git add .
   ```
   ```powershell
   git commit -m "Update homepage text"
   ```
   ```powershell
   git push
   ```
3. **Actions** tab mein dikhao: `test` job → green → `deploy` job → green.
4. Live URL refresh karo → change nazar aa jayega.

**Bonus demo:** `src/app.js` mein `add` ko `a - b` kar do aur push karo → tests fail → deploy job **skip** ho jayegi, live site purani hi rahegi. Yahi CI/CD ka faida hai.

## Pipeline kaise kaam karti hai
- `on: push` (main) → pipeline trigger.
- **test job:** checkout → Node 20 → `npm ci` → `npm test` (Jest).
- **deploy job:** `needs: test` (tests pass hon tabhi) → Vercel CLI install → `vercel pull` → `vercel build --prod` → `vercel deploy --prebuilt --prod`.
- **load-test job:** `needs: deploy`. JMeter (`tests/load/load-test.jmx`) live site par 20 users × 10 requests bhejta hai. Ek bhi request fail ho to job fail. HTML report artifact mein milti hai.
- Pull request par sirf tests chalte hain, deploy nahi.

## Local commands
```powershell
npm install
```
```powershell
npm test
```
