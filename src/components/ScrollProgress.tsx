import { useScrollProgress } from '../hooks/useScrollAnimation';

export default function ScrollProgress() {
  const scrollProgress = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-slate-200 z-50">
      <div
        className="h-full bg-gradient-to-r from-teal-500 to-teal-600 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
}
