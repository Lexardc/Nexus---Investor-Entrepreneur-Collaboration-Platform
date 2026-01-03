import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";

interface PasswordStrengthMeterProps {
  password: string;
}

interface StrengthRequirement {
  label: string;
  regex: RegExp;
  met: boolean;
}

export default function PasswordStrengthMeter({
  password,
}: PasswordStrengthMeterProps) {
  const [requirements, setRequirements] = useState<StrengthRequirement[]>([
    { label: "At least 8 characters", regex: /.{8,}/, met: false },
    { label: "Contains uppercase letter", regex: /[A-Z]/, met: false },
    { label: "Contains lowercase letter", regex: /[a-z]/, met: false },
    { label: "Contains number", regex: /[0-9]/, met: false },
    { label: "Contains special character", regex: /[!@#$%^&*(),.?":{}|<>]/, met: false },
  ]);

  useEffect(() => {
    const updated = requirements.map((req) => ({
      ...req,
      met: req.regex.test(password),
    }));
    setRequirements(updated);
  }, [password]);

  const metCount = requirements.filter((r) => r.met).length;
  const strength = metCount === 0 ? 0 : Math.ceil((metCount / requirements.length) * 4);

  const getStrengthColor = () => {
    switch (strength) {
      case 0:
        return "bg-muted";
      case 1:
        return "bg-destructive";
      case 2:
        return "bg-warning";
      case 3:
        return "bg-accent";
      case 4:
        return "bg-success";
      default:
        return "bg-muted";
    }
  };

  const getStrengthLabel = () => {
    switch (strength) {
      case 0:
        return "Very Weak";
      case 1:
        return "Weak";
      case 2:
        return "Fair";
      case 3:
        return "Good";
      case 4:
        return "Strong";
      default:
        return "Very Weak";
    }
  };

  if (!password) return null;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-foreground">
          Password Strength
        </label>
        <span className="text-xs font-semibold text-muted-foreground">
          {getStrengthLabel()}
        </span>
      </div>

      {/* Strength Bar */}
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${getStrengthColor()}`}
          style={{ width: `${(strength / 4) * 100}%` }}
        />
      </div>

      {/* Requirements Checklist */}
      <div className="space-y-1">
        {requirements.map((req, index) => (
          <div
            key={index}
            className="flex items-center gap-2 text-xs text-muted-foreground"
          >
            {req.met ? (
              <Check className="w-4 h-4 text-success flex-shrink-0" />
            ) : (
              <X className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            )}
            <span className={req.met ? "text-success" : ""}>
              {req.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
