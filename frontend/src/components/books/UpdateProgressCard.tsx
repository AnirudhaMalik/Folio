interface UpdateProgressCardProps {
  readStatus: string;
  currentPage: number;
  setReadStatus: (value: string) => void;
  setCurrentPage: (value: number) => void;
  onSave: () => void;
  isSaving: boolean;
}

export default function UpdateProgressCard({
  readStatus,
  currentPage,
  setReadStatus,
  setCurrentPage,
  onSave,
  isSaving,
}: UpdateProgressCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-lg font-semibold text-slate-900">
        Update Progress
      </h2>

      <div className="space-y-5">
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Reading Status
          </label>

          <select
            disabled={isSaving}
            value={readStatus}
            onChange={(e) => setReadStatus(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 outline-none focus:border-indigo-500"
          >
            <option value="TBR">TBR</option>
            <option value="READING">READING</option>
            <option value="COMPLETED">COMPLETED</option>
            <option value="DNF">DNF</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Current Page
          </label>

          <input
            disabled={isSaving}
            type="number"
            value={currentPage}
            onChange={(e) => setCurrentPage(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 outline-none focus:border-indigo-500"
          />
        </div>

        <button
          disabled={isSaving}
          onClick={onSave}
          className="flex w-full items-center justify-center rounded-xl bg-slate-900 py-3 font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
        >
          {isSaving ? (
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Saving...
            </div>
          ) : (
            "Save Changes"
          )}
        </button>
      </div>
    </div>
  );
}
