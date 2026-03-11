import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import DesignRequest from './pages/DesignRequest';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  return (
    <div className="app">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1a1a1a',
            color: '#f5f0eb',
            border: '1px solid rgba(200, 149, 108, 0.2)',
            borderRadius: '12px',
            fontSize: '0.9rem',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.5)',
          },
          success: {
            iconTheme: {
              primary: '#c8956c',
              secondary: '#0a0a0a',
            },
          },
          error: {
            iconTheme: {
              primary: '#d9534f',
              secondary: '#0a0a0a',
            },
          },
        }}
      />
      <Navbar />
      <main className="app__main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/request" element={<DesignRequest />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
