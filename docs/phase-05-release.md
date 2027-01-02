# Phase 05 release

Nothing goes live until Dayaleeswaran has approved the final review.

## Before the review

- [ ] The [device checklist](phase-04-device-checklist.md) is complete
- [ ] At least one phone number or email works
- [ ] Each team member has agreed to their name, role and photo
- [ ] Each project's builders have agreed to be shown and are credited

## Final review (Dayaleeswaran)

- [ ] A new visitor understands what KineTix does from the first screen
- [ ] Ozone, Sahaya and Aurem Academy are described correctly
- [ ] The site works well on his own phone
- [ ] The code has no passwords or keys
- [ ] Approved for launch

## Release steps (Saagiththika)

1. Merge the approved version into the main branch.
2. Connect the domain in Netlify.
3. Wait until the site opens with https.
4. Turn off the setting that hides the site from search engines: remove the `X-Robots-Tag` block from `netlify.toml`.
5. Tell Pavithira that the site is live.

## Live checks (Pavithira)

- [ ] The domain opens with and without `www`
- [ ] Every menu, project and contact link works
- [ ] A test call or email reaches the team
- [ ] A shared link shows the right title, text and picture
- [ ] The intro plays on a new phone

## If something breaks

1. In Netlify, publish the last working version again.
2. Fix the problem on a new branch.
3. Check it on a test link before releasing it again.

## After release

- [ ] Check the site and project links once a week
- [ ] Record the domain's renewal date and who pays for it
- [ ] Add Instagram and Facebook when the pages are ready
- [ ] Update Ozone's link if the shop moves to its own domain
