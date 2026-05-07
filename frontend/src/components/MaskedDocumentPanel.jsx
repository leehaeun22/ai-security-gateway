const transferStatusStyles = {
  WAITING: "bg-slate-100 text-slate-700 ring-slate-200",
  READY: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  SENT: "bg-blue-50 text-blue-700 ring-blue-200",
};

function MaskedDocumentPanel({
  maskedText,
  transferStatus,
  onSendExternal,
  canSend,
}) {
  const statusStyle =
    transferStatusStyles[transferStatus] ||
    "bg-slate-100 text-slate-700 ring-slate-200";

  return (
    <section className="flex min-h-full flex-col rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition-colors duration-200 dark:bg-slate-900 dark:ring-slate-800 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">비식별화 자료</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
            외부 AI API에는 이 자료만 전송됩니다.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200">
            Masked
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${statusStyle}`}
          >
            External Transfer: {transferStatus}
          </span>
        </div>
      </div>

      <div className="mt-5">
        <div className="min-h-72 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-800 shadow-inner ring-1 ring-inset ring-slate-200 dark:bg-slate-950 dark:text-slate-100 dark:ring-slate-700 lg:min-h-80">
          <pre className="whitespace-pre-wrap font-sans">
            {maskedText ||
              "보안 검사 실행 후 비식별화된 자료가 표시됩니다."}
          </pre>
        </div>
      </div>

      <div className="mt-6">
        <button
          type="button"
          onClick={onSendExternal}
          disabled={!canSend}
          className="inline-flex w-full items-center justify-center rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto"
        >
          외부 AI로 안전 전송
        </button>
      </div>
    </section>
  );
}

export default MaskedDocumentPanel;
