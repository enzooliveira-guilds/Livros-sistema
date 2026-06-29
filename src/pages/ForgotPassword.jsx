import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  
  const { resetPassword } = useAuth();

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(c => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cooldown > 0 || loading) return;
    
    setError('');
    setMessage('');
    setLoading(true);
    
    const { error } = await resetPassword(email);
    
    if (error) {
      if (error.message?.toLowerCase().includes('rate limit') || error.status === 429) {
        setError('Você solicitou muitos e-mails em pouco tempo. Aguarde alguns minutos antes de tentar novamente.');
        setCooldown(60); // Previne tentativas em excesso
      } else {
        setError(error.message);
      }
    } else {
      setMessage('Instruções de recuperação enviadas para o seu e-mail.');
      setCooldown(60); // Cooldown após sucesso
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass-card p-8 max-w-md w-full space-y-6">
        <h2 className="text-3xl font-bold text-center text-theme-text">Recuperar Senha</h2>
        
        {error && <div className="bg-red-100 text-red-700 p-3 rounded-md text-sm">{error}</div>}
        {message && <div className="bg-green-100 text-green-700 p-3 rounded-md text-sm">{message}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">E-mail</label>
            <input 
              type="email" 
              required
              className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white/50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <button type="submit" disabled={loading || cooldown > 0} className="btn-primary w-full disabled:opacity-50 transition-opacity">
            {loading ? 'Enviando...' : cooldown > 0 ? `Aguarde ${cooldown}s` : 'Enviar instruções'}
          </button>
        </form>
        
        <div className="text-center text-sm">
          Lembrou a senha? <Link to="/login" className="text-primary-600 hover:underline font-medium">Voltar para o Login</Link>
        </div>
      </div>
    </div>
  );
}
