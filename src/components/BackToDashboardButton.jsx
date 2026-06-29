import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function BackToDashboardButton() {
  return (
    <Link 
      to="/dashboard" 
      className="inline-flex items-center gap-2 px-4 py-2 bg-theme-bg/60 hover:bg-theme-bg/80 border border-theme-border text-theme-text rounded-lg transition-all shadow-sm hover:shadow-md active:scale-95 font-medium backdrop-blur-sm"
      title="Voltar ao Dashboard"
    >
      <ArrowLeft className="w-4 h-4" />
      Voltar ao Dashboard
    </Link>
  );
}
