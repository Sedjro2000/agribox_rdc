import { CheckCircle, Clock, Circle } from 'lucide-react';

interface EscrowTimelineProps {
  currentStep: 1 | 2 | 3;
}

export function EscrowTimeline({ currentStep }: EscrowTimelineProps) {
  const steps = [
    { number: 1, label: 'Paiement reçu', sublabel: 'Fonds bloqués' },
    { number: 2, label: 'Expédition', sublabel: 'En transit' },
    { number: 3, label: 'Livraison', sublabel: 'Fonds libérés' },
  ];

  const getStepIcon = (stepNumber: number) => {
    if (stepNumber < currentStep) {
      return <CheckCircle className="w-6 h-6 text-emerald-600" />;
    }
    if (stepNumber === currentStep) {
      return <Clock className="w-6 h-6 text-orange-600" />;
    }
    return <Circle className="w-6 h-6 text-gray-400" />;
  };

  return (
    <div className="space-y-4">
      {steps.map((step, index) => {
        const isCompleted = step.number < currentStep;
        const isCurrent = step.number === currentStep;

        return (
          <div key={step.number} className="relative">
            {/* Connector line */}
            {index < steps.length - 1 && (
              <div
                className={`absolute left-[23px] top-12 w-0.5 h-12 ${
                  isCompleted ? 'bg-emerald-500' : isCurrent ? 'bg-orange-500' : 'bg-gray-300'
                }`}
              />
            )}

            {/* Step */}
            <div className="flex items-start gap-4">
              {/* Icon */}
              <div
                className={`p-3 rounded-2xl ${
                  isCompleted
                    ? 'bg-emerald-100'
                    : isCurrent
                    ? 'bg-orange-100'
                    : 'bg-gray-100'
                } flex-shrink-0`}
              >
                {getStepIcon(step.number)}
              </div>

              {/* Content */}
              <div className="flex-1 pt-2">
                <p
                  className={`font-semibold ${
                    isCompleted
                      ? 'text-emerald-900'
                      : isCurrent
                      ? 'text-orange-900'
                      : 'text-gray-600'
                  }`}
                >
                  {step.label}
                </p>
                <p
                  className={`text-sm ${
                    isCompleted
                      ? 'text-emerald-700'
                      : isCurrent
                      ? 'text-orange-700'
                      : 'text-gray-500'
                  }`}
                >
                  {step.sublabel}
                </p>
              </div>

              {/* Status indicator */}
              {isCurrent && (
                <div className="flex-shrink-0 px-3 py-1 rounded-full bg-orange-100">
                  <p className="text-xs font-medium text-orange-700">En cours</p>
                </div>
              )}
              {isCompleted && (
                <div className="flex-shrink-0 px-3 py-1 rounded-full bg-emerald-100">
                  <p className="text-xs font-medium text-emerald-700">Terminé</p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
