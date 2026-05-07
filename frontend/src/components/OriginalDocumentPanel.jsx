const sampleLabels = ["고객 상담 기록", "회의록", "계약 검토 메모"];

function OriginalDocumentPanel({
  sourceText,
  onSourceTextChange,
  onSampleClick,
  onTxtUpload,
  onRunCheck,
  onReset,
  isLoading,
  errorMessage,
}) {
  return (
    <section className="flex min-h-full flex-col rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition-colors duration-200 dark:bg-slate-900 dark:ring-slate-800 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">내부 원본 자료</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
            이 자료는 외부 API로 직접 전송되지 않습니다.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700">
            Original
          </span>
          <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 ring-1 ring-red-200">
            External Transfer: Blocked
          </span>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="source-document"
          className="text-sm font-semibold text-slate-800 dark:text-slate-200"
        >
          원본 문서 내용
        </label>
        <textarea
          id="source-document"
          value={sourceText}
          onChange={(event) => onSourceTextChange(event.target.value)}
          placeholder="기업 내부 문서, 고객 상담 기록, 회의록 등을 입력하세요."
          className="mt-2 min-h-72 w-full resize-y rounded-2xl border-0 bg-slate-50 p-4 text-sm leading-6 text-slate-900 shadow-inner ring-1 ring-inset ring-slate-200 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-950 dark:text-slate-100 dark:ring-slate-700 dark:placeholder:text-slate-500 dark:focus:bg-slate-950 lg:min-h-80"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {sampleLabels.map((label) => (
          <button
            key={label}
            type="button"
            onClick={() => onSampleClick(label)}
            className="rounded-full bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200 transition hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-300 dark:ring-indigo-800 dark:hover:bg-indigo-900"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-5">
        <label
          htmlFor="txt-upload"
          className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
        >
          TXT 파일 업로드
        </label>
        <input
          id="txt-upload"
          type="file"
          accept=".txt,text/plain"
          onChange={onTxtUpload}
          className="mt-2 block w-full text-sm text-slate-600 file:mr-4 file:rounded-full file:border-0 file:bg-slate-100 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-slate-700 hover:file:bg-slate-200 dark:text-slate-300 dark:file:bg-slate-800 dark:file:text-slate-200 dark:hover:file:bg-slate-700"
        />
      </div>

      {errorMessage ? (
        <p
          role="alert"
          className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 ring-1 ring-red-200"
        >
          {errorMessage}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onRunCheck}
          disabled={isLoading}
          className="inline-flex w-full items-center justify-center rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto"
        >
          {isLoading ? "검사 중..." : "보안 검사 실행"}
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex w-full items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-bold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700 dark:hover:bg-slate-800 sm:w-auto"
        >
          초기화
        </button>
      </div>
    </section>
  );
}

export default OriginalDocumentPanel;
