import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import MyBooks from './pages/MyBooks';
import ImportBooks from './pages/ImportBooks';
import Profile from './pages/Profile';
import PublicProfile from './pages/PublicProfile';
import Goals from './pages/Goals';
import Friends from './pages/Friends';
import Themes from './pages/Themes';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Router>
          <div className="min-h-screen transition-colors duration-500">
            <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            
            {/* Rotas Protegidas */}
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/meus-livros" element={<MyBooks />} />
              <Route path="/importar-livros" element={<ImportBooks />} />
              <Route path="/perfil" element={<Profile />} />
              <Route path="/perfil-publico/:id" element={<PublicProfile />} />
              <Route path="/metas" element={<Goals />} />
              <Route path="/amigos" element={<Friends />} />
              <Route path="/temas" element={<Themes />} />
            </Route>
          </Routes>
          </div>
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
