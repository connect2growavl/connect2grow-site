# Connect to Grow website

Plain HTML, CSS, and JavaScript. No build step.

## Files

- `index.html`: home page
- `book.html`: booking form (a Kit form; requests are saved in your Kit account)
- `sample-report.html`: sample audit report
- `policies.html`: privacy policy, disclaimers, and terms of use (linked in the footer)
- `css/site.css`, `js/site.js`: styles and scripts
- `assets/`: photos and logo files (logo-spruce, logo-light, logo-ink, mark-spruce, mark-light)
- `favicon.svg`: browser tab icon
- `.nojekyll`: tells GitHub Pages to serve the files as they are

## The booking form

The form on the Book a call page is your Kit form (ID 10319270). Each request shows up in Kit as a new subscriber with their website and message saved in custom fields.

- In Kit, tag these people "call request" (or send the form to its own tag) so they stay out of your newsletter.
- The free Kit plan does not email you for each request, so check Kit regularly.
- To change the questions, edit the form in Kit and send the new embed code so the page can be updated to match.

## Putting it on GitHub Pages

1. On github.com, create a new public repository, for example `connect2grow-site`.
2. Upload every file in this folder, keeping the folders as they are.
3. In the repository, go to Settings, then Pages. Under "Build and deployment," choose "Deploy from a branch," pick `main` and `/ (root)`, and save.
4. After a minute or two, the site is live at `https://YOUR-USERNAME.github.io/connect2grow-site/`.

## Pointing connect2grow.org at it (when you're ready)

1. In the repository's Settings, then Pages, enter `connect2grow.org` as the custom domain and save. GitHub adds a CNAME file for you.
2. In GoDaddy, open the DNS settings for connect2grow.org:
   - Add four A records for `@` pointing to 185.199.108.153, 185.199.109.153, 185.199.110.153, and 185.199.111.153.
   - Add a CNAME record for `www` pointing to `YOUR-USERNAME.github.io`.
3. Once GitHub shows the domain as verified, tick "Enforce HTTPS."
