import { useState } from "react";
import { ArrowLeft, ArrowRight, FileText, CheckCircle, Copy } from "lucide-react";
import "./Details.css";
import "./Review.css";

function ComplaintReview({ incentiveData, selectedProblem, evidenceFiles = [], onBack, onContinue }) {
  const [copied, setCopied] = useState(false);
  const isDeduction = selectedProblem === "unexplained_deduction";
  const difference = Number(incentiveData?.expected || 0) - Number(incentiveData?.received || 0);
  const issueNames = {
    missing_incentive: "Missing incentive",
    payment_discrepancy: "Payment discrepancy",
    unexplained_deduction: "Unexplained deduction",
  };

  const complaint = isDeduction
    ? `Hello Support Team,\n\nI am writing to request an explanation and review of an unexplained deduction for ${incentiveData?.period || "the selected period"}.\n\nPlatform: ${incentiveData?.platform || "Not provided"}\nAmount deducted: ₹${Number(incentiveData?.deductedAmount || 0).toFixed(2)}\nReason shown for deduction: ${incentiveData?.deductionReason || "No reason provided"}\n\nPlease review my payment statement and explain why this amount was deducted, including the applicable policy or calculation.\n\nThank you.`
    : `Hello Support Team,\n\nI am writing to request a review of a ${issueNames[selectedProblem] || "payment issue"} for ${incentiveData?.period || "the selected period"}.\n\nPlatform: ${incentiveData?.platform || "Not provided"}\nExpected amount: ₹${Number(incentiveData?.expected || 0).toFixed(2)}\nAmount received: ₹${Number(incentiveData?.received || 0).toFixed(2)}\nDifference: ₹${Math.abs(difference).toFixed(2)}\n\nPlease review my payment details and explain the calculation, including any applicable conditions or deductions.\n\nThank you.`;

  async function copyComplaint() {
    try {
      await navigator.clipboard.writeText(complaint);
      setCopied(true);
    } catch {
      setCopied(false);
      alert("Unable to copy. Please copy the complaint manually.");
    }
  }

  return (
    <main className="details-screen">
      <div className="details-content">
        <div className="details-icon"><FileText size={28} /></div>
        <p className="screen-label">GIGPROOF</p>
        <h1>Review your complaint</h1>
        <p className="details-subtitle">Check your payment information and complaint before proceeding.</p>

        <div className="review-summary">
          <h3>Payment summary</h3>
          <p><span>Issue type</span><strong>{issueNames[selectedProblem] || "Payment issue"}</strong></p>
          <p><span>Platform</span><strong>{incentiveData?.platform || "Not provided"}</strong></p>
          <p><span>Period</span><strong>{incentiveData?.period || "Not provided"}</strong></p>
          {isDeduction ? <>
            <p><span>Amount deducted</span><strong>₹{Number(incentiveData?.deductedAmount || 0).toFixed(2)}</strong></p>
            <p><span>Reason provided</span><strong>{incentiveData?.deductionReason || "No reason provided"}</strong></p>
          </> : <>
            <p><span>Expected amount</span><strong>₹{Number(incentiveData?.expected || 0).toFixed(2)}</strong></p>
            <p><span>Amount received</span><strong>₹{Number(incentiveData?.received || 0).toFixed(2)}</strong></p>
            <p className="review-difference"><span>Difference</span><strong>₹{Math.abs(difference).toFixed(2)}</strong></p>
          </>}
        </div>

        <div className="review-evidence">
          <h3>Supporting evidence</h3>
          {evidenceFiles.length > 0 ? evidenceFiles.map((file, index) => (
            <p key={`${file.name}-${index}`}><CheckCircle size={16} />{file.name}</p>
          )) : <p>No evidence files selected.</p>}
        </div>

        <div className="review-complaint">
          <h3>Complaint message</h3>
          <pre>{complaint}</pre>
          <button type="button" className="copy-complaint" onClick={copyComplaint}>
            <Copy size={17} />{copied ? "Copied!" : "Copy Complaint"}
          </button>
        </div>

        <div className="review-next-step">
          <strong>What should you do next?</strong>
          <p>Copy this message, submit it through your platform's official support channel, and attach your evidence there. GigProof does not submit the complaint automatically or guarantee a payment outcome. Keep your ticket number.</p>
        </div>

        <div className="details-actions">
          <button type="button" className="details-back" onClick={onBack}><ArrowLeft size={17} />Back</button>
          <button type="button" className="details-continue" onClick={onContinue}>Track Complaint<ArrowRight size={17} /></button>
        </div>
      </div>
    </main>
  );
}

export default ComplaintReview;
