import Header from "./components/Header.jsx";
import SecurityFlow from "./components/SecurityFlow.jsx";

function App() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <Header />
        <SecurityFlow />

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-medium text-slate-600">
            다음 단계에서 보안 처리 흐름과 문서 비교 패널이 이 영역에
            추가됩니다.
          </p>
        </div>
      </div>
    </main>
  );
}

export default App;
