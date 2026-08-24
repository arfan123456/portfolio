# Arfan Portfolio

A modern dark-themed personal portfolio inspired by the screenshots you provided.

## Folder structure

```text
arfan-portfolio/
│
├── index.html
├── style.css
├── script.js
│
└── assets/
    ├── profile.svg
    ├── project-1.svg
    ├── project-2.svg
    ├── project-3.svg
    ├── project-4.svg
    └── Arfan-CV.pdf   <-- add your CV here
```

## How to run

1. Extract the ZIP.
2. Open the folder in VS Code.
3. Open `index.html` with Live Server.

You can also double-click `index.html` and open it in a browser.

## How to add your own photo

Replace:

`assets/profile.svg`

with your own image. Easiest option:

- rename your photo to `profile.jpg`
- put it inside `assets`
- change `src="assets/profile.svg"` in `index.html` to `src="assets/profile.jpg"`

## How to add project screenshots

Put your screenshots inside `assets`.

Then open `script.js`.

Every project is an object inside the `projects` array:

```js
{
  title: "My Project",
  description: "Short description of my project.",
  image: "assets/project-1.jpg",
  tags: ["React", "Node.js", "MongoDB"],
  github: "https://github.com/yourusername/project",
  live: "https://your-live-project.com"
}
```

Copy/paste the same format to add more projects.

## Important links to change

Change these in `index.html`:

- GitHub
- LinkedIn
- Email
- Phone
- CV
- Location

Change project links inside `script.js`.

## Included effects

- Smooth scrolling
- Active navbar section
- Mobile responsive menu
- Scroll reveal / slide-up animation
- Project image hover zoom
- Profile image hover zoom
- Card hover animation
- Cursor glow
- Dark/light mode
- Responsive design
- Contact form demo message
