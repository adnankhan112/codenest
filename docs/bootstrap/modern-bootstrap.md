---
title: Modern Bootstrap 5 - Theory, Practical and Examples
sidebar_position: 90
---

# Modern Bootstrap 5

## What you will learn

- What Bootstrap is and why people use it
- How to add Bootstrap to a page with a CDN link
- The 12 column grid and the breakpoints
- Navbar, cards, buttons, modal, forms and utility classes
- Dark mode in Bootstrap 5.3

:::info
This page uses **Bootstrap 5.3**. It does not need jQuery. If you see old tutorials with `data-toggle`, `ml-auto` or `form-group`, those are from Bootstrap 4 and will not work here.
:::

## 1. Theory

### What is Bootstrap?

Bootstrap is a free collection of ready-made CSS and JavaScript. Instead of writing all the styles yourself, you add **class names** to your HTML and the page looks good at once.

Bootstrap gives you:

- A **grid** to place things in rows and columns
- **Components**: navbar, card, modal, alert, carousel and more
- **Utilities**: small classes for spacing, colors, text and display
- **Responsive design**: the same page works on phone, tablet and computer

### The grid in one minute

- A `container` keeps your content in the middle with side space.
- A `row` is a horizontal line.
- A row has **12 columns** in total. A `col-6` takes 6 of the 12, which is half the width.

### Breakpoints (screen sizes)

| Name | Class part | Screen width starts at |
|---|---|---|
| Extra small | (none) | 0 |
| Small | `sm` | 576 px |
| Medium | `md` | 768 px |
| Large | `lg` | 992 px |
| Extra large | `xl` | 1200 px |
| XX large | `xxl` | 1400 px |

`col-md-4` means: "from medium screens and bigger, take 4 of 12 columns. On smaller screens, take the full width."

### Utility class names to remember

| Class | Meaning |
|---|---|
| `m-3`, `mt-3`, `mb-3`, `mx-3` | margin (all, top, bottom, left and right) |
| `p-3`, `py-5` | padding |
| `ms-auto`, `me-2` | margin at the start (left) and end (right) |
| `d-flex`, `justify-content-between` | flexbox helpers |
| `text-center`, `fw-bold`, `fs-4` | text align, bold, font size |
| `bg-primary`, `text-white`, `rounded`, `shadow` | color and look |

The numbers 0 to 5 are steps of spacing. `3` is a medium space.

## 2. Practical: your first Bootstrap page

1. Create a folder named `bootstrap-demo`.
2. Create a file `index.html` inside it.
3. Paste this code and save.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My First Bootstrap Page</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
  <div class="container py-5">
    <h1 class="display-5">Hello, Bootstrap!</h1>
    <p class="lead">This page already looks neat.</p>
    <button type="button" class="btn btn-primary">Click me</button>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
```

4. Double-click `index.html` to open it in your browser. You need an internet connection because Bootstrap loads from a CDN.

**What you will see:** a big heading, a lighter paragraph below it, and a blue button, all with nice spacing and a clean font.

Three parts matter here:

- The `meta viewport` line makes the page work properly on phones.
- The `link` in `head` loads the Bootstrap styles.
- The `script` at the end loads the JavaScript for navbar menus, modals and more. The `bundle` file already includes everything it needs.

## 3. Examples

Put each example inside the `container` of your first page.

### Example 1: Responsive grid

```html
<div class="row g-3">
  <div class="col-12 col-md-6 col-lg-4">
    <div class="p-3 bg-primary text-white rounded">Box 1</div>
  </div>
  <div class="col-12 col-md-6 col-lg-4">
    <div class="p-3 bg-success text-white rounded">Box 2</div>
  </div>
  <div class="col-12 col-md-12 col-lg-4">
    <div class="p-3 bg-danger text-white rounded">Box 3</div>
  </div>
</div>
```

**What you will see:**

- Phone: the three boxes stack, one under the other.
- Tablet (medium): Box 1 and Box 2 sit side by side, Box 3 is below them at full width.
- Computer (large): all three boxes sit in one line.

`g-3` adds a space (gutter) between the columns.

### Example 2: Navbar that collapses on phones

```html
<nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container">
    <a class="navbar-brand" href="#">MySite</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="mainNav">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link active" aria-current="page" href="#">Home</a></li>
        <li class="nav-item"><a class="nav-link" href="#">About</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Contact</a></li>
      </ul>
    </div>
  </div>
