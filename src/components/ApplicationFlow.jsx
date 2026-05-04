import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ApplicationTypeSelector from '@/components/ApplicationTypeSelector';
import EmployerInfoForm from '@/components/EmployerInfoForm';
import StudentApplicationForm from '@/components/StudentApplicationForm';

const ApplicationFlow = () => {
  const [step, setStep] = useState(1); // 1: Type Selection, 2: Employer Form (if applicable), 3: Candidate Form
  const [applicationType, setApplicationType] = useState(null);
  const [employerData, setEmployerData] = useState(null);

  const handleTypeSelection = (type) => {
    setApplicationType(type);
    if (type === 'employer') {
      setStep(2); // Go to employer info form
    } else {
      setStep(3); // Go directly to standard candidate application
    }
  };

  const handleEmployerSubmit = (data) => {
    setEmployerData(data);
    setStep(3); // Proceed to candidate form
  };

  const handleBackToTypeSelection = () => {
    setStep(1);
    setApplicationType(null);
    setEmployerData(null);
  };

  const handleBackToEmployerForm = () => {
    setStep(2);
  };

  return (
    <AnimatePresence mode="wait">
      {step === 1 && (
        <motion.div
          key="type-selector"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <ApplicationTypeSelector onSelect={handleTypeSelection} />
        </motion.div>
      )}

      {step === 2 && applicationType === 'employer' && (
        <motion.div
          key="employer-form"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <EmployerInfoForm
            onSubmit={handleEmployerSubmit}
            onBack={handleBackToTypeSelection}
          />
        </motion.div>
      )}

      {step === 3 && (
        <motion.div
          key="student-form"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <StudentApplicationForm
            applicationType={applicationType}
            employerData={employerData}
            onBack={applicationType === 'employer' ? handleBackToEmployerForm : handleBackToTypeSelection}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ApplicationFlow;