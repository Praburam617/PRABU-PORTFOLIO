import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ALERTVISION_PROJECT, CIVICSHIELD_PROJECT } from './data/projects';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/projects/alertvision"
          element={<ProjectDetailPage project={ALERTVISION_PROJECT} />}
        />
        <Route
          path="/projects/civicshield-ai"
          element={<ProjectDetailPage project={CIVICSHIELD_PROJECT} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
