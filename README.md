# Jealene's portfolio

Run (needs Node.js 18, 20 or newer): `npm install`, then `npm run dev`, and open the address shown.

## Customize
- Contact details, links, photo, skills, features, experience: `src/data.js`
- Images: put them in `public/`, then write the file name (e.g. `me.jpg`) in `photo` or as the third item of a feature
- Colors: the variables at the top of `src/styles.css`
- Headline and About text: `src/App.jsx`
- Contact form: without `formEndpoint` it opens the visitor's email app. Create a form at formspree.io and paste its URL to send from the page.

## Deploy
- Vercel or Netlify: push to GitHub, import the repository. Build command `npm run build`, output folder `dist`.
- Or drag the `dist` folder (after `npm run build`) onto app.netlify.com/drop.
