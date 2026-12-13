# BMI Calculator

Assignment 1 · Server-Side Programming Fundamentals with Node.js

**Student** Rakhat Tazhmaganbetov

**Group** SE-2508

## Objective

Build an Express application that serves an HTML form, reads and validates a POST request, calculates Body Mass Index (BMI), and returns the result as an HTML page.

## Run locally

Install Node.js and npm, then run these commands from the repository directory.

```sh
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000). Enter weight in kilograms and height in meters.

## Implementation report

### 1. Project setup and the GET route

The project was initialized with `npm init -y`. Express is listed in `package.json`, and `package-lock.json` records the exact dependencies. `npm start` runs `index.js`, which listens on port `3000` by default. `GET /` serves the calculator form from `index.html`.

![Terminal showing the Express installation and the server listening on port 3000](screenshots/01-express-setup.png)

![Calculator form served by GET /](screenshots/01-project-and-form.png)

### 2. POST request and BMI calculation

The form sends `weight` and `height` to `POST /calculate-bmi`. `express.urlencoded({ extended: true })` parses the submission into `req.body`. The server divides weight by height squared and renders the value and category beneath the form. For `70 kg` and `1.75 m`, the result is `22.86`, classified as **Normal weight**.

![Successful calculation showing a BMI of 22.86](screenshots/02-calculation.png)

| Category | BMI range |
| --- | --- |
| Underweight | Below 18.5 |
| Normal weight | 18.5 to below 25 |
| Overweight | 25 to below 30 |
| Obese | 30 or above |

The assignment's printed ranges leave gaps before `25` and `30`. This implementation uses continuous intervals so every valid BMI has a category. It classifies the unrounded BMI and normally displays two decimal places. It shows extra precision when rounding would move the displayed number into a different range or round a positive value to zero.

### 3. Input validation

The form requires both fields and uses numeric input controls. The server independently requires one finite, positive number per field. Empty, zero, negative, non-numeric and repeated values are rejected. An invalid submission returns HTTP `400` and a message below the form.

![Validation message after submitting a weight of zero](screenshots/03-invalid-input.png)

### 4. Responsive styling

`public/styles.css` styles the form, results and category guide. Each category has its own color and a visible text label. The two-column desktop layout stacks on narrow screens.

![Mobile layout showing the amber Overweight result](screenshots/04-responsive-layout.png)

## Project structure

| Path | Purpose |
| --- | --- |
| `index.js` | Server setup, middleware, GET and POST routes, and page rendering |
| `bmi.js` | Numeric input validation and BMI category rules |
| `index.html` | Form and result page template |
| `public/styles.css` | Responsive layout, controls and category colors |
| `screenshots/` | Evidence for each implementation step |

## Verification and reflection

Verification covered all four categories, boundaries at `18.5`, `25` and `30`, the gaps in the printed ranges, and invalid submissions. The form and result were also checked in a desktop and a mobile browser viewport.

The work started with a basic Express server, then added the form, the calculation and server-side error handling. The main lesson was to validate incoming form data on the server, where the same rules apply to requests sent by the browser and requests sent directly to the route. Keeping the category rules in `bmi.js` makes the boundaries easy to review.
