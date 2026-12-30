# Phase 01 guide: setup

How to create the project, run it and put it on a test link.

## Before you start

- Install Node.js 22.23.4 or newer, but not an odd version such as 23
- Install Git and VS Code with the Astro extension
- Keep the mockup zip file. The birds and fonts come from it.

## Create the project (Pavithira)

```bash
npm create astro@latest kinetix-portfolio
cd kinetix-portfolio
npm run dev
```

1. Choose the minimal template.
2. Create the folders listed in [project-overview.md](project-overview.md).
3. Push the project to a private GitHub repository.
4. Invite Saagiththika and Dayaleeswaran.

## Add colours and fonts (Pavithira)

```css
/* src/styles/tokens.css */
:root {
  --burgundy: #451322;
  --champagne: #E8C49A;
  --cream: #FAF6F2;
  --black: #101012;
  --white: #FFFFFF;
  --deep-gold: #A9793F;
}
```

Copy the font files from the mockup's `vendor/google-fonts` folder to `public/fonts`.

## Add the page head (Pavithira)

`Base.astro` must contain this tag. Without it, phones show a shrunken desktop page.

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

## Run the project (both)

```bash
git clone <repository address>
cd kinetix-portfolio
npm install
npm run dev
```

## Create the test link (Saagiththika)

1. Connect the GitHub repository to Netlify.
2. Set the build command to `npm run build`.
3. Set the publish folder to `dist`.
4. Hide the test site from search engines.
5. Send the link to Pavithira and Dayaleeswaran.

Check Netlify's current terms when you create the account.

## Test the birds (Saagiththika)

1. Copy the `.js` file from the mockup's `assets` folder and name it `flight.js`.
2. Make a small test page with one canvas, using the code in [phase-03-birds.md](phase-03-birds.md).
3. Open it on a real Android phone.
4. Write down the phone model and whether the movement is smooth.
