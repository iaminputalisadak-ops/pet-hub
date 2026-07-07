import { useState } from 'react';
import { useSeo } from '../hooks/useSeo';

const ACTIVITY_FACTORS = {
  dog: {
    low: { label: 'Low (senior / inactive)', factor: 1.4 },
    normal: { label: 'Normal (neutered adult)', factor: 1.6 },
    active: { label: 'Active (regular exercise)', factor: 2.0 },
    working: { label: 'Very active / working', factor: 3.0 },
  },
  cat: {
    low: { label: 'Low (senior / indoor)', factor: 1.2 },
    normal: { label: 'Normal (neutered adult)', factor: 1.4 },
    active: { label: 'Active (playful / outdoor)', factor: 1.6 },
    working: { label: 'Very active', factor: 2.0 },
  },
};

const CALORIES_PER_GRAM = 3.5;

export default function PetFoodCalculator() {
  useSeo({
    title: 'Pet Food Calculator UK - Daily Feeding Amount',
    description:
      'Free UK pet food calculator. Estimate how many calories and grams of food your dog or cat needs each day based on weight and activity level.',
  });

  const [petType, setPetType] = useState('dog');
  const [weight, setWeight] = useState('');
  const [activity, setActivity] = useState('normal');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const calculate = (e) => {
    e.preventDefault();
    setError('');

    const kg = parseFloat(weight);
    if (!Number.isFinite(kg) || kg <= 0 || kg > 120) {
      setError('Please enter a valid weight between 0.1 and 120 kg.');
      setResult(null);
      return;
    }

    const rer = 70 * Math.pow(kg, 0.75);
    const factor = ACTIVITY_FACTORS[petType][activity].factor;
    const calories = Math.round(rer * factor);
    const grams = Math.round(calories / CALORIES_PER_GRAM);

    setResult({ calories, grams });
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="page-icon">🍽</span>
          <h1>Pet Food Calculator</h1>
          <p>
            Estimate your dog or cat's daily food needs based on their weight and
            activity level. Always confirm with your vet for pets with health conditions.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container tool-grid">
          <form onSubmit={calculate} className="tool-form">
            <div className="form-group">
              <label htmlFor="petType">Pet type</label>
              <select
                id="petType"
                value={petType}
                onChange={(e) => {
                  setPetType(e.target.value);
                  setActivity('normal');
                }}
              >
                <option value="dog">Dog</option>
                <option value="cat">Cat</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="weight">Weight (kg)</label>
              <input
                id="weight"
                type="number"
                step="0.1"
                min="0.1"
                max="120"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="e.g. 12"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="activity">Activity level</label>
              <select
                id="activity"
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
              >
                {Object.entries(ACTIVITY_FACTORS[petType]).map(([key, item]) => (
                  <option key={key} value={key}>{item.label}</option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn-primary">Calculate</button>
            {error && <p className="form-status error">{error}</p>}
          </form>

          <div className="tool-result">
            {result ? (
              <>
                <h2>Estimated Daily Needs</h2>
                <div className="result-stat">
                  <span className="result-value">{result.calories}</span>
                  <span className="result-label">calories / day (kcal)</span>
                </div>
                <div className="result-stat">
                  <span className="result-value">{result.grams} g</span>
                  <span className="result-label">
                    dry food / day (approx. at {CALORIES_PER_GRAM} kcal/g)
                  </span>
                </div>
                <p className="tool-note">
                  This is a general estimate. Check the feeding guide on your pet food
                  packaging, as calorie density varies by brand, and consult your vet for
                  puppies, kittens, pregnant pets, or those with medical needs.
                </p>
              </>
            ) : (
              <div className="tool-placeholder">
                <span>🐾</span>
                <p>Enter your pet's details to see their recommended daily food amount.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
