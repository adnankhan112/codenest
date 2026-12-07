---
title: Build a Bootstrap Project - Personal Portfolio Website (Zero to Live)
sidebar_position: 93
---

# Build a Bootstrap Project: Personal Portfolio Website

## What you will learn

- How to plan and build a complete portfolio website with Bootstrap 5
- How to use the navbar, hero, cards, progress bars and a dark mode button together
- How to publish the site for free on GitHub Pages
- How to present it on your CV

## 1. Theory

### Why a portfolio website?

When you apply for an internship or a job, a link to your own website is stronger than a list of words on a CV. It shows that you can build and publish something real. A portfolio website is also the best first project, because it is yours: your name, your skills, your work.

### What the site will have

| Section | Bootstrap parts used |
|---|---|
| Top menu (sticks while scrolling) | `navbar`, `sticky-top`, collapse button |
| Hero (name, role, buttons) | utilities, a small custom CSS gradient |
| About me | grid, text utilities |
| Skills | `progress` bars |
| Projects | responsive grid of `card` components |
| Contact | buttons with `mailto:` and social links |
| Dark mode button | `data-bs-theme` and a small JavaScript |

### Folder plan

```text
portfolio/
  index.html
  style.css
```

You need no tools to install. A text editor (VS Code) and a browser are enough.

## 2. Practical: build it step by step

### Step 1: Create the folder

In the VS Code terminal (PowerShell):

```powershell
mkdir portfolio
```

```powershell
cd portfolio
```

### Step 2: Create `index.html`

Create a file named `index.html` and paste this whole code. Then replace the placeholder text ("Your Name", the email, the links) with your own details.