</nav>
```

**What you will see:** on a big screen, the links sit on the right side of the bar. On a small screen, you see a "hamburger" button, and the links open when you tap it.

The button's `data-bs-target="#mainNav"` must match the `id="mainNav"` of the menu.

### Example 3: Card

```html
<div class="card" style="max-width: 20rem;">
  <div class="card-body">
    <h2 class="card-title h5">Learn Bootstrap</h2>
    <p class="card-text">Build responsive pages quickly with ready-made classes.</p>
    <a href="#" class="btn btn-primary">Start now</a>
  </div>
</div>
```

**What you will see:** a bordered box with rounded corners, a title, a short text and a blue button.

### Example 4: Buttons and alerts

```html
<div class="d-flex flex-wrap gap-2 mb-3">
  <button type="button" class="btn btn-primary">Primary</button>
  <button type="button" class="btn btn-outline-secondary">Outline</button>
  <button type="button" class="btn btn-success btn-lg">Large</button>
  <button type="button" class="btn btn-danger btn-sm">Small</button>
</div>

<div class="alert alert-warning" role="alert">
  Please check your details before you continue.
</div>
```

**What you will see:** four buttons in different colors and sizes, then a yellow message box.

### Example 5: Modal (popup)

```html
<button type="button" class="btn btn-success" data-bs-toggle="modal" data-bs-target="#demoModal">
  Open modal
</button>

<div class="modal fade" id="demoModal" tabindex="-1" aria-labelledby="demoModalLabel" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title fs-5" id="demoModalLabel">Welcome</h2>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        This is a Bootstrap modal.
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
      </div>
    </div>
  </div>
</div>
```

**What you will see:** a green button. When you click it, a popup appears in the middle of the screen with a dark background behind it. The "x" and "Close" buttons close it.

This only works if the Bootstrap JavaScript `script` line is on your page.

### Example 6: Form

```html
<form>
  <div class="mb-3">
    <label for="email" class="form-label">Email address</label>
    <input type="email" class="form-control" id="email" placeholder="name@example.com">
  </div>
  <div class="mb-3">
    <label for="level" class="form-label">Your level</label>
    <select class="form-select" id="level">
      <option>Beginner</option>
      <option>Intermediate</option>
      <option>Advanced</option>
    </select>
  </div>
  <div class="form-check mb-3">
    <input class="form-check-input" type="checkbox" id="news">
    <label class="form-check-label" for="news">Send me news</label>
  </div>
  <button type="submit" class="btn btn-primary">Submit</button>
</form>
```

**What you will see:** a neat form with full width fields, a drop-down list, a checkbox and a button.

### Example 7: Dark mode (Bootstrap 5.3)

Add `data-bs-theme="dark"` to the `html` tag:

```html
<html lang="en" data-bs-theme="dark">
```

**What you will see:** the page background turns dark and the text turns light, with no extra CSS. You can also set it on one part only, for example `div data-bs-theme="dark"`.

## Common mistakes

- Forgetting the `meta viewport` line. The page looks tiny on phones.
- Forgetting the JavaScript `script`. The navbar button and the modal will not work.
- Using Bootstrap 4 names like `ml-auto` and `data-toggle`. Use `ms-auto` and `data-bs-toggle`.
- Putting `col` classes outside a `row`.

## Key points

- Bootstrap = ready-made classes for layout, components and utilities.
- The grid has 12 columns, and `col-md-4` style classes make it responsive.
- Add the CSS in `head` and the JavaScript bundle before `</body>`.
- Use `data-bs-theme="dark"` for dark mode.
- Always check you are reading Bootstrap 5 documentation.

## Practice questions

1. How many columns does one Bootstrap row have?
2. What does `col-md-6` mean?
3. Which class pushes a navbar menu to the right side in Bootstrap 5?
4. Which attribute opens a modal?
5. Which line makes the page work properly on phones?

<details>
<summary>Show answers</summary>

1. 12.
2. From medium screens (768 px) and up, take 6 of the 12 columns (half the width). On smaller screens it takes the full width.
3. `ms-auto`.
4. `data-bs-toggle="modal"` together with `data-bs-target="#modalId"`.
5. `<meta name="viewport" content="width=device-width, initial-scale=1">`

</details>
