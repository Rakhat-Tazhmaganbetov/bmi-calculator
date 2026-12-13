const express = require('express');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const { positiveNumber, bmiCategory } = require('./bmi');

const app = express();
const port = Number(process.env.PORT ?? 3000);
const page = readFileSync(path.join(__dirname, 'index.html'), 'utf8');

app.use(express.urlencoded({ extended: true }));
app.use('/assets', express.static(path.join(__dirname, 'public')));

function renderPage({ weight = '', height = '', feedback = '' } = {}) {
  // Only validated numbers and server-generated markup reach these slots.
  return page.replace('__WEIGHT__', String(weight))
    .replace('__HEIGHT__', String(height))
    .replace('__FEEDBACK__', feedback);
}

app.get('/', (req, res) => {
  res.send(renderPage());
});

app.post('/calculate-bmi', (req, res) => {
  const { weight, height } = req.body ?? {};
  const weightKg = positiveNumber(weight);
  const heightM = positiveNumber(height);
  const values = { weight: weightKg ?? '', height: heightM ?? '' };

  if (weightKg === null || heightM === null) {
    return res.status(400).send(renderPage({
      ...values,
      feedback: '<p class="feedback error" role="alert">Enter a valid weight and height greater than zero.</p>',
    }));
  }

  const bmi = weightKg / heightM ** 2;

  if (!Number.isFinite(bmi) || bmi <= 0) {
    return res.status(400).send(renderPage({
      ...values,
      feedback: '<p class="feedback error" role="alert">The entered values are outside the supported range.</p>',
    }));
  }

  const { label, tone } = bmiCategory(bmi);
  const rounded = bmi.toFixed(2);
  const displayBmi = Number(rounded) === 0 || bmiCategory(Number(rounded)).tone !== tone
    ? String(bmi)
    : rounded;

  res.send(renderPage({
    ...values,
    feedback: `
      <section class="feedback ${tone}" aria-label="BMI result">
        <p class="result-label">Your BMI</p>
        <div class="result-values">
          <strong class="result-number">${displayBmi}</strong>
          <span class="result-category">${label}</span>
        </div>
      </section>`,
  }));
});

const server = app.listen(port);
server.on('listening', () => {
  console.log(`Server running at http://localhost:${server.address().port}`);
});
server.on('error', (error) => {
  console.error(`Could not start the server on port ${port}: ${error.message}`);
  process.exitCode = 1;
});
