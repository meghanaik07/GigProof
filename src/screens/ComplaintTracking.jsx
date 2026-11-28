
import { useState } from "react";
import { ArrowLeft, Save, ClipboardList } from "lucide-react";
import "./Details.css";
import "./Tracking.css";

function ComplaintTracking({ initialData, onBack, onSave, onNewComplaint }) {
  const [submittedDate, setSubmittedDate] = useState(
    initialData?.submittedDate || new Date().toISOString().slice(0, 10)
  );
  const [ticketNumber, setTicketNumber] = useState(
    initialData?.ticketNumber || ""
  );
  const [status, setStatus] = useState(
    initialData?.status || "Submitted"
  );
  const [response, setResponse] = useState(
    initialData?.response || ""
  );
  const [saved, setSaved] = useState(false);

  function handleSave() {
    onSave({
      submittedDate,
      ticketNumber,
      status,
      response,
    });
    setSaved(true);
  }

  return (
    <main className="details-screen">
      <div className="details-content">
        <div className="details-icon">
          <ClipboardList size={28} />
        </div>

        <p className="screen-label">GIGPROOF</p>

        <h1>Track your complaint</h1>

        <p className="details-subtitle">
          Record your complaint submission and keep track of support updates.
        </p>

        <div className="tracking-form">
          <label>
            Submission date
            <input
              type="date"
              value={submittedDate}
              onChange={(event) => {
                setSubmittedDate(event.target.value);
                setSaved(false);
              }}
            />
          </label>

          <label>
            Support ticket / Reference number
            <input
              type="text"
              placeholder="Enter ticket number (if available)"
              value={ticketNumber}
              onChange={(event) => {
                setTicketNumber(event.target.value);
                setSaved(false);
              }}
            />
          </label>

          <label>
            Complaint status
            <select
              value={status}
              onChange={(event) => {
                setStatus(event.target.value);
                setSaved(false);
              }}
            >
              <option value="Submitted">Submitted</option>
              <option value="Under Review">Under Review</option>
              <option value="Resolved">Resolved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </label>

          <label>
            Response from support
            <textarea
              rows="4"
              placeholder="Enter the response you received, if any..."
              value={response}
              onChange={(event) => {
                setResponse(event.target.value);
                setSaved(false);
              }}
            />
          </label>
        </div>

        <button
          type="button"
          className="tracking-save"
          onClick={handleSave}
        >
          <Save size={17} />
          Save tracking details
        </button>

        {saved && (
          <div className="tracking-success">
            Your tracking details have been saved in this browser on this device. They are not shared with the platform.
          </div>
        )}

        {saved && onNewComplaint && (
          <button type="button" className="tracking-new" onClick={onNewComplaint}>
            Start a new complaint
          </button>
        )}

        <div className="details-actions">
          <button
            type="button"
            className="details-back"
            onClick={onBack}
          >
            <ArrowLeft size={17} />
            Back
          </button>
        </div>
      </div>
    </main>
  );
}

export default ComplaintTracking;
