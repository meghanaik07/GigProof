
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Upload,
  FileText,
  Image,
  X,
} from "lucide-react";
import "./Details.css";
import "./Evidence.css";

const translations = {
  English: {
    title: "Upload your evidence",
    subtitle: "Add documents or screenshots that support your payment issue.",
    types: [
      "Incentive offer screenshot",
      "Delivery count screenshot",
      "Payment statement",
      "Support chat screenshot",
    ],
    upload: "Choose files to upload",
    formats: "Images and PDF files supported",
    optional: "Uploading evidence is optional. You can continue without it.",
    back: "Back",
    continue: "Continue",
    remove: "Remove",
  },
  ಕನ್ನಡ: {
    title: "ನಿಮ್ಮ ಸಾಕ್ಷ್ಯಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    subtitle: "ನಿಮ್ಮ ಪಾವತಿ ಸಮಸ್ಯೆಯನ್ನು ಬೆಂಬಲಿಸುವ ದಾಖಲೆಗಳು ಅಥವಾ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳನ್ನು ಸೇರಿಸಿ.",
    types: [
      "ಪ್ರೋತ್ಸಾಹಧನದ ಆಫರ್ ಸ್ಕ್ರೀನ್‌ಶಾಟ್",
      "ಡೆಲಿವರಿ ಎಣಿಕೆಯ ಸ್ಕ್ರೀನ್‌ಶಾಟ್",
      "ಪಾವತಿ ವಿವರ",
      "ಬೆಂಬಲ ತಂಡದ ಚಾಟ್ ಸ್ಕ್ರೀನ್‌ಶಾಟ್",
    ],
    upload: "ಫೈಲ್‌ಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    formats: "ಚಿತ್ರಗಳು ಮತ್ತು PDF ಫೈಲ್‌ಗಳನ್ನು ಸ್ವೀಕರಿಸಲಾಗುತ್ತದೆ",
    optional: "ಸಾಕ್ಷ್ಯಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡುವುದು ಕಡ್ಡಾಯವಲ್ಲ. ಅವುಗಳಿಲ್ಲದಿದ್ದರೂ ಮುಂದುವರಿಸಬಹುದು.",
    back: "ಹಿಂದಕ್ಕೆ",
    continue: "ಮುಂದುವರಿಸಿ",
    remove: "ತೆಗೆದುಹಾಕಿ",
  },
  हिन्दी: {
    title: "अपने सबूत अपलोड करें",
    subtitle: "अपनी भुगतान समस्या से जुड़े दस्तावेज़ या स्क्रीनशॉट जोड़ें।",
    types: [
      "इंसेंटिव ऑफर का स्क्रीनशॉट",
      "डिलीवरी की संख्या का स्क्रीनशॉट",
      "भुगतान विवरण",
      "सपोर्ट चैट का स्क्रीनशॉट",
    ],
    upload: "फाइलें चुनें",
    formats: "इमेज और PDF फाइलें स्वीकार की जाती हैं",
    optional: "सबूत अपलोड करना जरूरी नहीं है। आप इनके बिना भी आगे बढ़ सकते हैं।",
    back: "पीछे जाएं",
    continue: "आगे बढ़ें",
    remove: "हटाएं",
  },
};

function EvidenceUpload({ language = "English", initialFiles = [], onBack, onContinue }) {
  const t = translations[language] || translations.English;
  const [files, setFiles] = useState(initialFiles);

  function handleFileChange(event) {
    const selectedFiles = Array.from(event.target.files || []);
    const validFiles = selectedFiles.filter(
      (file) => (file.type.startsWith("image/") || file.type === "application/pdf") && file.size <= 10 * 1024 * 1024
    );
    const invalidCount = selectedFiles.length - validFiles.length;
    if (invalidCount > 0) {
      window.alert("Some files were skipped. Please select images or PDFs up to 10 MB each.");
    }

    setFiles((previous) => [...previous, ...validFiles]);
    event.target.value = "";
  }

  function removeFile(index) {
    setFiles((previous) =>
      previous.filter((_, fileIndex) => fileIndex !== index)
    );
  }

  return (
    <main className="details-screen">
      <div className="details-content">
        <div className="details-icon">
          <Upload size={28} />
        </div>

        <p className="screen-label">GIGPROOF</p>

        <h1>{t.title}</h1>
        <p className="details-subtitle">{t.subtitle}</p>

        <div className="evidence-types">
          {t.types.map((type, index) => (
            <div className="evidence-type" key={index}>
              <FileText size={18} />
              <span>{type}</span>
            </div>
          ))}
        </div>

        <label className="evidence-upload">
          <Image size={28} />
          <strong>{t.upload}</strong>
          <small>{t.formats}</small>

          <input
            type="file"
            accept="image/*,application/pdf"
            multiple
            onChange={handleFileChange}
          />
        </label>

        {files.length > 0 && (
          <div className="evidence-files">
            <strong>{files.length} file(s) selected</strong>

            {files.map((file, index) => (
              <div className="evidence-file" key={`${file.name}-${index}`}>
                <FileText size={18} />
                <span>{file.name}</span>

                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  aria-label={`${t.remove} ${file.name}`}
                >
                  <X size={17} />
                </button>
              </div>
            ))}
          </div>
        )}

        <p className="evidence-note">{t.optional}</p>

        <div className="details-actions">
          <button
            type="button"
            className="details-back"
            onClick={onBack}
          >
            <ArrowLeft size={17} />
            {t.back}
          </button>

          <button
            type="button"
            className="details-continue"
            onClick={() => onContinue?.(files)}
          >
            {t.continue}
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </main>
  );
}

export default EvidenceUpload;
