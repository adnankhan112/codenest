---
title: Bootstrap Exercises and Quiz
sidebar_position: 91
---

# Bootstrap Exercises and Quiz

## What you will learn

- How to practise Bootstrap by building small parts of a page
- How to check your own work
- A 10 question quiz to test what you know

:::tip
Use the starter page from the Modern Bootstrap page (the CSS link in `head` and the JavaScript `script` before `</body>`). Put each solution inside the `container`. Try first, then open the answer.
:::

## 1. Theory: how to practise

1. Read the task.
2. Decide which Bootstrap classes you need (grid, component or utility).
3. Write the HTML and refresh the browser.
4. Make the browser window smaller and bigger to test the responsive behaviour.

## 2. Practical exercises

### Exercise 1: Three equal columns that stack on phones

Make three boxes. On a phone they sit one under the other. From medium screens up, they sit side by side with equal width.

<details>
<summary>Show answer</summary>

```html
<div class="row g-3">
  <div class="col-12 col-md-4">
    <div class="p-3 bg-primary text-white rounded">One</div>
  </div>
  <div class="col-12 col-md-4">
    <div class="p-3 bg-success text-white rounded">Two</div>
  </div>
  <div class="col-12 col-md-4">
    <div class="p-3 bg-danger text-white rounded">Three</div>
  </div>
</div>
```

**What you will see:** three colored boxes. When the window is narrower than 768 px they stack, and above it they sit in one line.

</details>

### Exercise 2: Pricing card

Make a card with a title "Basic Plan", a price, three feature lines and a button.

<details>
<summary>Show answer</summary>

```html
<div class="card text-center" style="max-width: 18rem;">
  <div class="card-header fw-bold">Basic Plan</div>
  <div class="card-body">
    <h2 class="card-title">$9 <small class="text-body-secondary fs-6">per month</small></h2>
    <ul class="list-unstyled my-3">
      <li>1 website</li>
      <li>10 GB storage</li>
      <li>Email support</li>
    </ul>
    <a href="#" class="btn btn-primary w-100">Choose plan</a>
  </div>
</div>
```

**What you will see:** a card with a header, a big price, three lines of features and a full-width blue button.

`w-100` makes the button take the full width. `list-unstyled` removes the bullet points.

</details>

### Exercise 3: Contact form

Build a form with name, email, a message box and a submit button. Every field needs a label.

<details>
<summary>Show answer</summary>

```html
<form>
  <div class="mb-3">
    <label for="name" class="form-label">Name</label>
    <input type="text" class="form-control" id="name" required>
  </div>
  <div class="mb-3">
    <label for="email" class="form-label">Email</label>
    <input type="email" class="form-control" id="email" required>
  </div>
  <div class="mb-3">
    <label for="message" class="form-label">Message</label>
    <textarea class="form-control" id="message" rows="4" required></textarea>
  </div>
  <button type="submit" class="btn btn-primary">Send</button>
</form>
```

**What you will see:** three full-width fields with labels above them, and a blue button. The browser will stop the form if a required field is empty.

Each `label for="..."` matches the `id` of its field. This helps screen readers and also lets users click the label to focus the field.

</details>

### Exercise 4: Alerts and badges

Show a green success message and a heading with a small "New" badge.

<details>
<summary>Show answer</summary>

```html
<div class="alert alert-success" role="alert">
  Your profile was saved.
</div>

<h2>
  Latest course
  <span class="badge text-bg-primary">New</span>
</h2>
```

**What you will see:** a green message box, then a heading with a small blue "New" tag next to it.

In Bootstrap 5, badges use `text-bg-primary`. The old `badge-primary` belongs to Bootstrap 4.

</details>

### Exercise 5: Show and hide by screen size

Show the text "Big screen" only on medium screens and up, and the text "Small screen" only on screens smaller than medium.

<details>
<summary>Show answer</summary>

```html
<p class="d-none d-md-block">Big screen</p>
<p class="d-md-none">Small screen</p>
```

**What you will see:** when the window is wider than 768 px you see "Big screen". When it is narrower you see "Small screen".

`d-none` hides the element. `d-md-block` shows it again from medium up. `d-md-none` hides it from medium up.

</details>

### Exercise 6: Header with the title on the left and a button on the right

<details>
<summary>Show answer</summary>

```html
<div class="d-flex justify-content-between align-items-center border-bottom pb-3">
  <h1 class="h3 m-0">My Dashboard</h1>
  <button type="button" class="btn btn-outline-primary">Log out</button>
</div>
```

**What you will see:** the title on the left, the button on the right, both centered vertically, with a thin line under them.

`d-flex` turns on flexbox. `justify-content-between` pushes the two items to the two ends. `align-items-center` centers them vertically.

</details>

## 3. Quiz (10 questions)

**Q1.** How many columns are in one Bootstrap row?

- a) 6
- b) 10
- c) 12
- d) 16

**Q2.** Which class makes an image shrink to fit its container?

- a) `img-responsive`
- b) `img-fluid`
- c) `img-resize`
- d) `img-auto`

**Q3.** Which attribute opens a modal in Bootstrap 5?

- a) `data-toggle="modal"`
- b) `data-open="modal"`
- c) `data-bs-toggle="modal"`
- d) `onclick="modal"`

**Q4.** Which class pushes an item to the right side in a navbar?

- a) `ml-auto`
- b) `ms-auto`
- c) `float-left`
- d) `push-right`

**Q5.** What does `col-lg-3` mean?

- a) Take 3 columns on every screen
- b) Take 3 of 12 columns from large screens (992 px) up
- c) Take 3 pixels
- d) Make the text large

**Q6.** What does `mb-3` do?

- a) Adds a margin at the bottom
- b) Makes the text bold
- c) Adds a border
- d) Makes a button

**Q7.** Which file gives you navbar toggling and modals?

- a) `bootstrap.min.css`
- b) `bootstrap.bundle.min.js`
- c) `jquery.js`
- d) `popper.css`

**Q8.** Which class makes a button blue?

- a) `btn-blue`
- b) `btn-primary`
- c) `button-blue`
- d) `btn-main`

**Q9.** Which tag must be in `head` to make the page work well on phones?

- a) `meta charset`
- b) `meta viewport`
- c) `meta author`
- d) `meta refresh`

**Q10.** How do you turn on dark mode in Bootstrap 5.3?

- a) `data-bs-theme="dark"`
- b) `class="night"`
- c) `theme="dark"`
- d) You cannot

<details>
<summary>Show answers</summary>

1. **c**: 12 columns.
2. **b**: `img-fluid`.
3. **c**: `data-bs-toggle="modal"` (the `bs` part is new in Bootstrap 5).
4. **b**: `ms-auto` (`ml-auto` is Bootstrap 4).
5. **b**: 3 of 12 columns from the large breakpoint up.
6. **a**: it adds a bottom margin.
7. **b**: the JavaScript bundle.
8. **b**: `btn-primary`.
9. **b**: `meta viewport`.
10. **a**: `data-bs-theme="dark"`.

**Your score:** 9 to 10 is excellent. 6 to 8 is good, so read the Modern Bootstrap page again. Below 6, repeat the exercises.

</details>

## Key points

- Practise by changing the window size and watching the layout react.
- Grid + components + utilities cover almost everything you need.
- Always label form fields.
