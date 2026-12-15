# Evaluation Demo: Ma'am ke saamne kya karna hai

**Ma'am ka task:** "Project mein koi change karo aur push karo. Push hote hi woh change live site par nazar aana chahiye. Vercel ki credentials pipeline mein secrets ki tarah hon, aur push par pipeline khud deploy kare."

- **Repo:** https://github.com/asjadajji212-collab/vercel-cicd-demo
- **Live site:** https://vercel-cicd-demo-mu.vercel.app

---

## Demo se pehle (5 minute pehle)
1. Laptop par project folder VS Code mein kholo.
2. Browser mein 3 tabs khol kar rakho:
   - GitHub repo → **Actions** tab
   - GitHub repo → **Settings → Secrets and variables → Actions** (secrets dikhane ke liye)
   - **Live site**
3. Terminal mein `git status` chalao. Output mein "nothing to commit" aana chahiye.

## Step 1: Secrets dikhao
Settings → Secrets and variables → Actions kholo. Ma'am ko teen secrets dikhao:
`VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.

> Kehna hai: "Credentials code mein nahi hain. GitHub Secrets mein encrypted hain, aur pipeline inhein `${{ secrets.NAME }}` se use karti hai."

## Step 2: Pipeline file dikhao
`.github/workflows/deploy.yml` kholo aur short mein samjhao:
- `on: push` → main branch par push hote hi pipeline chalti hai.
- **test job** → `npm ci` aur `npm test` (Jest automated tests).
- **deploy job** → `needs: test` ki wajah se sirf tests pass hone par chalti hai. Isme `vercel pull`, `vercel build`, `vercel deploy --prebuilt --prod` hote hain.
- **load-test job (JMeter)** → `needs: deploy`. Deploy ke baad live site par 20 virtual users × 10 requests (kul 200) bhejta hai. Ek bhi request fail ho to pipeline red ho jati hai. HTML report artifact mein milti hai.

## Step 3: Change karo aur push karo (asal demo)
1. `public/index.html` kholo.
2. Ma'am jo kahein woh change karo. Maslan `Version 1` ko `Version 2` kar do, ya `<h1>` ka text badal do.
3. Save karo, phir terminal mein:
   ```powershell
   git add .
   ```
   ```powershell
   git commit -m "Change homepage text for demo"
   ```
   ```powershell
   git push
   ```

## Step 4: Pipeline chalti hui dikhao
GitHub → **Actions** tab kholo. Naya run nazar aayega:
- 🟡 → ✅ **Automated Tests (Jest)** (takreeban 15 second)
- 🟡 → ✅ **Deploy to Vercel (Production)** (takreeban 30–60 second)
- 🟡 → ✅ **Load Test (JMeter)** (takreeban 30–60 second)

Run ke **Summary** page par JMeter ka natija likha hota hai (maslan "200 requests, 0 failed, avg 50 ms").
Neeche **Artifacts** mein `jmeter-report` hai. Use download karke `index.html` kholo, JMeter ki poori HTML report (graphs ke saath) nazar aayegi.

Deploy job ke log mein end par **Production URL** likha hota hai.

## Step 5: Live site refresh karo
Live site tab ko refresh karo (Ctrl+F5). Naya text nazar aa jayega. ✅ Demo mukammal.

---

## Bonus (agar ma'am poochein "tests fail hon to kya hoga?")
1. `src/app.js` mein `return a + b;` ko `return a - b;` kar do, phir add, commit aur push karo.
2. Actions mein **test job ❌ fail** hogi aur **deploy job skip** hogi. Live site purani hi rahegi.
3. Wapas `a + b` karo aur push karo. Sab green ho jayega.

> Kehna hai: "Yahi CI/CD ka faida hai. Toota hua code production tak nahi pohanchta."

## Agar kuch ghalat ho jaye
| Masla | Hal |
|---|---|
| `git push` par "rejected" | `git pull --rebase` chalao, phir `git push` |
| Deploy job fail: "token is not valid" | Vercel par naya token banao aur `VERCEL_TOKEN` secret update karo |
| Site par change nazar nahi aa raha | Ctrl+F5 hard refresh karo, ya check karo ke deploy job green hai |
| Push ke baad Actions mein kuch nahi chala | Check karo ke branch `main` hai: `git branch` |

## Live URL
Live URL ka pata Vercel dashboard → project `vercel-cicd-demo` → **Domains** se chalega,
ya deploy job ke log ki aakhri line se.
