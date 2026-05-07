const statusStyles = {
  READY: "bg-blue-50 text-blue-700 ring-blue-200",
  SCANNING: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  MASKED: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  SENT: "bg-blue-50 text-blue-700 ring-blue-200",
  ERROR: "bg-red-50 text-red-700 ring-red-200",
  WAITING: "bg-slate-100 text-slate-700 ring-slate-200",
  BLOCKED: "bg-red-50 text-red-700 ring-red-200",
};

function StatusBadge({ value }) {
  const style =
    statusStyles[value] || "bg-slate-100 text-slate-700 ring-slate-200";

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ${style}`}>
      {value}
    </span>
  );
}

function SecurityLog({ transferStatus, gatewayStatus, externalApiResponse }) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">보안 처리 로그</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
            원본 자료는 차단되고, 비식별화된 자료만 외부 AI API로
            전달됩니다.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 dark:bg-slate-800/70 dark:ring-slate-700">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            원본 자료 전송
          </p>
          <div className="mt-3">
            <StatusBadge value="BLOCKED" />
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 dark:bg-slate-800/70 dark:ring-slate-700">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            비식별화 자료 전송
          </p>
          <div className="mt-3">
            <StatusBadge value={transferStatus} />
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 dark:bg-slate-800/70 dark:ring-slate-700">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Gateway 처리 상태
          </p>
          <div className="mt-3">
            <StatusBadge value={gatewayStatus} />
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-2xl bg-slate-950 p-4 text-sm leading-6 text-slate-100 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          외부 API 응답
        </p>
        <p className="mt-3 whitespace-pre-wrap">{externalApiResponse}</p>
      </div>
    </section>
  );
}

export default SecurityLog;
