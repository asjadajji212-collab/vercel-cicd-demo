# Viva Preparation: CI/CD with GitHub Actions + Vercel

Har jawab short rakho. Pehle ek line ka seedha jawab do, phir zarurat ho to example do.

---

## A. Basics

**Q1. CI/CD kya hai?**
- **CI (Continuous Integration):** har push par code khud build aur test hota hai, taake bugs jaldi pakde jayen.
- **CD (Continuous Deployment/Delivery):** tests pass hone ke baad code khud production (live site) par chala jata hai.
- Mere project mein CI = Jest tests, aur CD = Vercel deploy.

**Q2. DevOps kya hai?**
Development aur Operations ko jorne ka tareeqa: automation, CI/CD, monitoring. Maqsad ye hai ke software jaldi aur reliable tareeqe se release ho.

**Q3. CI/CD ke faide?**
Manual deploy ki zarurat nahi, insani ghalti kam hoti hai, tooti hui build production tak nahi jaati, release fast hoti hai aur har change ka record rehta hai.

**Q4. Continuous Delivery aur Continuous Deployment mein farq?**
- Delivery mein code deploy ke liye *tayyar* hota hai, lekin production par jaane ke liye manual approval chahiye.
- Deployment mein code *khud* production par chala jata hai. Mera project **Continuous Deployment** hai.

## B. GitHub Actions

**Q5. GitHub Actions kya hai?**
GitHub ka built-in CI/CD tool. Workflows YAML files mein `.github/workflows/` folder mein likhe jaate hain.

**Q6. Workflow, job, step, runner kya hain?**
- **Workflow:** poori YAML file (meri `deploy.yml`).
- **Job:** kaam ka ek group jo apni alag machine par chalta hai (mere paas 2 jobs hain: `test` aur `deploy`).
- **Step:** job ke andar ek command ya action (jaise `npm test`).
- **Runner:** woh virtual machine jis par job chalti hai (`ubuntu-latest`).

**Q7. Pipeline trigger kaise hoti hai?**
`on:` section se. Mere project mein `push` on `main` par test aur deploy dono chalte hain. `pull_request` par sirf test chalta hai.

**Q8. `needs: test` kya karta hai?**
Ye deploy job ko test job par **dependent** banata hai. Deploy tabhi chalegi jab test pass ho. Test fail ho to deploy skip ho jati hai.

**Q9. `if: github.event_name == 'push' && github.ref == 'refs/heads/main'` kyun lagaya?**
Taake deploy sirf main branch ke push par ho, pull request par nahi. PR par sirf tests chalein.

**Q10. `uses` aur `run` mein farq?**
- `uses` pehle se bana hua action chalata hai, jaise `actions/checkout@v5` jo repo ka code runner par download karta hai.
- `run` seedha shell command chalata hai, jaise `npm test`.

**Q11. `actions/checkout` aur `actions/setup-node` kya karte hain?**
- `checkout` repo ka code runner machine par laata hai.
- `setup-node` Node.js install karta hai (version 22). `cache: npm` dependencies ko cache karta hai taake agli baar install fast ho.

**Q12. `npm ci` aur `npm install` mein farq?**
`npm ci` `package-lock.json` se exact versions install karta hai, fast hai aur CI ke liye bana hai. `npm install` lock file update kar sakta hai.

## C. Secrets & Security

**Q13. Secrets kya hain aur kyun use kiye?**
Sensitive values (token, IDs) jo GitHub mein **encrypted** store hoti hain. Code mein likhte to public repo mein sab dekh lete aur mera Vercel account misuse ho sakta tha.

**Q14. Kaun se secrets add kiye?**
- `VERCEL_TOKEN`: Vercel account ka access token. Iske zariye CLI login hoti hai.
- `VERCEL_ORG_ID`: Vercel account/team ki ID.
- `VERCEL_PROJECT_ID`: Vercel project ki ID.

**Q15. Secrets workflow mein kaise use hote hain?**
`${{ secrets.VERCEL_TOKEN }}` syntax se. GitHub logs mein secret ki value khud `***` se chhupa deta hai.

