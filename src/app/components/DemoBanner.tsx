import { Info } from 'lucide-react';

export function DemoBanner() {
  return (
    <div className="bg-amber-50 border-b border-amber-200 px-4 py-2">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-sm text-amber-900">
        <Info className="w-4 h-4" />
        <span className="font-medium">Demo Mode:</span>
        <span>This is a clickable prototype for educational purposes</span>
      </div>
    </div>
  );
}
