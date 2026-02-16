import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import PhoneLogin from './pages/Auth/PhoneLogin';
import DoctorDashboard from './pages/Dashboard/DoctorDashboard';

import ASHADashboard from './pages/Dashboard/ASHADashboard';

import RegisterPatient from './pages/Auth/RegisterPatient';

import PatientDashboard from './pages/Dashboard/PatientDashboard';

import VideoCall from './pages/Consultation/VideoCall';

import SymptomChecker from './pages/Consultation/SymptomChecker';

import PharmacyDashboard from './pages/Dashboard/PharmacyDashboard';

function App() {
    return (
        <BrowserRouter>
            <div className="app-container">
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/auth/login" element={<PhoneLogin />} />
                    <Route path="/auth/register" element={<RegisterPatient />} />
                    <Route path="/dashboard/patient" element={<PatientDashboard />} />
                    <Route path="/dashboard/doctor" element={<DoctorDashboard />} />
                    <Route path="/dashboard/asha" element={<ASHADashboard />} />
                    <Route path="/dashboard/pharmacy" element={<PharmacyDashboard />} />
                    <Route path="/consultation/symptom-checker" element={<SymptomChecker />} />
                    <Route path="/consultation/:id/video" element={<VideoCall />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
