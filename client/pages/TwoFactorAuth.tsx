import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Lock, Clock } from "lucide-react";

export default function TwoFactorAuth() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // Auto-focus first input
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Only store last digit
    setOtp(newOtp);

    // Auto-focus next input if digit entered
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      // Move to previous input on backspace if current is empty
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleVerify = () => {
    const otpCode = otp.join("");
    
    // Mock verification - accept any 6-digit code
    if (otpCode.length === 6) {
      // In a real app, this would verify against the server
      if (otpCode === "123456" || /^\d{6}$/.test(otpCode)) {
        setVerified(true);
        setError("");
        // Simulate verification delay
        setTimeout(() => {
          navigate("/dashboard");
        }, 1500);
      } else {
        setError("Invalid OTP code. Try 123456 for demo.");
      }
    } else {
      setError("Please enter all 6 digits");
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleResendOtp = () => {
    setOtp(["", "", "", "", "", ""]);
    setTimeLeft(300);
    setError("");
    inputRefs.current[0]?.focus();
  };

  if (verified) {
    return (
      <Layout>
        <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
          <Card className="w-full max-w-md p-8 text-center border-success/20 bg-success/5">
            <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-success" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Verified!
            </h1>
            <p className="text-muted-foreground mb-6">
              Your account has been authenticated successfully. Redirecting to dashboard...
            </p>
            <div className="animate-pulse">
              <div className="w-2 h-2 bg-success rounded-full mx-auto" />
            </div>
          </Card>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-md p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Two-Factor Authentication
            </h1>
            <p className="text-muted-foreground">
              Enter the 6-digit code from your authenticator app
            </p>
          </div>

          {/* Timer */}
          <div className="flex items-center justify-center gap-2 mb-6 text-sm font-medium text-warning bg-warning/10 px-4 py-2 rounded-lg border border-warning/20">
            <Clock className="w-4 h-4" />
            Code expires in {formatTime(timeLeft)}
          </div>

          {/* OTP Inputs */}
          <div className="mb-6">
            <label className="block text-foreground font-medium mb-4 text-center">
              Enter OTP Code
            </label>
            <div className="flex gap-2 justify-center mb-4">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="w-12 h-12 text-center text-2xl font-bold border-2 border-border rounded-lg focus:border-primary focus:outline-none transition-colors"
                />
              ))}
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm text-center mb-4">
                {error}
              </div>
            )}

            {/* Demo Hint */}
            <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg text-xs text-muted-foreground text-center">
              Demo OTP: <span className="font-mono font-semibold text-primary">123456</span>
            </div>
          </div>

          {/* Verify Button */}
          <Button
            onClick={handleVerify}
            className="w-full bg-primary hover:bg-primary/90 text-white font-semibold mb-4"
          >
            Verify Code
          </Button>

          {/* Resend Link */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">
              Didn't receive a code?
            </p>
            <button
              onClick={handleResendOtp}
              className="text-primary hover:text-primary/90 font-semibold text-sm transition-colors"
            >
              Resend Code
            </button>
          </div>

          {/* Info Box */}
          <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border text-sm text-muted-foreground space-y-2">
            <p className="font-semibold text-foreground">2FA Security Tips:</p>
            <ul className="list-disc list-inside space-y-1 text-xs">
              <li>Never share your code with anyone</li>
              <li>Each code is valid for only 30 seconds</li>
              <li>Codes can only be used once</li>
              <li>You can use backup codes if you lose access</li>
            </ul>
          </div>
        </Card>
      </div>
    </Layout>
  );
}
