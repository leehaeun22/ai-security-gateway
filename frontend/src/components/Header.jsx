const securityBadges = [
  "PII Detection",
  "Masking",
  "Risk Analysis",
  "Safe External API Call",
];

function Header({ isDarkMode, onToggleDarkMode }) {
  return (
    <header className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition-colors duration-200 dark:bg-slate-900 dark:ring-slate-800 sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm">
            <span className="text-xl font-bold" aria-hidden="true">
              &#128274;
            </span>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              AI Security Gateway
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base">
              외부 AI API 호출 전 기업 내부 자료의 개인정보를 자동으로
              탐지·마스킹합니다.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2 lg:justify-end">
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-pressed={isDarkMode}
            className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700 dark:hover:bg-slate-700"
          >
            <span aria-hidden="true">{isDarkMode ? "☀" : "☾"}</span>
            {isDarkMode ? "Light Mode" : "Dark Mode"}
          </button>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-800">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Gateway Active
          </span>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {securityBadges.map((badge) => (
          <span
            key={badge}
            className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700"
          >
            {badge}
          </span>
        ))}
      </div>
    </header>
  );
}

export default Header;
