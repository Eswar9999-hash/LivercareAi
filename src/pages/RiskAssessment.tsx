import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { validateRequired, validateNumericRange, validateAge } from '../utils/validation';

const RiskAssessment = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    bilirubin: '',
    albumin: '',
    plateletCount: '',
    prothrombinTime: '',
    alcoholUse: '',
    familyHistory: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Age validation
    if (!validateRequired(formData.age)) {
      newErrors.age = 'Age is required';
    } else if (!validateAge(formData.age)) {
      newErrors.age = 'Please enter a valid age (1-119)';
    }

    // Gender validation
    if (!validateRequired(formData.gender)) {
      newErrors.gender = 'Gender is required';
    }

    // Bilirubin validation (normal range 0.1-2.0 mg/dL)
    if (!validateRequired(formData.bilirubin)) {
      newErrors.bilirubin = 'Bilirubin level is required';
    } else if (!validateNumericRange(formData.bilirubin, 0.1, 20.0)) {
      newErrors.bilirubin = 'Please enter a valid bilirubin level (0.1-20.0 mg/dL)';
    }

    // Albumin validation (normal range 3.5-5.5 g/dL)
    if (!validateRequired(formData.albumin)) {
      newErrors.albumin = 'Albumin level is required';
    } else if (!validateNumericRange(formData.albumin, 1.0, 10.0)) {
      newErrors.albumin = 'Please enter a valid albumin level (1.0-10.0 g/dL)';
    }

    // Platelet count validation (normal range 150-450 ×10³/µL)
    if (!validateRequired(formData.plateletCount)) {
      newErrors.plateletCount = 'Platelet count is required';
    } else if (!validateNumericRange(formData.plateletCount, 10, 1000)) {
      newErrors.plateletCount = 'Please enter a valid platelet count (10-1000 ×10³/µL)';
    }

    // Prothrombin time validation (normal range 11-13.5 seconds)
    if (!validateRequired(formData.prothrombinTime)) {
      newErrors.prothrombinTime = 'Prothrombin time is required';
    } else if (!validateNumericRange(formData.prothrombinTime, 5, 30)) {
      newErrors.prothrombinTime = 'Please enter a valid prothrombin time (5-30 seconds)';
    }

    // Alcohol use validation
    if (!validateRequired(formData.alcoholUse)) {
      newErrors.alcoholUse = 'Alcohol consumption is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    // Here we would normally send the data to our AI model
    // For now, we'll simulate a response and redirect to the health report
    const patientId = Math.random().toString(36).substr(2, 9);
    navigate(`/health-report/${patientId}`);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Liver Cirrhosis Risk Assessment</h1>
      
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
        <div className="flex items-center">
          <AlertCircle className="h-5 w-5 text-yellow-400 mr-2" />
          <p className="text-sm text-yellow-700">
            Please provide accurate information for the most reliable results. All data is kept confidential.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-md">
        <div className="grid md:grid-cols-2 gap-6">
          <FormField
            label="Age"
            name="age"
            type="number"
            value={formData.age}
            onChange={handleInputChange}
            placeholder="Enter your age"
            error={errors.age}
          />

          <FormField
            label="Gender"
            name="gender"
            type="select"
            value={formData.gender}
            onChange={handleInputChange}
            options={[
              { value: '', label: 'Select gender' },
              { value: 'male', label: 'Male' },
              { value: 'female', label: 'Female' },
              { value: 'other', label: 'Other' }
            ]}
            error={errors.gender}
          />

          <FormField
            label="Total Bilirubin"
            name="bilirubin"
            type="number"
            value={formData.bilirubin}
            onChange={handleInputChange}
            placeholder="mg/dL"
            error={errors.bilirubin}
          />

          <FormField
            label="Serum Albumin"
            name="albumin"
            type="number"
            value={formData.albumin}
            onChange={handleInputChange}
            placeholder="g/dL"
            error={errors.albumin}
          />

          <FormField
            label="Platelet Count"
            name="plateletCount"
            type="number"
            value={formData.plateletCount}
            onChange={handleInputChange}
            placeholder="×10³/µL"
            error={errors.plateletCount}
          />

          <FormField
            label="Prothrombin Time"
            name="prothrombinTime"
            type="number"
            value={formData.prothrombinTime}
            onChange={handleInputChange}
            placeholder="seconds"
            error={errors.prothrombinTime}
          />
        </div>

        <div className="space-y-4">
          <FormField
            label="Alcohol Consumption"
            name="alcoholUse"
            type="select"
            value={formData.alcoholUse}
            onChange={handleInputChange}
            options={[
              { value: '', label: 'Select option' },
              { value: 'none', label: 'None' },
              { value: 'occasional', label: 'Occasional' },
              { value: 'moderate', label: 'Moderate' },
              { value: 'heavy', label: 'Heavy' }
            ]}
            error={errors.alcoholUse}
          />

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="familyHistory"
              name="familyHistory"
              checked={formData.familyHistory}
              onChange={handleInputChange}
              className="h-4 w-4 text-blue-600 rounded border-gray-300"
            />
            <label htmlFor="familyHistory" className="text-gray-700">
              Family history of liver disease
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
        >
          Generate Risk Assessment
        </button>
      </form>
    </div>
  );
};

const FormField = ({ label, name, type, value, onChange, placeholder, options, error }: {
  label: string;
  name: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  placeholder?: string;
  options?: Array<{ value: string; label: string }>;
  error?: string;
}) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
      {label}
    </label>
    {type === 'select' ? (
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      >
        {options?.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    ) : (
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      />
    )}
    {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
  </div>
);

export default RiskAssessment;