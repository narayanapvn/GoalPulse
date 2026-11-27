# GoalPulse – Privacy, Terms and Data Deletion website

Static site (plain HTML, CSS, JS). No build step. Works on GitHub Pages.

## Files

```
index.html            Home
privacy.html          Privacy Policy
terms.html            Terms and Conditions
delete-account.html   Delete my data / account deletion
assets/style.css      Styles (light and dark)
assets/app.js         Theme toggle, contents highlight, checklist
assets/favicon.svg    Icon
```

## Publish on GitHub Pages

1. Create a new public repository on GitHub, for example `goalpulse-legal`.
2. Upload all files and the `assets` folder to the root of the repository (keep the folder structure).
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/goalpulse-legal/`.

## Links to use in Google Play Console

- Privacy policy URL: `https://YOUR-USERNAME.github.io/goalpulse-legal/privacy.html`
- Account deletion URL (Data safety → Data deletion): `https://YOUR-USERNAME.github.io/goalpulse-legal/delete-account.html`
- Also put the same privacy link inside the app (Settings screen) and in your AdMob app details.

## Keep these in sync with your app

- The Play Console **Data safety** form must match this policy. Declare the data collected by the AdMob SDK (for example advertising ID, device or other IDs, approximate location, app interactions) as collected and shared for advertising, and declare Health Connect steps and distance as read on device only.
- If you later add analytics, crash reporting, a login system, new permissions or new SDKs, update `privacy.html` and the Data safety form first.
- If the app gets an in-app "delete all data" button or a privacy-options (UMP) entry, mention its exact location in `delete-account.html` and `privacy.html`.

## Edit before publishing

- `terms.html` section 16: governing law is set to India. Change it if you want another country.
- Replace `YOUR-USERNAME` in the links above. The legal pages themselves use only relative links, so they work from any URL.
- Dates are set to 27 November 2026. Update "Effective and last updated" whenever you change a policy.

*These pages are general templates written from the app's technical document. They are not legal advice. Have a lawyer review them if you want certainty for your situation.*
