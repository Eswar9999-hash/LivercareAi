// API Service for LiverCare AI
const API_BASE_URL = 'http://localhost:3001';

export interface PatientData {
  Patient_ID: number;
  Name: string;
  email: string;
  Age: number;
  Gender: 'Male' | 'Female' | 'Other';
  Cause_of_Cirrhosis: string;
  Liver_Function_Score: 'Child-Pugh A' | 'Child-Pugh B' | 'Child-Pugh C';
  Albumin_Level: number;
  Bilirubin_Level: number;
  Platelet_Count: number;
  Ascites: 'Yes' | 'No';
  Hepatic_Encephalopathy: 'Yes' | 'No';
  Survival_1_Year: 'Yes' | 'No';
  password: number | string;
  Report_Date: string; 
  riskScore: number;
  id: string;
  Diet_Recommendation: string;
}

// Simple hash function for demonstration - replace with proper bcrypt in production
const hashPassword = (password: string): string => {
  // This is a placeholder - in production use bcrypt or similar
  return btoa(password);
};

// Get patient by ID
export const getPatientById = async (patientId: string): Promise<PatientData | null> => {
  try {
    const response = await fetch(`${API_BASE_URL}/liverData?Patient_ID=${patientId}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.length > 0 ? data[0] : null;
  } catch (error) {
    console.error('Error fetching patient data:', error);
    return null;
  }
};

// Validate patient credentials
export const validatePatientCredentials = async (patientId: string, password: string): Promise<boolean> => {
  try {
    const patient = await getPatientById(patientId);
    if (!patient) return false;
    
    // Handle both string and number passwords
    const storedPassword = String(patient.password);
    const hashedInputPassword = hashPassword(password);
    
    return storedPassword === hashedInputPassword || storedPassword === password;
  } catch (error) {
    console.error('Error validating credentials:', error);
    return false;
  }
};

// Create new patient
export const createPatient = async (patientData: Partial<PatientData>): Promise<PatientData | null> => {
  try {
    // Generate a random ID for the new patient
    const newId = Math.random().toString(36).substr(2, 9);
    
    // Create complete patient object with default values
    const completePatientData: PatientData = {
      Patient_ID: patientData.Patient_ID || 0,
      Name: patientData.Name || `Patient ${patientData.Patient_ID || new Date().getTime()}`,
      email: patientData.email || '',
      Age: patientData.Age || 0,
      Gender: patientData.Gender || 'Other',
      Cause_of_Cirrhosis: patientData.Cause_of_Cirrhosis || 'Unknown',
      Liver_Function_Score: patientData.Liver_Function_Score || 'Child-Pugh A',
      Albumin_Level: patientData.Albumin_Level || 0,
      Bilirubin_Level: patientData.Bilirubin_Level || 0,
      Platelet_Count: patientData.Platelet_Count || 0,
      Ascites: patientData.Ascites || 'No',
      Hepatic_Encephalopathy: patientData.Hepatic_Encephalopathy || 'No',
      Survival_1_Year: patientData.Survival_1_Year || 'Yes',
      password: hashPassword(String(patientData.password)) || '',
      Report_Date: patientData.Report_Date || new Date().toLocaleDateString(),
      riskScore: patientData.riskScore || 0,
      id: patientData.id || newId,
      Diet_Recommendation: patientData.Diet_Recommendation || 'No specific recommendations'
    };

    const response = await fetch(`${API_BASE_URL}/liverData`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(completePatientData)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error creating patient:', error);
    return null;
  }
};

// Get health report data
export const getHealthReportData = async (patientId: string): Promise<PatientData | null> => {
  try {
    const response = await fetch(`${API_BASE_URL}/liverData/?Patient_ID=${patientId}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.length > 0 ? data[0] : null;
  } catch (error) {
    console.error('Error fetching health report data:', error);
    return null;
  }
};