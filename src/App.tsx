import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import CheckIn from './pages/CheckIn';
import Wounds from './pages/Wounds';
import Rituals from './pages/Rituals';
import Tracker from './pages/Tracker';
import Wisdom from './pages/Wisdom';
import Chat from './pages/Chat';
import Insights from './pages/Insights';

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/check-in" element={<CheckIn />} />
            <Route path="/wounds" element={<Wounds />} />
            <Route path="/rituals" element={<Rituals />} />
            <Route path="/tracker" element={<Tracker />} />
            <Route path="/wisdom" element={<Wisdom />} />
            <Route path="/sage" element={<Chat />} />
            <Route path="/insights" element={<Insights />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

export default App;
