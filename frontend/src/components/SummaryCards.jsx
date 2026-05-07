import {
  getPiiTypeBadgeStyle,
  getRiskBadgeStyle,
} from "../utils/badgeStyles.js";

function SummaryCards({ riskLevel, detections, detectedPii, transferStatus }) {
  const uniqueTypes = detectedPii.length
    ? [...new Set(detectedPii)]
    : [...new Set(detections.map((detection) => detection.type))];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <article className="min-h-36 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
          데이터 유출 위험도
        </p>
        <div className="mt-4">
          <span
            className={`inline-flex rounded-full px-3 py-1.5 text-sm font-bold ring-1 ${getRiskBadgeStyle(
              riskLevel,
            )}`}
          >
            {riskLevel}
          </span>
        </div>
      </article>

      <article className="min-h-36 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
          탐지된 PII 개수
        </p>
        <p className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
          {detections.length}개
        </p>
      </article>

      <article className="min-h-36 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">탐지 유형</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {uniqueTypes.length ? (
            uniqueTypes.map((type) => (
              <span
                key={type}
                className={`rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${getPiiTypeBadgeStyle(
                  type,
                )}`}
              >
                {type}
              </span>
            ))
          ) : (
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">없음</span>
          )}
        </div>
      </article>

      <article className="min-h-36 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">외부 전송 상태</p>
        <div className="mt-3 space-y-2 text-sm">
          <p className="flex items-center justify-between gap-3">
            <span className="text-slate-500 dark:text-slate-400">원본</span>
            <span className="font-bold text-red-700">BLOCKED</span>
          </p>
          <p className="flex items-center justify-between gap-3">
            <span className="text-slate-500 dark:text-slate-400">비식별화 자료</span>
            <span className="font-bold text-slate-900 dark:text-white">{transferStatus}</span>
          </p>
        </div>
      </article>
    </section>
  );
}

export default SummaryCards;