**Q16. ORG_ID aur PROJECT_ID kahan se mile?**
`vercel link` command chalane se `.vercel/project.json` file banti hai, us mein `orgId` aur `projectId` hote hain. Ye folder `.gitignore` mein hai, is liye push nahi hota.

**Q17. `.gitignore` mein kya hai aur kyun?**
`node_modules/` (bohat bara folder, `npm ci` se dobara ban jata hai), `.vercel/` (local config), `.env*` (secrets) aur `coverage/`.

## D. Vercel

**Q18. Vercel kya hai?**
Cloud hosting platform, frontend/static sites aur serverless functions ke liye. Free tier par HTTPS aur global CDN milta hai.

**Q19. Vercel ki apni Git integration kyun use nahi ki?**
Task ka requirement tha ke deployment **CI/CD pipeline se** ho. Pipeline se deploy karne ka faida ye hai ke pehle tests chalte hain, aur fail hon to deploy rukk jata hai. `vercel.json` mein `"git": { "deploymentEnabled": false }` se Vercel ka auto-deploy band kiya hai, taake double deploy na ho.

**Q20. Deploy job ki 3 Vercel commands samjhao.**
1. `vercel pull --environment=production`: Vercel se project settings aur env variables runner par laata hai.
2. `vercel build --prod`: project ko runner par build karta hai aur output `.vercel/output` mein rakhta hai.
3. `vercel deploy --prebuilt --prod`: pehle se bana hua output Vercel par upload karke production par live kar deta hai.

**Q21. `--prebuilt` kyun?**
Build GitHub ke runner par hoti hai aur Vercel ko sirf ready output bheja jata hai. Is se build par poora control hamare paas rehta hai, aur jo test hua wohi deploy hota hai.

**Q22. `--prod` na lagayen to kya hoga?**
Preview deployment banegi: alag temporary URL milega, aur main production site change nahi hogi.

## E. Testing

**Q23. Automated testing kya hai?**
Code ko check karne wale tests jo khud chalte hain, manual checking ki zarurat nahi. Pipeline har push par inhein chalati hai.

**Q24. Kaun sa testing framework use kiya?**
**Jest** (JavaScript testing framework). Doosre options Mocha, Jasmine aur Vitest hain.

**Q25. Kya test kiya?**
- `add()` function sahi sum deta hai.
- `greet()` naam ke saath aur bina naam ke sahi greeting deta hai.
- `public/index.html` maujood hai aur us mein `<h1>` heading hai.

**Q26. `expect(...).toBe(...)` kya hai?**
Jest ka **assertion**: actual value ko expected value se compare karta hai. Match na ho to test fail hota hai.

**Q27. Unit test aur integration test mein farq?**
- Unit test ek chhota hissa (ek function) alag se test karta hai.
- Integration test kai hisson ko saath mila kar test karta hai.
- Mere tests mostly unit tests hain.

## E2. Load Testing (JMeter)

**Q-J1. JMeter kya hai?**
Apache ka open-source tool hai, Java mein bana hua. Ye website/API par bohat saare virtual users ek saath bhej kar **performance aur load testing** karta hai.

**Q-J2. Unit testing (Jest) aur load testing (JMeter) mein farq?**
- Jest dekhta hai ke code **sahi** kaam karta hai ya nahi, maslan function ka output theek hai.
- JMeter dekhta hai ke site **load mein** kitni fast aur stable hai: bohat saare users par response time aur errors kitne hain.

**Q-J3. Mere JMeter test mein kya hota hai?**
- **Thread Group**: 20 virtual users (threads), 5 second ramp-up, har user 10 dafa request bhejta hai. Kul 200 requests.
- **HTTP Request sampler**: live site par `GET /`.
- **Assertions** (teen):
  1. Response code 200 ho.
  2. Page mein `<h1>` ho.
  3. Har response 3 second se kam mein aaye.

**Q-J4. Thread Group, Sampler, Assertion, Listener kya hain?**
- **Thread Group**: kitne users, kitni dafa, kitni der mein start hon.
- **Sampler**: request ki qisam, maslan HTTP GET.
- **Assertion**: response ko check karne ka rule (pass/fail).
- **Listener/Report**: natije dikhata hai. Main `-e -o` se HTML dashboard banata hun.