```html
<!doctype html>
<html lang="en" data-bs-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Your Name - Web Developer Portfolio</title>
  <meta name="description" content="Portfolio of Your Name, a student web developer. See my skills, projects and contact details.">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="style.css" rel="stylesheet">
</head>
<body>
  <a class="visually-hidden-focusable" href="#main">Skip to main content</a>

  <header class="sticky-top">
    <nav class="navbar navbar-expand-lg bg-body-tertiary border-bottom" aria-label="Main navigation">
      <div class="container">
        <a class="navbar-brand fw-bold" href="#home">Your Name</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
            <li class="nav-item"><a class="nav-link" href="#about">About</a></li>
            <li class="nav-item"><a class="nav-link" href="#skills">Skills</a></li>
            <li class="nav-item"><a class="nav-link" href="#projects">Projects</a></li>
            <li class="nav-item"><a class="nav-link" href="#contact">Contact</a></li>
            <li class="nav-item ms-lg-3">
              <button id="themeToggle" type="button" class="btn btn-outline-secondary btn-sm">Dark mode</button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>

  <main id="main">
    <section id="home" class="hero text-center py-5">
      <div class="container py-5">
        <div class="avatar" aria-hidden="true">YN</div>
        <h1 class="display-4 fw-bold">Hi, I am Your Name</h1>
        <p class="lead mb-4">Student web developer who builds fast and responsive websites.</p>
        <a href="#projects" class="btn btn-light btn-lg me-2">See my work</a>
        <a href="#contact" class="btn btn-outline-light btn-lg">Contact me</a>
      </div>
    </section>

    <section id="about" class="py-5">
      <div class="container">
        <h2 class="mb-4">About me</h2>
        <div class="row g-4">
          <div class="col-12 col-md-8">
            <p>I am a student who loves building things for the web. I am learning HTML, CSS, JavaScript and Bootstrap, and I enjoy turning an idea into a working page.</p>
            <p>I am looking for an internship where I can learn from a team and help build real projects.</p>
          </div>
          <div class="col-12 col-md-4">
            <ul class="list-group">
              <li class="list-group-item"><strong>Study:</strong> Your degree or course</li>
              <li class="list-group-item"><strong>City:</strong> Your city</li>
              <li class="list-group-item"><strong>Languages:</strong> English, Urdu</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="skills" class="py-5 bg-body-tertiary">
      <div class="container">
        <h2 class="mb-4">Skills</h2>
        <div class="row g-4">
          <div class="col-12 col-md-6">
            <p class="mb-1">HTML</p>
            <div class="progress" role="progressbar" aria-label="HTML skill level" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100">
              <div class="progress-bar" style="width: 90%">90%</div>
            </div>
          </div>
          <div class="col-12 col-md-6">
            <p class="mb-1">CSS</p>
            <div class="progress" role="progressbar" aria-label="CSS skill level" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100">
              <div class="progress-bar" style="width: 80%">80%</div>
            </div>
          </div>
          <div class="col-12 col-md-6">
            <p class="mb-1">Bootstrap</p>
            <div class="progress" role="progressbar" aria-label="Bootstrap skill level" aria-valuenow="85" aria-valuemin="0" aria-valuemax="100">
              <div class="progress-bar" style="width: 85%">85%</div>
            </div>
          </div>
          <div class="col-12 col-md-6">
            <p class="mb-1">JavaScript</p>
            <div class="progress" role="progressbar" aria-label="JavaScript skill level" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100">
              <div class="progress-bar" style="width: 60%">60%</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="projects" class="py-5">
      <div class="container">
        <h2 class="mb-4">Projects</h2>
        <div class="row g-4">
          <div class="col-12 col-md-6 col-lg-4">
            <div class="card h-100 project-card">
              <div class="card-body d-flex flex-column">
                <h3 class="card-title h5">Project One</h3>
                <p class="card-text">A responsive landing page built with Bootstrap. Replace this text with what you built and what you learned.</p>
                <a href="#" class="btn btn-primary mt-auto">View project</a>
              </div>
            </div>
          </div>
          <div class="col-12 col-md-6 col-lg-4">
            <div class="card h-100 project-card">
              <div class="card-body d-flex flex-column">
                <h3 class="card-title h5">Project Two</h3>
                <p class="card-text">A to-do list app made with JavaScript. Replace this text with your own project.</p>
                <a href="#" class="btn btn-primary mt-auto">View project</a>
              </div>
            </div>
          </div>
          <div class="col-12 col-md-6 col-lg-4">
            <div class="card h-100 project-card">
              <div class="card-body d-flex flex-column">
                <h3 class="card-title h5">Project Three</h3>
                <p class="card-text">A small quiz website. Replace this text with your own project.</p>
                <a href="#" class="btn btn-primary mt-auto">View project</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="contact" class="py-5 bg-body-tertiary text-center">
      <div class="container">
        <h2 class="mb-3">Contact</h2>
        <p class="mb-4">Want to work together or just say hello? Send me an email.</p>
        <a href="mailto:you@example.com" class="btn btn-primary btn-lg me-2">Email me</a>
        <a href="https://github.com/your-username" class="btn btn-outline-secondary btn-lg">GitHub</a>
      </div>
    </section>
  </main>

  <footer class="py-4 text-center border-top">
    <small>&copy; 2026 Your Name. Built with HTML, CSS and Bootstrap.</small>
  </footer>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script>
    const toggle = document.getElementById("themeToggle");
    toggle.addEventListener("click", function () {
      const html = document.documentElement;
      const next = html.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-bs-theme", next);
      toggle.textContent = next === "dark" ? "Light mode" : "Dark mode";
    });
  </script>
</body>
</html>
```

### Step 3: Create `style.css`

Create a file named `style.css` in the same folder:

```css
html {
  scroll-behavior: smooth;
  scroll-padding-top: 5rem;
}

.hero {
  background: linear-gradient(135deg, #0f766e, #134e4a);
  color: #ffffff;
}

.avatar {
  width: 120px;
  height: 120px;
  margin: 0 auto 1.5rem;
  border-radius: 50%;
  background: #ffffff;
  color: #0f766e;
  font-size: 2.5rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.project-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.project-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  .project-card {
    transition: none;
  }
}
```

The file `style.css` is loaded **after** Bootstrap, so your rules can override Bootstrap where needed.

### Step 4: Test on your computer

Open the folder in File Explorer:

```powershell
explorer .
```

Double-click `index.html`.

**What you will see:**

