import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Setup from './pages/Setup';
import Interview from './pages/Interview';
import Report from './pages/Report';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Setup />} />
                <Route path="/interview" element={<Interview />} />
                <Route path="/report/:id" element={<Report />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
