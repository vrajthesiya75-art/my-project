// MultiStepForm.jsx
import React, { useState } from 'react';
// import PersonalDetailsForm from './pages/PersonalDetailsForm';
import './StepsNavigator.css'; // Reuse the same CSS
import PersonalDetailsForm from '../../pages/PersonalDetailsform';


const stepsData = [
  { number: 1, title: 'Personal Details' },
  { number: 2, title: 'Employment History' },
  { number: 3, title: 'Reference Checks' },
  { number: 4, title: 'Other Details' },
  { number: 5, title: 'Monitoring' },
];

const MultiStepForm = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const handleStepClick = (stepNumber) => {
  if (stepNumber ===  1,2,3,4,5) {
    setCurrentStep(stepNumber);
  }
};

  

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Stepper */}
      <div className="stepper-wrapper-no-slider">
        <div className="steps-container-no-slider">
          {stepsData.map((step, index) => (
            <div
              key={step.number}
              className="step-item-no-slider"
              onClick={() => handleStepClick(step.number)}
            >
              <div
                className={`step-circle-no-slider ${currentStep === step.number ? 'active' : ''}`}
              >
                {step.number}
              </div>
              <p className={`step-title-no-slider ${currentStep === step.number ? 'active' : ''}`}>
                {step.title}
              </p>
              {index < stepsData.length - 1 &&  (
                <svg className="chevron-no-slider" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M9 6l6 6-6 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form Content - Only show current step */}
      <div className="form-content p-8 max-w-4xl mx-auto">
        {currentStep === 1 && <PersonalDetailsForm />}

        {currentStep === 2 && (
          <div className="section">
            <h2 className="text-2xl font-bold mb-6">Employment History</h2>
            <p className="text-gray-300">Employment History form fields go here...</p>
          </div>
        )}

        {currentStep === 3 && (
          <div className="section">
            <h2 className="text-2xl font-bold mb-6">Reference Checks</h2>
            <p className="text-gray-300">Reference Checks form goes here...</p>
          </div>
        )}

        {currentStep === 4 && (
          <div className="section">
            <h2 className="text-2xl font-bold mb-6">Other Details</h2>
            <p className="text-gray-300">Other Details form goes here...</p>
          </div>
        )}

        {currentStep === 5 && (
          <div className="section">
            <h2 className="text-2xl font-bold mb-6">Monitoring</h2>
            <p className="text-gray-300">Monitoring form goes here...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiStepForm;




