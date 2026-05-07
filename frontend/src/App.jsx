import { useEffect, useState } from "react";
import { filterText } from "./api/gatewayApi.js";
import DetectionTable from "./components/DetectionTable.jsx";
import Header from "./components/Header.jsx";
import MaskedDocumentPanel from "./components/MaskedDocumentPanel.jsx";
import OriginalDocumentPanel from "./components/OriginalDocumentPanel.jsx";
import SecurityFlow from "./components/SecurityFlow.jsx";
import SecurityLog from "./components/SecurityLog.jsx";
import SummaryCards from "./components/SummaryCards.jsx";
import { sampleDocuments } from "./data/sampleDocuments.js";

const DEFAULT_EXTERNAL_RESPONSE = "보안 검사 후 외부 AI API 응답이 표시됩니다.";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [sourceText, setSourceText] = useState("");
  const [maskedText, setMaskedText] = useState("");
  const [detectedPii, setDetectedPii] = useState([]);
  const [detections, setDetections] = useState([]);
  const [riskLevel, setRiskLevel] = useState("NONE");
  const [externalApiResponse, setExternalApiResponse] = useState(
    DEFAULT_EXTERNAL_RESPONSE,
  );
  const [transferStatus, setTransferStatus] = useState("WAITING");
  const [gatewayStatus, setGatewayStatus] = useState("READY");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  const resetResults = () => {
    setMaskedText("");
    setDetectedPii([]);
    setDetections([]);
    setRiskLevel("NONE");
    setExternalApiResponse(DEFAULT_EXTERNAL_RESPONSE);
    setTransferStatus("WAITING");
    setGatewayStatus("READY");
  };

  const handleSourceTextChange = (value) => {
    setSourceText(value);
    resetResults();
    setErrorMessage("");
  };

  const handleSampleClick = (title) => {
    const selectedDocument = sampleDocuments.find(
      (document) => document.title === title,
    );

    if (!selectedDocument) {
      return;
    }

    setSourceText(selectedDocument.content);
    resetResults();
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
      resetResults();
      setErrorMessage("");
    };

    reader.onerror = () => {
      setErrorMessage("TXT 파일을 읽는 중 오류가 발생했습니다.");
    };

    reader.readAsText(file);
  };

  const handleRunCheck = async () => {
    if (!sourceText.trim()) {
      setErrorMessage("자료를 입력하세요.");
      return;
    }

    setIsLoading(true);
    setGatewayStatus("SCANNING");
    setErrorMessage("");

    try {
      const result = await filterText(sourceText);

      setMaskedText(result.masked_text || "");
      setDetectedPii(result.detected_pii || []);
      setDetections(result.detections || []);
      setRiskLevel(result.risk_level || "NONE");
      setExternalApiResponse(
        result.external_api_response || DEFAULT_EXTERNAL_RESPONSE,
      );
      setTransferStatus("READY");
      setGatewayStatus("MASKED");
    } catch {
      setGatewayStatus("ERROR");
      setErrorMessage(
        "보안 검사 중 오류가 발생했습니다. 백엔드 서버가 실행 중인지 확인하세요.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setSourceText("");
    resetResults();
    setIsLoading(false);
    setErrorMessage("");
  };

  const handleSendExternal = () => {
    if (!maskedText) {
      setErrorMessage("먼저 보안 검사를 실행하세요.");
      return;
    }

    setTransferStatus("SENT");
    setGatewayStatus("SENT");
    setExternalApiResponse("외부 AI API에는 비식별화된 자료만 전송되었습니다.");
    setErrorMessage("");
  };

  return (
    <div>
      <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <div className="mx-auto max-w-7xl space-y-6">
          <Header
            isDarkMode={isDarkMode}
            onToggleDarkMode={() => setIsDarkMode((current) => !current)}
          />
          <SecurityFlow />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <OriginalDocumentPanel
              sourceText={sourceText}
              onSourceTextChange={handleSourceTextChange}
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

          <SummaryCards
            riskLevel={riskLevel}
            detections={detections}
            detectedPii={detectedPii}
            transferStatus={transferStatus}
          />

          <DetectionTable detections={detections} />

          <SecurityLog
            transferStatus={transferStatus}
            gatewayStatus={gatewayStatus}
            externalApiResponse={externalApiResponse}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
