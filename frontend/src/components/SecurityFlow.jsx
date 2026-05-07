const flowSteps = [
  {
    title: "원본 자료 입력",
    description: "민감 정보가 포함될 수 있는 내부 자료를 게이트웨이에 입력합니다.",
    tone: "red",
  },
  {
    title: "PII 탐지 및 마스킹",
    description: "백엔드 보안 API가 개인정보를 탐지하고 비식별화합니다.",
    tone: "indigo",
  },
  {
    title: "비식별화 자료만 전송",
    description: "외부 AI API에는 마스킹된 자료만 전달되도록 통제합니다.",
    tone: "emerald",
  },
];

const toneStyles = {
  red: {
    badge: "bg-red-50 text-red-700 ring-red-200",
    marker: "bg-red-600",
    number: "text-red-700",
  },
  indigo: {
    badge: "bg-indigo-50 text-indigo-700 ring-indigo-200",
    marker: "bg-indigo-600",
    number: "text-indigo-700",
  },
  emerald: {
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    marker: "bg-emerald-600",
    number: "text-emerald-700",
  },
};

function SecurityFlow() {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition-colors duration-200 dark:bg-slate-900 dark:ring-slate-800 sm:p-6">
      <div className="grid gap-4 md:grid-cols-3">
        {flowSteps.map((step, index) => {
          const styles = toneStyles[step.tone];

          return (
            <div
              key={step.title}
              className="relative min-h-32 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 dark:bg-slate-800/70 dark:ring-slate-700"
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${styles.badge} text-sm font-bold ring-1`}
                >
                  <span className={styles.number}>{index + 1}</span>
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-950 dark:text-white">
                    {step.title}
                  </h2>
                  <p className="mt-1 text-sm leading-5 text-slate-600 dark:text-slate-300">
                    {step.description}
                  </p>
                </div>
              </div>

              {index < flowSteps.length - 1 ? (
                <div className="mt-4 flex items-center gap-2 md:absolute md:-right-5 md:top-1/2 md:z-10 md:mt-0 md:-translate-y-1/2">
                  <div className={`h-1.5 w-1.5 rounded-full ${styles.marker}`} />
                  <div className="h-px flex-1 bg-slate-300 dark:bg-slate-600 md:w-7 md:flex-none" />
                  <span className="rounded-full bg-white px-1 text-sm font-semibold text-slate-400 dark:bg-slate-900 dark:text-slate-500">
                    &rarr;
                  </span>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default SecurityFlow;
