import { Navigate, Route, Routes } from 'react-router-dom';
import CreatePage from './pages/CreatePage';
import CardPage from './pages/CardPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CreatePage />} />
      <Route path="/card" element={<CardPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
