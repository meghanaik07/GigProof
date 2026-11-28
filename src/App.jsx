
import { useEffect, useState } from "react";
import flagsmith from "@flagsmith/flagsmith";
import "./App.css";
import Welcome from "./screens/Welcome";
import ProblemSelection from "./screens/ProblemSelection";
import IncentiveDetails from "./screens/IncentiveDetails";
import EvidenceUpload from "./screens/EvidenceUpload";
import ComplaintReview from "./screens/ComplaintReview";
import ComplaintTracking from "./screens/ComplaintTracking";

const STORAGE_KEY = "gigproof_data";
const METRICS_KEY = "gigproof_experiment_metrics";
const FLAG_NAME = "guided_grievance_flow";
const FLAGS_ENVIRONMENT_ID = import.meta.env.VITE_FLAGSMITH_ENVIRONMENT_ID;

function getSavedData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function getExperimentMetrics() {
  const defaultMetrics = {
    guided: { started: 0, completed: 0 },
    standard: { started: 0, completed: 0 },
  };

  try {
    const saved = JSON.parse(localStorage.getItem(METRICS_KEY));
    return saved || defaultMetrics;
  } catch {
    return defaultMetrics;
  }
}

function updateExperimentMetrics(variant, action) {
  if (!variant) return;

  try {
    const metrics = getExperimentMetrics();

    if (!metrics[variant]) {
      metrics[variant] = { started: 0, completed: 0 };
    }

    metrics[variant][action] += 1;

    localStorage.setItem(METRICS_KEY, JSON.stringify(metrics));

    const guidedRate = metrics.guided.started
      ? ((metrics.guided.completed / metrics.guided.started) * 100).toFixed(1)
      : "0.0";

    const standardRate = metrics.standard.started
      ? ((metrics.standard.completed / metrics.standard.started) * 100).toFixed(1)
      : "0.0";

    console.log("GigProof Experiment Metrics:", {
      guided: {
        ...metrics.guided,
        completionRate: `${guidedRate}%`,
      },
      standard: {
        ...metrics.standard,
        completionRate: `${standardRate}%`,
      },
    });
  } catch (error) {
    console.warn("Could not save experiment metrics:", error);
  }
}

function App() {
  const [savedData] = useState(getSavedData);

  const [selectedLanguage, setSelectedLanguage] = useState(
    savedData.selectedLanguage || "English"
  );

  const [currentScreen, setCurrentScreen] = useState(
    savedData.currentScreen || "welcome"
  );

  const [selectedProblem, setSelectedProblem] = useState(
    savedData.selectedProblem || ""
  );

  const [incentiveData, setIncentiveData] = useState(
    savedData.incentiveData || null
  );

  const [evidenceFiles, setEvidenceFiles] = useState(
    savedData.evidenceFiles || []
  );

  const [trackingData, setTrackingData] = useState(
    savedData.trackingData || null
  );

  const [activeFlowVariant, setActiveFlowVariant] = useState(
    savedData.activeFlowVariant || null
  );

  const [guidedFlow, setGuidedFlow] = useState(false);

  useEffect(() => {
    if (!FLAGS_ENVIRONMENT_ID) {
      console.error("Flagsmith Environment ID is missing. Check your .env file.");
      return;
    }

    let active = true;

    flagsmith.init({
      environmentID: FLAGS_ENVIRONMENT_ID,
      cacheFlags: true,
      enableAnalytics: true,
      onChange: () => {
        if (active) {
          const enabled = flagsmith.hasFeature(FLAG_NAME);
          setGuidedFlow(enabled);
          console.log("GigProof guided flow:", enabled);
        }
      },
    })
      .then(() => {
        if (active) {
          const enabled = flagsmith.hasFeature(FLAG_NAME);
          setGuidedFlow(enabled);
          console.log("Flagsmith initialized. Guided flow:", enabled);
        }
      })
      .catch((error) => {
        console.error("Flagsmith initialization failed:", error);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const data = {
      selectedLanguage,
      currentScreen,
      selectedProblem,
      incentiveData,
      evidenceFiles: evidenceFiles.map((file) => ({
        name: file.name,
        type: file.type || "",
        size: file.size || 0,
      })),
      trackingData,
      activeFlowVariant,
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.warn("GigProof could not save data in this browser:", error);
    }
  }, [
    selectedLanguage,
    currentScreen,
    selectedProblem,
    incentiveData,
    evidenceFiles,
    trackingData,
    activeFlowVariant,
  ]);

  function startNewComplaint() {
    setSelectedProblem("");
    setIncentiveData(null);
    setEvidenceFiles([]);
    setTrackingData(null);
    setActiveFlowVariant(null);
    setCurrentScreen("problems");
  }

  function selectProblem(problem) {
    const variant = guidedFlow ? "guided" : "standard";

    setSelectedProblem(problem);
    setIncentiveData(null);
    setEvidenceFiles([]);
    setTrackingData(null);
    setActiveFlowVariant(variant);

    updateExperimentMetrics(variant, "started");

    setCurrentScreen("details");
  }

  function completeComplaint() {
    updateExperimentMetrics(activeFlowVariant, "completed");
    setCurrentScreen("tracking");
  }

  if (currentScreen === "welcome") {
    return (
      <Welcome
        onContinue={(language) => {
          setSelectedLanguage(language);
          setCurrentScreen("problems");
        }}
      />
    );
  }

  if (currentScreen === "problems") {
    return (
      <ProblemSelection
        language={selectedLanguage}
        onBack={() => setCurrentScreen("welcome")}
        onSelect={selectProblem}
      />
    );
  }

  if (currentScreen === "details") {
    return (
      <IncentiveDetails
        language={selectedLanguage}
        selectedProblem={selectedProblem}
        initialData={incentiveData}
        guidedFlow={activeFlowVariant === "guided"}
        onBack={() => setCurrentScreen("problems")}
        onContinue={(data) => {
          setIncentiveData(data);
          setCurrentScreen("evidence");
        }}
      />
    );
  }

  if (currentScreen === "evidence") {
    return (
      <EvidenceUpload
        language={selectedLanguage}
        initialFiles={evidenceFiles}
        onBack={() => setCurrentScreen("details")}
        onContinue={(files) => {
          setEvidenceFiles(files);
          setCurrentScreen("review");
        }}
      />
    );
  }

  if (currentScreen === "review") {
    return (
      <ComplaintReview
        incentiveData={incentiveData}
        selectedProblem={selectedProblem}
        evidenceFiles={evidenceFiles}
        onBack={() => setCurrentScreen("evidence")}
        onContinue={completeComplaint}
      />
    );
  }

  if (currentScreen === "tracking") {
    return (
      <ComplaintTracking
        initialData={trackingData}
        onBack={() => setCurrentScreen("review")}
        onSave={(data) => {
          setTrackingData(data);
        }}
        onNewComplaint={startNewComplaint}
      />
    );
  }

  return (
    <Welcome
      onContinue={(language) => {
        setSelectedLanguage(language);
        setCurrentScreen("problems");
      }}
    />
  );
}

export default App;