- A menu bar at the top that stays visible while you scroll.
- A dark teal hero section with a round "YN" circle, a big greeting and two buttons.
- Sections for About, Skills (four progress bars), Projects (three cards) and Contact.
- When you click "Dark mode", the whole page changes to dark colors and the button text changes to "Light mode".
- On a phone-size window, the menu turns into a hamburger button and the cards stack in one column.

Resize the browser window to check the responsive behaviour.

### Step 5: Make it yours

1. Replace "Your Name" and "YN" with your name and initials.
2. Write your real about text, study, city and languages.
3. Use honest skill levels.
4. Replace the three project cards with your real projects. Link each one to its GitHub repository.
5. Replace `you@example.com` and `your-username` with your real email and GitHub username.
6. Replace `2026` if the year has changed.

### Step 6: Publish for free on GitHub Pages

First create a new **public** repository on GitHub named `portfolio` (do not add a README). Then run these commands in the `portfolio` folder, one by one. Replace `YOUR-USERNAME` with your GitHub username.

```powershell
git init
```

```powershell
git add .
```

```powershell
git commit -m "My portfolio website"
```

```powershell
git branch -M main
```

```powershell
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
```

```powershell
git push -u origin main
```

Now turn on GitHub Pages in your browser:

1. Open your repository on GitHub.
2. Click **Settings**, then **Pages** in the left menu.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose branch **main** and folder **/ (root)**, then click **Save**.
5. Wait one or two minutes. Your site will be live at:

```text
https://YOUR-USERNAME.github.io/portfolio/
```

Open it in an Incognito window to check. Button names in GitHub's settings can change a little over time, but the idea stays the same: publish from the `main` branch, root folder.

### Step 7: Update the site later

Whenever you change a file, run:

```powershell
git add .
```

```powershell
git commit -m "Update portfolio"
```

```powershell
git push
```

GitHub Pages updates the site after a minute or two.

## 3. Examples: how to show this on your CV

**CV line (copy and edit):**

> Personal Portfolio Website: designed and built a responsive, accessible portfolio with HTML, CSS and Bootstrap 5 (navbar, grid, cards, progress bars, dark mode). Hosted on GitHub Pages. Link: your site address

**Ideas to make it even stronger:**

- Add your real photo with a proper `alt` text.
- Add a downloadable PDF of your CV (a link with the `download` attribute).
- Add a real contact form with a form service (check their current free plan first).
- Run the Chrome Lighthouse check and try for green scores.
- Buy or use a custom domain later if you want.

I could not open this page in a real browser in my own test environment, so I checked the HTML structure by reading and with a tag checker, not by viewing it. If something looks wrong on your screen, tell me what you see and I will fix it.

## Common mistakes

- Forgetting the JavaScript `script` line. The menu button and nothing else will fail.
- Saving the file as `index.html.txt`. In File Explorer, turn on "File name extensions" and check.
- Putting `style.css` before the Bootstrap link. Your rules will not override Bootstrap.
- Pushing the repository as private and then wondering why Pages does not work on a free account. Use a public repository.
- Leaving the placeholder text ("Your Name", `you@example.com`) in the live site.

## Key points

- A portfolio is the best first Bootstrap project.
- Use `sticky-top`, `navbar`, `card`, `progress` and the grid together.
- Custom CSS goes after Bootstrap.
- `data-bs-theme` switches between light and dark mode.
- GitHub Pages hosts static sites for free.

## Practice questions

1. Which folder files does this project need?
2. Why does `style.css` come after the Bootstrap link?
3. Which attribute does the dark mode button change?
4. Which GitHub setting publishes your site?
5. Add a "Certificates" section with three list items. Which Bootstrap parts would you use?

<details>
<summary>Show answers</summary>

1. `index.html` and `style.css`.
2. Later CSS wins when two rules are equally strong, so your styles can override Bootstrap.
3. `data-bs-theme` on the `html` element.
4. Settings, then Pages, then Source: Deploy from a branch, branch `main`, folder root.
5. A `section` with an `h2`, and a `list-group` with three `list-group-item` entries. Add a link to it in the navbar with the same `id`.

</details>
