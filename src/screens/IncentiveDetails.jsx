import { useState } from "react";
import { ArrowLeft, ArrowRight, Wallet } from "lucide-react";
import "./Details.css";

const content = {
  English: {
    title: "Tell us about your payment issue",
    subtitle: "Enter the details shown in your platform app or payment statement.",
    platform: "Delivery platform",
    platformPlaceholder: "e.g. Swiggy, Zomato",
    expected: "Amount you expected (₹)",
    received: "Amount actually received (₹)",
    period: "Payment or incentive period",
    deducted: "Amount deducted (₹)",
    deductionReason: "Reason given for the deduction (if any)",
    deductionPlaceholder: "e.g. No reason was provided",
    support: "Have you contacted platform support? What did they say?",
    supportPlaceholder: "Enter their response (optional)",
    back: "Back", continue: "Continue", next: "Next", step: "Step",
    required: "Please complete the required fields before continuing.",
    invalid: "Enter valid amounts. Amounts must be greater than ₹0, and received amount cannot be negative.",
    steps: ["Platform and period", "Payment amounts", "Support response"],
  },
  ಕನ್ನಡ: {
    title: "ನಿಮ್ಮ ಪಾವತಿ ಸಮಸ್ಯೆಯ ಬಗ್ಗೆ ತಿಳಿಸಿ",
    subtitle: "ನಿಮ್ಮ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಆಪ್ ಅಥವಾ ಪಾವತಿ ವಿವರಗಳಲ್ಲಿ ಇರುವ ಮಾಹಿತಿಯನ್ನು ನಮೂದಿಸಿ.",
    platform: "ಡೆಲಿವರಿ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್", platformPlaceholder: "ಉದಾ. Swiggy, Zomato",
    expected: "ನೀವು ನಿರೀಕ್ಷಿಸಿದ ಮೊತ್ತ (₹)", received: "ನಿಜವಾಗಿ ಬಂದ ಮೊತ್ತ (₹)",
    period: "ಪಾವತಿ ಅಥವಾ ಪ್ರೋತ್ಸಾಹಧನದ ಅವಧಿ", deducted: "ಕಡಿತವಾದ ಮೊತ್ತ (₹)",
    deductionReason: "ಕಡಿತಕ್ಕೆ ನೀಡಿದ ಕಾರಣ (ಇದ್ದರೆ)", deductionPlaceholder: "ಉದಾ. ಯಾವುದೇ ಕಾರಣ ನೀಡಿಲ್ಲ",
    support: "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಬೆಂಬಲ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿದ್ದೀರಾ? ಅವರ ಉತ್ತರವೇನು?",
    supportPlaceholder: "ಅವರ ಉತ್ತರವನ್ನು ನಮೂದಿಸಿ (ಐಚ್ಛಿಕ)",
    back: "ಹಿಂದಕ್ಕೆ", continue: "ಮುಂದುವರಿಸಿ", next: "ಮುಂದೆ", step: "ಹಂತ",
    required: "ಮುಂದುವರಿಸುವ ಮೊದಲು ಅಗತ್ಯವಿರುವ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.", invalid: "ಸರಿಯಾದ ಮೊತ್ತಗಳನ್ನು ನಮೂದಿಸಿ.",
    steps: ["ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಮತ್ತು ಅವಧಿ", "ಪಾವತಿ ಮೊತ್ತಗಳು", "ಬೆಂಬಲ ತಂಡದ ಉತ್ತರ"],
  },
  हिन्दी: {
    title: "अपनी भुगतान समस्या के बारे में बताएं",
    subtitle: "अपने प्लेटफॉर्म ऐप या भुगतान विवरण में दी गई जानकारी भरें।",
    platform: "डिलीवरी प्लेटफॉर्म", platformPlaceholder: "जैसे Swiggy, Zomato",
    expected: "आपकी अपेक्षित राशि (₹)", received: "वास्तव में मिली राशि (₹)",
    period: "भुगतान या इंसेंटिव की अवधि", deducted: "कटी हुई राशि (₹)",
    deductionReason: "कटौती का बताया गया कारण (यदि कोई हो)", deductionPlaceholder: "जैसे कोई कारण नहीं बताया गया",
    support: "क्या आपने प्लेटफॉर्म सपोर्ट से संपर्क किया? उनका जवाब क्या था?",
    supportPlaceholder: "उनका जवाब लिखें (वैकल्पिक)",
    back: "पीछे जाएं", continue: "आगे बढ़ें", next: "अगला", step: "चरण",
    required: "आगे बढ़ने से पहले जरूरी जानकारी भरें।", invalid: "कृपया सही राशि दर्ज करें।",
    steps: ["प्लेटफॉर्म और अवधि", "भुगतान राशि", "सपोर्ट का जवाब"],
  },
};

