// Validation utilities for LiverCare AI

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
  // At least 8 characters, one uppercase, one lowercase, one number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
};

export const validatePatientId = (patientId: string): boolean => {
  // Assuming patient ID is numeric
  return /^\d+$/.test(patientId);
};

export const validateAge = (age: string): boolean => {
  const ageNum = parseInt(age, 10);
  return !isNaN(ageNum) && ageNum > 0 && ageNum < 120;
};

export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

export const validateNumericRange = (value: string, min: number, max: number): boolean => {
  const num = parseFloat(value);
  return !isNaN(num) && num >= min && num <= max;
};