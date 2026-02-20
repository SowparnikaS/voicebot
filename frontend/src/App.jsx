import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import LessonView from './pages/LessonView';
import ConversationView from './components/ConversationView';
import VocabularyDrills from './components/VocabularyDrills';
import ProgressView from './components/ProgressView';
import Settings from './pages/Settings';
import { LanguageProvider } from './contexts/LanguageContext';
import { ProgressProvider } from './contexts/ProgressContext';

function App() {
  return (
    <LanguageProvider>
      <ProgressProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/learn" element={<LessonView />} />
              <Route path="/conversation" element={<ConversationView />} />
              <Route path="/vocabulary" element={<VocabularyDrills />} />

              <Route path="/progress" element={<ProgressView />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </Layout>
        </Router>
      </ProgressProvider>
    </LanguageProvider>
  );
}

export default App;
