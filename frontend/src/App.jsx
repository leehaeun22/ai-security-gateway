import { useState } from "react";
import Header from "./components/Header.jsx";
import MaskedDocumentPanel from "./components/MaskedDocumentPanel.jsx";
import OriginalDocumentPanel from "./components/OriginalDocumentPanel.jsx";
import SecurityFlow from "./components/SecurityFlow.jsx";
import { sampleDocuments } from "./data/sampleDocuments.js";

function App() {
  const [sourceText, setSourceText] = useState("");
  const [maskedText, setMaskedText] = useState("");
  const [transferStatus, setTransferStatus] = useState("WAITING");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSampleClick = (title) => {
    const selectedDocument = sampleDocuments.find(
      (document) => document.title === title,
    );

    if (!selectedDocument) {
      return;
    }

    setSourceText(selectedDocument.content);
    setMaskedText("");
    setTransferStatus("WAITING");
    setErrorMessage("");
  };

  const handleTxtUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const isTxtFile =
      file.type === "text/plain" || file.name.toLowerCase().endsWith(".txt");

    if (!isTxtFile) {
      setErrorMessage("TXT 파일만 업로드할 수 있습니다.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setSourceText(String(reader.result || ""));
      setMaskedText("");
      setTransferStatus("WAITING");
      setErrorMessage("");
    };

    reader.onerror = () => {
      setErrorMessage("TXT 파일을 읽는 중 오류가 발생했습니다.");
    };

    reader.readAsText(file);
  };

  const handleRunCheck = () => {
    if (!sourceText.trim()) {
      setErrorMessage("자료를 입력하세요.");
      return;
    }

    setIsLoading(false);
    setErrorMessage("API 보안 검사 기능은 8단계에서 연결됩니다.");
  };

  const handleReset = () => {
    setSourceText("");
    setMaskedText("");
    setTransferStatus("WAITING");
    setIsLoading(false);
    setErrorMessage("");
  };

  const handleSendExternal = () => {
    if (!maskedText) {
      setErrorMessage("먼저 보안 검사를 실행하세요.");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <Header />
        <SecurityFlow />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <OriginalDocumentPanel
            sourceText={sourceText}
            onSourceTextChange={setSourceText}
            onSampleClick={handleSampleClick}
            onTxtUpload={handleTxtUpload}
            onRunCheck={handleRunCheck}
            onReset={handleReset}
            isLoading={isLoading}
            errorMessage={errorMessage}
          />
          <MaskedDocumentPanel
            maskedText={maskedText}
            transferStatus={transferStatus}
            onSendExternal={handleSendExternal}
            canSend={Boolean(maskedText)}
          />
        </div>
      </div>
    </main>
  );
}

export default App;
