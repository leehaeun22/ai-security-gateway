import { getPiiTypeBadgeStyle } from "../utils/badgeStyles.js";

function DetectionTable({ detections }) {
  if (!detections.length) {
    return null;
  }

  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">PII 탐지 상세</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
            데모에서는 탐지 값을 표시하지만, 실제 운영 환경에서는 원본
            개인정보 값을 로그에 저장하지 않습니다.
          </p>
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl ring-1 ring-slate-200 dark:ring-slate-700">
        <div className="overflow-x-auto">
          <table className="min-w-full table-fixed divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800">
              <tr>
                <th className="w-32 px-4 py-3 font-bold text-slate-600 dark:text-slate-300">유형</th>
                <th className="px-4 py-3 font-bold text-slate-600 dark:text-slate-300">
                  탐지 값
                </th>
                <th className="w-28 px-4 py-3 font-bold text-slate-600 dark:text-slate-300">
                  시작 위치
                </th>
                <th className="w-28 px-4 py-3 font-bold text-slate-600 dark:text-slate-300">
                  끝 위치
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-900">
              {detections.map((detection, index) => (
                <tr key={`${detection.type}-${detection.start}-${index}`}>
                  <td className="whitespace-nowrap px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${getPiiTypeBadgeStyle(
                        detection.type,
                      )}`}
                    >
                      {detection.type}
                    </span>
                  </td>
                  <td className="break-words px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                    {detection.value}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600 dark:text-slate-300">
                    {detection.start}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600 dark:text-slate-300">
                    {detection.end}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default DetectionTable;