**Q-J5. Ramp-up period kya hai?**
Woh waqt jisme saare users dheere dheere start hote hain. Mera ramp-up 5 second hai, yani 20 users 5 second mein shuru hote hain, sab ek hi lamhe mein nahi.

**Q-J6. Pipeline mein JMeter kaise chalta hai?**
`load-test` job `needs: deploy` hai, yani deploy ke baad chalti hai. Isme ye steps hain:
1. Java 17 setup
2. JMeter download (cache ke saath)
3. `jmeter -n -t tests/load/load-test.jmx ...` (`-n` matlab non-GUI mode)
4. `statistics.json` se failed requests ginte hain. Agar 0 se zyada hon to job fail ho jati hai.
5. HTML report artifact ke taur par upload hoti hai.

**Q-J7. Non-GUI mode (`-n`) kyun?**
CI server par screen nahi hoti. GUI sirf test plan **banane** ke liye hota hai, chalane ke liye non-GUI use karte hain kyunke ye fast hai aur kam memory leta hai.

**Q-J8. JMeter test plan kis format mein hota hai?**
`.jmx` file mein, jo XML format hai. Mera plan `tests/load/load-test.jmx` hai.

**Q-J9. Load test fail ho to kya hota hai?**
Pipeline red ho jati hai aur GitHub email bhej deta hai. Lekin site pehle hi deploy ho chuki hoti hai, kyunke load test **live** site par hi ho sakta hai. Ye "post-deployment verification" hai. Masla ho to `git revert` karke rollback kar sakte hain.

**Q-J10. Load, Stress aur Spike testing mein farq?**
- **Load**: normal ya expected users ke saath test.
- **Stress**: had se zyada users, taake pata chale site kab toot-ti hai.
- **Spike**: achanak bohat saare users ek dam aa jayen.

## F. Tricky / Follow-up

**Q28. Test fail ho to kya hota hai?**
Test job ❌ hoti hai, deploy job skip ho jati hai aur live site purani version par hi rehti hai. GitHub email se bhi bata deta hai.

**Q29. Agar ghalat code live chala jaye to rollback kaise karoge?**
Do tareeqe hain:
- `git revert <commit>` karke push karo. Pipeline purana sahi code dobara deploy kar degi.
- Vercel dashboard mein purani deployment par "Promote to Production" karo.

**Q30. Token leak ho jaye to?**
Vercel par foran woh token delete/revoke karo, naya token banao aur GitHub secret `VERCEL_TOKEN` update karo.

**Q31. Pipeline ka status kahan dekhte hain?**
GitHub repo → **Actions** tab. Har run, har job aur har step ka log wahan hota hai.

**Q32. Workflow file ka naam ya location change ho sakta hai?**
Naam kuch bhi ho sakta hai (`.yml`/`.yaml`), lekin file **`.github/workflows/`** folder mein hi honi chahiye.

**Q33. YAML mein indentation ki ahmiyat?**
YAML structure indentation (spaces) se banta hai. Ghalat indentation se workflow invalid ho jata hai. Tabs allowed nahi hain.

**Q34. Pull request par deploy kyun nahi hota?**
PR abhi review mein hota hai aur main mein merge nahi hua hota. Us par sirf tests chalte hain taake merge se pehle pata chal jaye ke code sahi hai.

---

## Ek minute ka summary (agar ma'am kahein "apna project explain karo")
> "Mera project ek static website hai jo GitHub par hai. Maine GitHub Actions ki CI/CD pipeline banayi hai, file `.github/workflows/deploy.yml`. Jab main `main` branch par push karta hun to pehle **test job** chalti hai jo Jest ke automated tests run karti hai. Agar tests pass hon to **deploy job** chalti hai, jo Vercel CLI se project build kar ke production par deploy karti hai. Vercel ki credentials (token, org ID, project ID) GitHub **Secrets** mein encrypted hain, code mein nahi. Maine Vercel ka apna Git auto-deploy band kiya hua hai, is liye deployment sirf pipeline se hoti hai. Deploy ke baad ek **JMeter load test** chalta hai jo live site par 20 users se 200 requests bhej kar check karta hai ke koi fail na ho aur response 3 second se kam ho. Agar tests fail hon to deploy rukk jati hai aur live site safe rehti hai."
