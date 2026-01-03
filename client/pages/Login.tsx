import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Eye, EyeOff, AlertCircle } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [userRole, setUserRole] = useState<"investor" | "entrepreneur">(
    "investor"
  );
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (email && password) {
        // Store credentials in session storage for demo
        sessionStorage.setItem(
          "user",
          JSON.stringify({ email, role: userRole, name: email.split("@")[0] })
        );
        navigate("/dashboard");
      } else {
        setError("Please fill in all fields");
      }
      setLoading(false);
    }, 1000);
  };

  const handleQuickLogin = (role: "investor" | "entrepreneur") => {
    sessionStorage.setItem(
      "user",
      JSON.stringify({
        email: `${role}@nexus.com`,
        role,
        name: role.charAt(0).toUpperCase() + role.slice(1),
      })
    );
    navigate("/dashboard");
  };

  return (
    <Layout>
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <Card className="p-8 border-border">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">N</span>
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Welcome Back
              </h1>
              <p className="text-muted-foreground">
                Sign in to your Nexus account
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-6 mb-6">
              {/* Error Message */}
              {error && (
                <div className="flex items-center gap-3 p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {error}
                </div>
              )}

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-input"
                  disabled={loading}
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border-input pr-10"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Role Selection */}
              <div className="space-y-2">
                <Label className="text-foreground">I am an</Label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setUserRole("investor")}
                    className={`p-3 rounded-lg border-2 font-medium transition-all ${
                      userRole === "investor"
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:border-primary/50"
                    }`}
                    disabled={loading}
                  >
                    Investor
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserRole("entrepreneur")}
                    className={`p-3 rounded-lg border-2 font-medium transition-all ${
                      userRole === "entrepreneur"
                        ? "border-accent bg-accent/10 text-accent"
                        : "border-border text-muted-foreground hover:border-accent/50"
                    }`}
                    disabled={loading}
                  >
                    Entrepreneur
                  </button>
                </div>
              </div>

              {/* Sign In Button */}
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-card text-muted-foreground">
                  or try a demo
                </span>
              </div>
            </div>

            {/* Quick Login Buttons */}
            <div className="space-y-3 mb-6">
              <Button
                type="button"
                onClick={() => handleQuickLogin("investor")}
                variant="outline"
                className="w-full"
                disabled={loading}
              >
                Demo: Investor Account
              </Button>
              <Button
                type="button"
                onClick={() => handleQuickLogin("entrepreneur")}
                variant="outline"
                className="w-full"
                disabled={loading}
              >
                Demo: Entrepreneur Account
              </Button>
            </div>

            {/* Footer */}
            <p className="text-center text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-primary hover:text-primary/90 font-semibold transition-colors"
              >
                Sign up for free
              </Link>
            </p>

            {/* Test 2FA Link */}
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-center text-xs text-muted-foreground mb-3">
                Want to test 2FA?
              </p>
              <Link to="/2fa" className="block">
                <Button variant="outline" className="w-full">
                  Test 2FA Login
                </Button>
              </Link>
            </div>
          </Card>

          {/* Info Box */}
          <Card className="mt-6 p-4 bg-primary/5 border-primary/20">
            <h3 className="font-semibold text-foreground mb-2 text-sm">
              Demo Credentials
            </h3>
            <p className="text-xs text-muted-foreground mb-3">
              Use the buttons above for quick access, or enter any email/password combination.
            </p>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Both investor and entrepreneur accounts are fully functional</li>
              <li>• Role-based features are automatically activated</li>
              <li>• Your session data is stored locally</li>
            </ul>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
