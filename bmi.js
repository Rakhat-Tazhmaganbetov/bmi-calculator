function positiveNumber(value) {
  if (typeof value !== 'string' || value.trim() === '') {
    return null;
  }

  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : null;
}

function bmiCategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', tone: 'underweight' };
  if (bmi < 25) return { label: 'Normal weight', tone: 'normal' };
  if (bmi < 30) return { label: 'Overweight', tone: 'overweight' };
  return { label: 'Obese', tone: 'obese' };
}

module.exports = { positiveNumber, bmiCategory };
