'use client';

interface LoadingIndicatorProps {
  /** Loading percentage from 0 to 100 */
  progress: number;
}

/** Progress bar displayed while the 3D model loads */
export default function LoadingIndicator({ progress }: LoadingIndicatorProps) {
  const clamped = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <div className="flex flex-col items-center justify-center gap-3 p-4">
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Chargement du modèle 3D"
        className="h-2 w-64 max-w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700"
      >
        <div
          className="h-full rounded-full transition-[width] duration-300 ease-out"
          style={{ width: `${clamped}%`, backgroundColor: '#02a3da' }}
        />
      </div>
      <span className="text-sm text-gray-600 dark:text-gray-400">
        {clamped}%
      </span>
    </div>
  );
}
