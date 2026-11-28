
import { useState } from "react";
import { ShieldCheck, ArrowRight } from "lucide-react";
import translations from "../translations";

function Welcome({ onContinue }) {
  const [language, setLanguage] = useState("English");
  const t = translations[language];

  const languages = ["English", "ಕನ್ನಡ", "हिन्दी"];

  return (
    <main className="welcome-screen">
      <div className="welcome-content">
        <div className="welcome-logo">
          <ShieldCheck size={34} />
        </div>

        <h1>GigProof</h1>

        <p className="welcome-tagline">{t.tagline}</p>

        <h2>
          {t.welcomeTitle}
          <br />
          {t.welcomeSubtitle}
        </h2>

        <p className="welcome-description">
          {t.welcomeDescription}
        </p>

        <div className="language-section">
          <p>{t.languageLabel}</p>

          <div className="language-options">
            {languages.map((item) => (
              <button
                key={item}
                className={
                  language === item
                    ? "language-option selected"
                    : "language-option"
                }
                onClick={() => setLanguage(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <button
          className="continue-button"
          onClick={() => onContinue(language)}
        >
          {t.continue} <ArrowRight size={18} />
        </button>

        <p className="welcome-footer">{t.welcomeFooter}</p>
      </div>
    </main>
  );
}

export default Welcome;