function IncentiveDetails({ language = "English", selectedProblem, initialData, guidedFlow, onContinue, onBack }) {
  const t = content[language] || content.English;
  const isDeduction = selectedProblem === "unexplained_deduction";
  const [platform, setPlatform] = useState(initialData?.platform || "");
  const [expected, setExpected] = useState(initialData?.expected ?? "");
  const [received, setReceived] = useState(initialData?.received ?? "");
  const [deductedAmount, setDeductedAmount] = useState(initialData?.deductedAmount ?? "");
  const [deductionReason, setDeductionReason] = useState(initialData?.deductionReason || "");
  const [period, setPeriod] = useState(initialData?.period || "");
  const [supportResponse, setSupportResponse] = useState(initialData?.supportResponse || "");
  const [error, setError] = useState("");
  const [step, setStep] = useState(0);

  const issueNames = {
    missing_incentive: "Missing incentive",
    payment_discrepancy: "Payment discrepancy",
    unexplained_deduction: "Unexplained deduction",
  };

  function validateStep(currentStep) {
    if (currentStep === 0 && (!platform.trim() || !period.trim())) {
      setError(t.required);
      return false;
    }
    if (currentStep === 1) {
      if (isDeduction) {
        if (deductedAmount === "") {
          setError(t.required);
          return false;
        }
        if (!Number.isFinite(Number(deductedAmount)) || Number(deductedAmount) <= 0) {
          setError(t.invalid);
          return false;
        }
      } else {
        if (expected === "" || received === "") {
          setError(t.required);
          return false;
        }
        if (!Number.isFinite(Number(expected)) || Number(expected) <= 0 || !Number.isFinite(Number(received)) || Number(received) < 0) {
          setError(t.invalid);
          return false;
        }
      }
    }
    setError("");
    return true;
  }

  function submitDetails() {
    if (!validateStep(0) || !validateStep(1)) return;
    onContinue?.({
      platform: platform.trim(),
      expected: isDeduction ? null : Number(expected),
      received: isDeduction ? null : Number(received),
      deductedAmount: isDeduction ? Number(deductedAmount) : null,
      deductionReason: deductionReason.trim(),
      period: period.trim(),
      supportResponse: supportResponse.trim(),
      issueType: selectedProblem,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!guidedFlow) {
      submitDetails();
      return;
    }
    if (!validateStep(step)) return;
    if (step < 2) setStep((current) => current + 1);
    else submitDetails();
  }

  const showField = (fieldStep) => !guidedFlow || step === fieldStep;

  return (
    <main className="details-screen">
      <div className="details-content">
        <div className="details-icon"><Wallet size={28} /></div>
        <p className="screen-label">GIGPROOF</p>
        <h1>{t.title}</h1>
        <p className="details-subtitle">{t.subtitle}</p>
        <p className="issue-context">Issue selected: <strong>{issueNames[selectedProblem] || "Payment issue"}</strong></p>

        {guidedFlow && (
          <div className="guided-progress" aria-label={`Step ${step + 1} of 3`}>
            <div className="guided-progress-track"><span style={{ width: `${((step + 1) / 3) * 100}%` }} /></div>
            <p>{t.step} {step + 1} of 3 · {t.steps[step]}</p>
          </div>
        )}

        <form className="details-form" onSubmit={handleSubmit}>
          {showField(0) && <>
            <label htmlFor="platform">{t.platform}</label>
            <input id="platform" type="text" placeholder={t.platformPlaceholder} value={platform} onChange={(event) => setPlatform(event.target.value)} />
            <label htmlFor="period">{t.period}</label>
            <input id="period" type="text" placeholder="e.g. 1 Nov - 7 Nov 2026" value={period} onChange={(event) => setPeriod(event.target.value)} />
          </>}

          {showField(1) && (isDeduction ? <>
            <label htmlFor="deductedAmount">{t.deducted}</label>
            <input id="deductedAmount" type="number" min="0.01" step="0.01" placeholder="150" value={deductedAmount} onChange={(event) => setDeductedAmount(event.target.value)} />
            <label htmlFor="deductionReason">{t.deductionReason}</label>
            <textarea id="deductionReason" rows="3" placeholder={t.deductionPlaceholder} value={deductionReason} onChange={(event) => setDeductionReason(event.target.value)} />
          </> : <>
            <label htmlFor="expected">{t.expected}</label>
            <input id="expected" type="number" min="0.01" step="0.01" placeholder="800" value={expected} onChange={(event) => setExpected(event.target.value)} />
            <label htmlFor="received">{t.received}</label>
            <input id="received" type="number" min="0" step="0.01" placeholder="450" value={received} onChange={(event) => setReceived(event.target.value)} />
          </>)}

          {showField(2) && <>
            <label htmlFor="supportResponse">{t.support}</label>
            <textarea id="supportResponse" rows="4" placeholder={t.supportPlaceholder} value={supportResponse} onChange={(event) => setSupportResponse(event.target.value)} />
          </>}

          {error && <p className="details-error" role="alert">{error}</p>}
          <div className="details-actions">
            <button type="button" className="details-back" onClick={() => guidedFlow && step > 0 ? setStep((current) => current - 1) : onBack()}>
              <ArrowLeft size={17} /> {t.back}
            </button>
            <button type="submit" className="details-continue">
              {guidedFlow && step < 2 ? t.next : t.continue} <ArrowRight size={17} />
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default IncentiveDetails;
