
import {
  ArrowLeft,
  ArrowRight,
  Gift,
  Wallet,
  CircleDollarSign,
} from "lucide-react";
import translations from "../translations";

function ProblemSelection({ language, onSelect,onBack }) {
  const t = translations[language];

  const problems = [
    {
      id: "missing_incentive",
      title: t.missingIncentive,
      description: t.missingDescription,
      icon: Gift,
    },
    {
      id: "payment_discrepancy",
      title: t.paymentDiscrepancy,
      description: t.paymentDescription,
      icon: Wallet,
    },
    {
      id: "unexplained_deduction",
      title: t.unexplainedDeduction,
      description: t.deductionDescription,
      icon: CircleDollarSign,
    },
  ];

  return (
    <main className="problem-screen">
      <div className="problem-content">
        <button className="problem-back" onClick={onBack}>
  <ArrowLeft size={17} />
  Back
</button>
        <p className="screen-label">GIGPROOF</p>

        <h1>{t.problemTitle}</h1>

        <p className="problem-subtitle">{t.problemSubtitle}</p>

        <div className="problem-list">
          {problems.map((problem) => {
            const Icon = problem.icon;

            return (
              <button
                key={problem.id}
                className="problem-card"
                onClick={() => onSelect(problem.id)}
              >
                <span className="problem-icon">
                  <Icon size={24} />
                </span>

                <span className="problem-text">
                  <strong>{problem.title}</strong>
                  <small>{problem.description}</small>
                </span>

                <ArrowRight size={20} className="problem-arrow" />
              </button>
            );
          })}
        </div>

        <p className="problem-footer">{t.problemFooter}</p>
      </div>
    </main>
  );
}

export default ProblemSelection;
