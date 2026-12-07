---
title: Bootstrap Accessibility and SEO
sidebar_position: 92
---

# Bootstrap Accessibility and SEO

## What you will learn

- What accessibility (a11y) and SEO mean
- Which Bootstrap classes help screen reader users and keyboard users
- Which tags help Google understand your page
- A complete page that is accessible and SEO friendly

## 1. Theory

### What is accessibility?

Accessibility means that **everyone** can use your website, including people who:

- cannot see well or at all and use a **screen reader** (software that reads the page aloud),
- cannot use a mouse and move with the **keyboard** (Tab and Enter),
- have weak eyesight and need strong **color contrast**,
- use a phone with a small screen.

Bootstrap already gives you a good start, but you must still do your part.

### What is SEO?

SEO (Search Engine Optimization) means making your page easy for Google and other search engines to understand, so it can appear in search results. Good SEO and good accessibility share many rules: a clear title, proper headings, text for images and fast loading.

### The rules in short

| Rule | Why |
|---|---|
| Set `lang` on the `html` tag | Screen readers pronounce words correctly. Search engines know the language |
| Write a unique `title` and a `meta description` | Shown in Google results |
| Use one `h1`, then `h2`, `h3` in order | Gives a clear outline |
| Use semantic tags: `header`, `nav`, `main`, `section`, `footer` | Tells browsers and robots what each part is |
| Give every `img` an `alt` text | Screen readers and Google read it |
| Label every form field | Screen readers know what to ask |
| Keep strong color contrast (at least 4.5 to 1 for normal text) | Easy to read |
| Never remove the focus outline | Keyboard users need to see where they are |

## 2. Practical: Bootstrap helpers for accessibility

### `visually-hidden`

Hides text from the screen but keeps it for screen readers. Good for icon-only buttons.

```html
<button type="button" class="btn btn-outline-danger">
  <span aria-hidden="true">&times;</span>
  <span class="visually-hidden">Delete item</span>
</button>
```

**What you will see:** a button with an "x" only. A screen reader says "Delete item, button".

### `visually-hidden-focusable` for a skip link

A skip link lets keyboard users jump past the menu straight to the main content. It appears only when a user presses Tab.

```html
<a class="visually-hidden-focusable" href="#main">Skip to main content</a>
```

### `aria-label` for controls without text

```html
<button type="button" class="btn-close" aria-label="Close"></button>
```

### `role="alert"` for messages

```html
<div class="alert alert-danger" role="alert">Please enter a valid email.</div>
```

A screen reader reads an alert as soon as it appears.

## 3. Examples

### Example 1: Head section with SEO tags

```html
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ali Khan - Web Developer Portfolio</title>
  <meta name="description" content="Portfolio of Ali Khan, a web developer who builds fast, responsive websites with HTML, CSS and Bootstrap.">
  <link rel="canonical" href="https://example.com/">

  <meta property="og:title" content="Ali Khan - Web Developer Portfolio">
  <meta property="og:description" content="Responsive websites built with HTML, CSS and Bootstrap.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://example.com/">

  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
```

- `title` is the blue link text in Google. Keep it clear and under about 60 characters.
- `description` is the small text below it. Keep it under about 160 characters.
- `canonical` tells Google the main address of the page.
- The `og:` lines (Open Graph) control how your link looks when shared on social apps.
- Replace `example.com` with your real address.

### Example 2: A complete accessible page

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Learn Bootstrap - Accessible Demo</title>
  <meta name="description" content="A small demo page that shows an accessible and search friendly layout built with Bootstrap 5.">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
  <a class="visually-hidden-focusable" href="#main">Skip to main content</a>

  <header>
    <nav class="navbar navbar-expand-lg bg-body-tertiary" aria-label="Main navigation">
      <div class="container">
        <a class="navbar-brand" href="#">LearnSite</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="menu">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item"><a class="nav-link active" aria-current="page" href="#main">Home</a></li>
            <li class="nav-item"><a class="nav-link" href="#contact">Contact</a></li>
          </ul>
        </div>
      </div>
    </nav>
  </header>

  <main id="main" class="container py-5">
    <h1>Learn Bootstrap</h1>
    <p class="lead">Short lessons for beginners.</p>

    <section aria-labelledby="contact-title" id="contact" class="mt-5">
      <h2 id="contact-title">Contact us</h2>
      <form>
        <div class="mb-3">
          <label for="email" class="form-label">Email address</label>
          <input type="email" class="form-control" id="email" autocomplete="email" required>
        </div>
        <button type="submit" class="btn btn-primary">Send</button>
      </form>
    </section>
  </main>

  <footer class="bg-body-tertiary py-3 text-center">
    <small>&copy; 2026 LearnSite</small>
  </footer>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
```

**What you will see:** a normal looking page with a top menu, a heading, an email form and a footer. If you press the Tab key right after the page loads, a "Skip to main content" link appears at the top. A screen reader announces each part (navigation, main, form, footer) clearly.

### Example 3: Images

```html
<img src="images/team.jpg" class="img-fluid rounded" alt="Three students working on laptops in a classroom" width="800" height="533" loading="lazy">
```

- `alt` describes the picture. If an image is only decoration, use `alt=""`.
- `width` and `height` stop the page from jumping while the image loads.
- `loading="lazy"` loads the image only when the user scrolls near it. Do not use it for the very first image at the top of the page.
- `img-fluid` makes it shrink on small screens.

### Example 4: Check your page

1. Press **Tab** many times. Can you reach every link and button? Can you always see where you are?
2. Zoom the browser to 200 percent. Does the page still work?
3. In Chrome, open DevTools, go to **Lighthouse**, and run the Accessibility and SEO checks. Fix the items it lists.

## Common mistakes

- Using a heading just to make text big. Use `fs-*` or `display-*` classes for size and keep the heading order correct.
- Using light grey text on a white background. It is hard to read.
- Missing `alt` on images.
- Using a clickable `div` instead of a `button` or `a`. Keyboard users cannot reach it.
- Removing the focus outline with CSS.
- Giving every page the same `title`.

## Key points

- Accessibility helps everyone, and it also helps SEO.
- Always set `lang`, `title`, `meta description` and `meta viewport`.
- Use semantic tags and a correct heading order.
- Use `visually-hidden`, `aria-label` and `role="alert"` where needed.
- Test with the keyboard and with Lighthouse.

## Practice questions

1. What does the Bootstrap class `visually-hidden` do?
2. Why should every form field have a `label`?
3. How many `h1` tags should a page normally have?
4. What is the use of `meta description`?
5. When should you write `alt=""`?

<details>
<summary>Show answers</summary>

1. It hides the content visually but keeps it available to screen readers.
2. A screen reader reads the label so the user knows what to type, and clicking the label focuses the field.
3. One.
4. It is the short summary that search engines often show under your page title in the results.
5. When the image is only decoration and gives no information.

</details>
