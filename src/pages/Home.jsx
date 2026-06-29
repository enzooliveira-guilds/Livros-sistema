import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass-card p-10 max-w-lg w-full text-center space-y-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-500">
            BookFlow
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            Organize suas leituras e vença a procrastinação.
          </p>
        </div>
        
        <div className="flex gap-4 justify-center">
          <Link to="/register" className="btn-primary">Começar agora</Link>
          <Link to="/login" className="btn-secondary">Entrar</Link>
        </div>
      </div>
    </div>
  );
}
