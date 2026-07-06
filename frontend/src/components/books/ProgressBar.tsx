interface ProgressBarProps {
  progress: number;
}

export default function ProgressBar({
  progress,
}: ProgressBarProps) {
  return (
    <div className="w-full">
      <div className="h-3 rounded-full bg-slate-200">
        <div
          className="h-3 rounded-full bg-indigo-600"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-2 text-sm text-slate-500">
        {progress}% complete
      </p>
    </div>
  );
}