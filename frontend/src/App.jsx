import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Setup from './pages/Setup';
import Interview from './pages/Interview';
import Report from './pages/Report';
import Register from './pages/Register';
import Login from './pages/Login';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Setup />} />
                <Route path="/interview" element={<Interview />} />
                <Route path="/report" element={<Report />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
