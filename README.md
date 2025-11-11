# LiverCare AI - Liver Cirrhosis Prediction System

LiverCare AI is a web application designed to predict liver cirrhosis risk using advanced AI algorithms. This system allows patients to input their health data and receive personalized risk assessments and recommendations.

## Features

- **Risk Assessment**: Patients can input their health data to receive a liver cirrhosis risk prediction
- **Patient Portal**: Secure login system for patients to access their health records
- **Health Reports**: Detailed reports with risk scores, findings, and recommendations
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Technical Improvements

### 1. Security Enhancements
- Implemented password hashing (placeholder implementation - should use bcrypt in production)
- Improved session management
- Added input validation

### 2. Code Structure & Organization
- Created a dedicated services layer for API calls (`src/services/api.ts`)
- Implemented centralized form validation utilities (`src/utils/validation.ts`)
- Improved component structure and separation of concerns

### 3. User Experience
- Enhanced form validation with real-time error feedback
- Improved error handling and user notifications
- Better responsive design for mobile devices

### 4. Performance
- Optimized component rendering
- Centralized API service to reduce duplicate code
- Improved data fetching patterns

## Project Structure

```
src/
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── Footer.tsx          # Footer component
│   └── Navbar.tsx          # Navigation bar
├── pages/
│   ├── About.tsx           # About page
│   ├── Contact.tsx         # Contact page
│   ├── HealthReport.tsx    # Health report display
│   ├── Home.tsx            # Homepage
│   ├── Login.tsx           # Authentication
│   ├── PatientDetails.tsx  # Patient information
│   ├── RiskAssessment.tsx  # Risk assessment form
│   └── patient.type.ts     # Patient type definitions
├── services/
│   └── api.ts              # API service layer
├── utils/
│   └── validation.ts       # Form validation utilities
├── App.tsx                 # Main application component
├── index.css               # Global styles
└── main.tsx                # Application entry point
```

## Setup and Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Start the mock API server:
   ```bash
   npm run server
   ```

## Development Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint
- `npm run server` - Start the JSON server mock API

## API Endpoints

The application uses a mock API via `json-server` with the following endpoints:
- `GET /liverData` - Retrieve patient data
- `POST /liverData` - Create new patient records
- `GET /liverData?Patient_ID={id}` - Retrieve specific patient data

## Future Improvements

1. **Enhanced Security**:
   - Implement proper password hashing with bcrypt
   - Add JWT-based authentication
   - Implement CSRF protection

2. **Advanced Features**:
   - Add patient history tracking
   - Implement doctor/patient communication features
   - Add appointment scheduling

3. **Performance Optimization**:
   - Implement code splitting and lazy loading
   - Add caching strategies
   - Optimize images and assets

4. **Testing**:
   - Add unit tests for components and services
   - Implement integration tests
   - Add end-to-end testing

5. **Accessibility**:
   - Improve ARIA labels
   - Enhance keyboard navigation
   - Add screen reader support

## Technologies Used

- React 18 with TypeScript
- Vite as build tool
- Tailwind CSS for styling
- Framer Motion for animations
- React Router for navigation
- json-server for mock API
- jspdf for PDF generation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.