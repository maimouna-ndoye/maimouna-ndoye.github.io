# Maimouna Ndoye — Data Scientist Portfolio

A modern, responsive, and bilingual personal portfolio built with **HTML, CSS, and JavaScript**. The portfolio presents Maimouna Ndoye's profile as a Data Scientist and AI Research Enthusiast, with sections for projects, hackathons, certificates, leadership, community giveback, skills, education, and contact.

## Live Preview

Open `index.html` directly in a browser, or use the **Live Server** extension in VS Code for a better development experience.

## Features

- Responsive portfolio layout
- English/French language switch
- Smooth scroll and scroll progress bar
- Typing animation in the hero section
- Delba-inspired highlighted text style
- Project cards with technical tags
- Hackathons and awards section
- Certificate cards with image and credential links
- Community giveback cards with photo galleries
- Social and contact links
- CV button connected to Google Drive

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Google Fonts: Inter

## Project Structure

```text
maimouna-portfolio/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── assets/
    ├── profile.jpeg
    ├── FVR.jpeg
    │
    ├── certificates/
    │   ├── coursera-ml.png
    │   ├── nvidia-deep-learning.jpeg
    │   ├── forcen-cybersecurity.png
    │   ├── forcen-web3.png
    │   └── forcen-ai.png
    │
    ├── giveback/
    │   ├── mbour-cleaning-1.jpeg
    │   ├── cem-gouye-mouride-1.jpeg
    │   ├── cem-gouye-mouride-2.jpeg
    │   ├── ai-training-1.jpeg
    │   └── IMG_5272.jpeg
    │
    └── hackathons/
        ├── forcen-hackathon.png
        ├── bignona-hackathon.jpeg
        └── aims-fintech-award.jpg
```

## How to Run Locally

1. Download or clone this project.
2. Open the folder in VS Code.
3. Install the **Live Server** extension if you do not already have it.
4. Right-click `index.html`.
5. Select **Open with Live Server**.

## How to Customize

### Change Profile Photo

Replace the file below with your own image:

```text
assets/profile.jpeg
```

Keep the same file name to avoid changing the HTML.

### Change CV Link

In `index.html`, find the CV button inside the hero section and replace the Google Drive URL:

```html
<a href="YOUR_GOOGLE_DRIVE_CV_LINK" target="_blank" rel="noopener noreferrer" class="btn secondary-btn">
  View CV
</a>
```

If you want people to request access to your CV, keep the file restricted in Google Drive.

### Add Certificate Links

In the Certificates section, replace `href="#"` with the real certificate link:

```html
<a href="YOUR_CERTIFICATE_LINK" target="_blank">View Credential</a>
```

### Add a New Certificate

Copy and paste one certificate card inside the `certificate-grid`:

```html
<article class="certificate-card">
  <div class="certificate-image" style="--image: url('assets/certificates/new-certificate.png');">
    <span>Provider</span>
  </div>
  <div class="certificate-content">
    <h3>Certificate Name</h3>
    <p>Provider</p>
    <a href="YOUR_CERTIFICATE_LINK" target="_blank">View Credential</a>
  </div>
</article>
```

### Add a New Giveback Activity

Copy and paste one giveback card inside the `giveback-grid`:

```html
<article class="giveback-card">
  <div class="mini-gallery">
    <div class="gallery-photo" style="--image: url('assets/giveback/photo-1.jpeg');"></div>
    <div class="gallery-photo" style="--image: url('assets/giveback/photo-2.jpeg');"></div>
  </div>
  <div class="giveback-content">
    <h3>Activity Title</h3>
    <p>Short description of the activity.</p>
  </div>
</article>
```

### Change Colors

Open `style.css` and edit the variables at the top:

```css
:root {
  --pink: #f4b8cf;
  --blue: #7ba7c7;
  --dark: #18181b;
}
```

## Notes Before Deployment

Before publishing the portfolio, replace all placeholder links:

- X / Twitter link
- Certificate credential links
- Any other `href="#"` links

## Suggested Deployment

This project can be deployed easily using:

- GitHub Pages
- Netlify
- Vercel

For GitHub Pages, upload the project to a GitHub repository, then enable Pages from the repository settings.

## Author

**Maimouna Ndoye**  
Data Scientist & AI Research Enthusiast  
AIMS Senegal
