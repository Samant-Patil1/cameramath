import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.tsx';
import PracticeScreen from './screens/PracticeScreen.tsx';
import QuestionDetailScreen from './screens/QuestionDetailScreen.tsx';
import CameraScreen from './screens/CameraScreen.tsx';
import SavedScreen from './screens/SavedScreen.tsx';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<PracticeScreen />} />
        <Route path="/practice" element={<PracticeScreen />} />
        <Route path="/practice/:id" element={<QuestionDetailScreen />} />
        <Route path="/camera" element={<CameraScreen />} />
        <Route path="/saved" element={<SavedScreen />} />
      </Routes>
    </Layout>
  );
}
