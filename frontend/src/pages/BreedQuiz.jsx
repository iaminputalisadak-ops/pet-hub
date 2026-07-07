import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo';
import { quizQuestions, breeds } from '../data/breedQuiz';

function scoreBreeds(answers) {
  const selectedTags = answers.flatMap((option) => option.tags);

  return breeds
    .map((breed) => {
      const matches = breed.tags.filter(
        (tag) => tag === 'any' || selectedTags.includes(tag)
      ).length;
      return { ...breed, score: matches };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

export default function BreedQuiz() {
  useSeo({
    title: 'Dog Breed Selector Quiz UK - Find Your Match',
    description:
      'Take our free dog breed selector quiz to find the best dog breed for your home, lifestyle, and experience level in the UK.',
  });

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);

  const isFinished = step >= quizQuestions.length;
  const results = isFinished ? scoreBreeds(answers) : [];

  const choose = (option) => {
    setAnswers((prev) => [...prev, option]);
    setStep((prev) => prev + 1);
  };

  const restart = () => {
    setAnswers([]);
    setStep(0);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="page-icon">🐕</span>
          <h1>Dog Breed Selector Quiz</h1>
          <p>Answer a few quick questions to discover dog breeds that suit your lifestyle.</p>
        </div>
      </section>

      <section className="section">
        <div className="container quiz-container">
          {!isFinished ? (
            <div className="quiz-card">
              <div className="quiz-progress">
                <div
                  className="quiz-progress-bar"
                  style={{ width: `${(step / quizQuestions.length) * 100}%` }}
                />
              </div>
              <span className="quiz-step">
                Question {step + 1} of {quizQuestions.length}
              </span>
              <h2>{quizQuestions[step].question}</h2>
              <div className="quiz-options">
                {quizQuestions[step].options.map((option) => (
                  <button
                    key={option.label}
                    className="quiz-option"
                    onClick={() => choose(option)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="quiz-results">
              <h2>Your Top Breed Matches</h2>
              <p className="quiz-results-intro">
                Based on your answers, these breeds could be a great fit. Always research a
                breed's needs and consider rescue dogs before making a decision.
              </p>
              <div className="grid grid-2">
                {results.map((breed) => (
                  <article key={breed.name} className="breed-card">
                    <span className="breed-emoji">{breed.emoji}</span>
                    <h3>{breed.name}</h3>
                    <p>{breed.summary}</p>
                  </article>
                ))}
              </div>
              <div className="quiz-actions">
                <button className="btn btn-primary" onClick={restart}>Retake Quiz</button>
                <Link to="/category/dog-supplies" className="btn btn-outline">
                  Shop Dog Supplies
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
