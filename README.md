# Twin City SSGC

Website for **Twin City Security Services & Guarding Company**, serving the Islamabad and Rawalpindi market.

**Tagline:** Protecting People. Securing Businesses.

## Website

- Static HTML, CSS and JavaScript.
- Responsive layout for desktop, tablet and mobile.
- Service overview for residential, corporate, event, industrial/retail and guard staffing enquiries.
- Enquiry form prepared for WhatsApp hand-off.
- Basic search and social metadata.
- Designed for GitHub Pages hosting.

## Preview locally

Open `index.html` in a browser, or run a local static server from the repository root:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Configure before launch

1. Confirm the official company name and approved brand wording.
2. Add the official WhatsApp number to `WHATSAPP_NUMBER` in `assets/js/main.js` using international format with digits only (for Pakistan, begin with 92; do not include +, spaces or dashes).
3. Add a verified business email and any approved phone/address details to the contact section if desired.
4. Confirm which services are actually available and the operating areas before advertising them as active.
5. Replace the canonical URL in `index.html` if a custom domain is configured.
6. Add real company photography, logo assets and verified credentials only after approval.

## Publish with GitHub Pages

1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. The repository now includes `.github/workflows/deploy.yml`; each push to `main` will trigger deployment.
4. Wait for the Pages deployment workflow to complete. The expected project URL is:
   https://zulqarnaincxs.github.io/twin-city-ssgc/

A GitHub Actions workflow can be added later if a custom build process is introduced; this site currently needs no build step.

## Important operational and legal note

This is a marketing website starter, not proof of company registration, a security licence, insurance, guard vetting, training, or operational capacity. Do not publish claims about licences, certifications, client history, response times, or guaranteed coverage unless they have been independently verified and approved. Before accepting assignments, confirm the applicable Pakistan/Punjab/ICT legal requirements and the licensing/contracting arrangements with the relevant authorities and qualified counsel.

## Contact form limitation

GitHub Pages serves static files and does not process form submissions. The current form prepares a WhatsApp message only after a verified company number is added to the JavaScript configuration. Until that is configured, it displays a notice rather than pretending an enquiry was sent.