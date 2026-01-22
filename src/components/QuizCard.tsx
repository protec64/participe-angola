import { cn } from "@/lib/utils";

interface QuizOption {
  emoji: string;
  label: string;
}

interface QuizCardProps {
  questionNumber: number;
  totalQuestions: number;
  question: string;
  options: QuizOption[];
  selectedOption?: string;
  onSelect: (option: string) => void;
}

const QuizCard = ({
  questionNumber,
  totalQuestions,
  question,
  options,
  selectedOption,
  onSelect,
}: QuizCardProps) => {
  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-card text-card-foreground rounded-2xl shadow-lg px-6 py-8">
        {/* Question Counter */}
        <p className="text-orange font-medium text-sm mb-2">
          {questionNumber} de {totalQuestions}
        </p>
        
        {/* Question */}
        <h2 className="text-xl font-semibold mb-6 leading-snug text-card-foreground">
          {question}
        </h2>
        
        {/* Options */}
        <div className="space-y-3">
          {options.map((option) => (
            <button
              key={option.label}
              onClick={() => onSelect(option.label)}
              className={cn(
                "w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-200",
                "hover:border-orange/50 hover:bg-orange/5",
                selectedOption === option.label
                  ? "border-orange bg-orange/10"
                  : "border-border/50 bg-card"
              )}
            >
              <span className="text-2xl">{option.emoji}</span>
              <span className="text-card-foreground font-medium">
                {option.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuizCard;
