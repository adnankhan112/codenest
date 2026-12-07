---
title: Common Bootstrap Mistakes and How to Fix Them
sidebar_position: 94
---

# Common Bootstrap Mistakes

## What you will learn

- The mistakes that beginners make most often with Bootstrap 5
- Why each mistake happens (theory)
- How to see it (practical) and how to fix it (example)

## 1. Theory

Bootstrap does not show error messages. If you use a wrong class name or forget a file, the page simply looks wrong or a button does nothing. So you must learn to spot the usual causes. Most problems come from four places: missing files, old Bootstrap 4 names, wrong grid structure, and wrong IDs.

## 2. Practical and examples

### Mistake 1: Forgetting the viewport meta tag

**Wrong:** the `head` has no viewport line.

**What you see:** on a phone the page looks like a tiny desktop page, and the responsive classes seem not to work.

**Right:**

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

### Mistake 2: Forgetting the JavaScript file

**Wrong:** only the CSS link is on the page.

**What you see:** the page looks fine, but the navbar hamburger button, modal, dropdown and carousel do nothing.

**Right:** add this just before `</body>`:

```html
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
```

Use the **bundle** file. It already includes Popper, which dropdowns and tooltips need.

### Mistake 3: Using Bootstrap 4 class names

Old tutorials use names that were renamed in Bootstrap 5.

| Old (Bootstrap 4) | New (Bootstrap 5) |
|---|---|
| `ml-auto`, `mr-2` | `ms-auto`, `me-2` |
| `pl-3`, `pr-3` | `ps-3`, `pe-3` |
| `float-left`, `float-right` | `float-start`, `float-end` |
| `text-left`, `text-right` | `text-start`, `text-end` |
| `font-weight-bold` | `fw-bold` |
| `sr-only` | `visually-hidden` |
| `badge badge-primary` | `badge text-bg-primary` |
| `form-group` | `mb-3` |
| `custom-select` | `form-select` |
| `no-gutters` | `g-0` |
| `close` | `btn-close` |
| `data-toggle`, `data-target`, `data-dismiss` | `data-bs-toggle`, `data-bs-target`, `data-bs-dismiss` |

**Wrong:**

```html
<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#demo">Open</button>
```

**What you see:** the button does nothing.

**Right:**

```html
<button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#demo">Open</button>
```

### Mistake 4: A column outside a row

**Wrong:**

```html
<div class="container">
  <div class="col-6">Left</div>
  <div class="col-6">Right</div>
</div>
```

**What you see:** the columns do not sit side by side as expected, and the spacing is wrong.

**Right:** columns always live inside a `row`, and a row lives inside a `container`.

```html
<div class="container">
  <div class="row">
    <div class="col-6">Left</div>
    <div class="col-6">Right</div>
  </div>
</div>
```

**What you will see:** two equal boxes side by side.

### Mistake 5: More than 12 columns in one row

**Wrong:**

```html
<div class="row">
  <div class="col-8">A</div>
  <div class="col-6">B</div>
</div>
```

**What you see:** `B` drops to a new line, because 8 + 6 is more than 12.

**Right:** make the total 12 or less, for example `col-8` and `col-4`. If you want it on purpose, remember that extra columns wrap to the next line.

### Mistake 6: Only one grid size, so the layout never becomes mobile friendly

**Wrong:**

```html
<div class="col-3">Menu</div>
<div class="col-9">Content</div>
```

On a phone, the menu is squeezed into a very narrow strip.

**Right:** start with the full width and add a breakpoint:

```html
<div class="col-12 col-md-3">Menu</div>
<div class="col-12 col-md-9">Content</div>
```

### Mistake 7: A modal or collapse that points to the wrong ID

**Wrong:**

```html
<button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#myModal">Open</button>
<div class="modal fade" id="demoModal" tabindex="-1" aria-hidden="true"> ... </div>
```

**What you see:** nothing happens, because `myModal` and `demoModal` are different.

**Right:** `data-bs-target="#demoModal"` must match `id="demoModal"` exactly, including capital letters. Every `id` on a page must also be unique.

### Mistake 8: Mixing different Bootstrap versions

**Wrong:** CSS from version 5.3 and JavaScript from version 5.1, or a copied link from an old tutorial.

**What you see:** random problems, for example the dark mode does not work, or the menu behaves strangely.

**Right:** use the same version in both links, for example `5.3.3` for both.

### Mistake 9: Editing the Bootstrap file itself

**Wrong:** downloading `bootstrap.min.css` and changing it.

**Why it is bad:** you lose your changes when you update Bootstrap, and the file is hard to read.

**Right:** keep Bootstrap untouched, and write your own `style.css`. Load it after Bootstrap:

```html
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<link href="style.css" rel="stylesheet">
```

### Mistake 10: Images that are too big on small screens

**Wrong:**

```html
<img src="photo.jpg" alt="Our team">
```

**What you see:** a large photo pushes the page wider than the phone screen, so the page scrolls sideways.

**Right:**

```html
<img src="photo.jpg" class="img-fluid" alt="Our team">
```

### Mistake 11: A button inside a form without a type

**Wrong:**

```html
<form>
  <button class="btn btn-secondary">Cancel</button>
</form>
```

**What you see:** clicking "Cancel" submits the form, because the default type of a button inside a form is `submit`.

**Right:**

```html
<form>
  <button type="button" class="btn btn-secondary">Cancel</button>
</form>
```

### Mistake 12: Fixed pixel sizes

**Wrong:**

```html
<div style="width: 900px;">Content</div>
```

**What you see:** on a phone the content is cut off or the page scrolls sideways.

**Right:** use `container`, the grid, or `max-width`:

```html
<div class="container">Content</div>
```

## Key points

- Always add the viewport tag, the CSS link and the JavaScript bundle.
- Check that you are reading Bootstrap 5 examples. Look for `data-bs-` and `ms-` and `me-`.
- Columns go in rows. Rows go in containers. Keep the total at 12 or less per line.
- Make the layout mobile first: `col-12`, then add `col-md-*`.
- Every `data-bs-target` must match a real, unique `id`.
- Never edit the Bootstrap file. Use your own CSS file after it.

## Practice questions

1. Your navbar button does nothing on click. What are the first two things to check?
2. Change `ml-auto` to its Bootstrap 5 name.
3. What is wrong with `data-toggle="modal"`?
4. Why does `col-8` plus `col-6` in one row wrap onto two lines?
5. How do you stop a big image from making the page scroll sideways?

<details>
<summary>Show answers</summary>

1. Check that the Bootstrap JavaScript bundle `script` is on the page, and that the button's `data-bs-target` matches the `id` of the menu.
2. `ms-auto`.
3. It is the Bootstrap 4 name. In Bootstrap 5 it must be `data-bs-toggle="modal"`.
4. A row has 12 columns, and 8 plus 6 is 14, so the second column moves to the next line.
5. Add the class `img-fluid` to the image.

</details>
