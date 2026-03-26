import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Generate from './pages/Generate';
import BlogView from './pages/BlogView';
import Analysis from './pages/Analysis';
import Export from './pages/Export';
import Traffic from './pages/Traffic';
import Features from './pages/Features';
import StressTest from './pages/StressTest';

function App() {
  return (
    <Router>
      <div className="flex h-screen overflow-hidden bg-surface-900 bg-grid">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="min-h-screen">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/generate" element={<Generate />} />
              <Route path="/blog/:id" element={<BlogView />} />
              <Route path="/analysis" element={<Analysis />} />
              <Route path="/export" element={<Export />} />
              <Route path="/traffic" element={<Traffic />} />
              <Route path="/features" element={<Features />} />
              <Route path="/stress-test" element={<StressTest />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
