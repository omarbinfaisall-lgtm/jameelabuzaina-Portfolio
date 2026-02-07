# Jameel Abu Zaina - Portfolio

This is a professional portfolio website built with React and Vite, designed to showcase Jameel's engineering projects and experience.

## Features

-   **Responsive Design:** Works on desktop, tablet, and mobile.
-   **Modern Tech Stack:** React, Vite, Framer Motion for animations.
-   **Dark Theme:** Engineering-focused aesthetic using Navy and Teal.
-   **Dynamic Content:** Project data is separated in `src/data/projects.js` for easy updates.

## Getting Started

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Run Development Server:**
    ```bash
    npm run dev
    ```

3.  **Build for Production:**
    ```bash
    npm run build
    ```

## Customization

### Updating Content
Edit the file `src/data/projects.js` to update:
-   Intro information (Bio, Email, Links)
-   Experience
-   Projects
-   Skills

### Updating Images
Place new images in the `public/assets` folder and update the references in `src/data/projects.js`.
> **Note:** Several images provided were in `.HEIC` format (iPhone). These may not display correctly in all browsers until converted to `.jpg` or `.png`. It is recommended to convert them using an online tool or image editor.

## Deployment to Netlify

1.  Create a GitHub repository and push this code.
2.  Log in to [Netlify](https://www.netlify.com/).
3.  Click "Add new site" -> "Import from existing project".
4.  Connect to GitHub and select your repository.
5.  **Build Settings:**
    -   **Base directory:** (leave empty)
    -   **Build command:** `npm run build`
    -   **Publish directory:** `dist`
6.  Click "Deploy site".

Enjoy your new portfolio!
