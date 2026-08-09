import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ message = "Cargando..." }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh]">
      <Loader2 className="w-12 h-12 text-primary-500 animate-spin mb-4" />
      <p className="text-slate-500 font-medium">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
