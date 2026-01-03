import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import PasswordStrengthMeter from "@/components/PasswordStrengthMeter";
import {
  Settings,
  Lock,
  Shield,
  Bell,
  User,
  Eye,
  EyeOff,
  CheckCircle,
  Copy,
} from "lucide-react";

interface UserProfile {
  name: string;
  email: string;
  role: "investor" | "entrepreneur";
}

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<"profile" | "security" | "2fa">(
    "profile"
  );

  const [profileData, setProfileData] = useState({
    fullName: "",
    email: "",
    bio: "",
    location: "",
    website: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [backupCodes, setBackupCodes] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    const userData = sessionStorage.getItem("user");
    if (!userData) {
      navigate("/login");
      return;
    }
    const parsed = JSON.parse(userData);
    setUser(parsed);
    setProfileData({
      fullName: parsed.name,
      email: parsed.email,
      bio: "",
      location: "",
      website: "",
    });
  }, [navigate]);

  if (!user) {
    return null;
  }

  const handleProfileSave = () => {
    setSavedMessage("Profile updated successfully!");
    setTimeout(() => setSavedMessage(""), 3000);
  };

  const handlePasswordChange = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    if (passwordData.newPassword.length < 8) {
      alert("New password must be at least 8 characters");
      return;
    }
    setSavedMessage("Password changed successfully!");
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setTimeout(() => setSavedMessage(""), 3000);
  };

  const handleEnable2FA = () => {
    // Generate mock backup codes
    const codes = Array.from({ length: 8 }, () =>
      Math.random().toString(36).substr(2, 8).toUpperCase()
    );
    setBackupCodes(codes);
    setTwoFactorEnabled(true);
    setSavedMessage("Two-factor authentication enabled!");
    setTimeout(() => setSavedMessage(""), 3000);
  };

  const handleDisable2FA = () => {
    setTwoFactorEnabled(false);
    setBackupCodes([]);
    setSavedMessage("Two-factor authentication disabled!");
    setTimeout(() => setSavedMessage(""), 3000);
  };

  const handleCopyBackupCodes = () => {
    const text = backupCodes.join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Layout isAuthenticated={true} userRole={user.role} userName={user.name}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account and preferences
          </p>
        </div>

        {/* Success Message */}
        {savedMessage && (
          <div className="mb-6 p-4 bg-success/10 border border-success/20 rounded-lg text-success text-sm flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            {savedMessage}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card className="p-4">
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab("profile")}
                  className={`w-full text-left px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeTab === "profile"
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Profile
                  </span>
                </button>
                <button
                  onClick={() => setActiveTab("security")}
                  className={`w-full text-left px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeTab === "security"
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    Security
                  </span>
                </button>
                <button
                  onClick={() => setActiveTab("2fa")}
                  className={`w-full text-left px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeTab === "2fa"
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Two-Factor Auth
                  </span>
                </button>
              </nav>
            </Card>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            {/* Profile Tab */}
            {activeTab === "profile" && (
              <Card className="p-6">
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Profile Information
                </h2>

                <div className="space-y-6">
                  {/* Avatar */}
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl font-bold">
                      {profileData.fullName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <Button variant="outline" size="sm">
                        Change Avatar
                      </Button>
                    </div>
                  </div>

                  {/* Form */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-foreground">Full Name</Label>
                      <Input
                        value={profileData.fullName}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            fullName: e.target.value,
                          })
                        }
                        className="border-input"
                      />
                    </div>
                    <div>
                      <Label className="text-foreground">Email</Label>
                      <Input
                        type="email"
                        value={profileData.email}
                        className="border-input"
                        disabled
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Label className="text-foreground">Bio</Label>
                      <textarea
                        value={profileData.bio}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            bio: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        rows={4}
                        placeholder="Tell us about yourself..."
                      />
                    </div>
                    <div>
                      <Label className="text-foreground">Location</Label>
                      <Input
                        value={profileData.location}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            location: e.target.value,
                          })
                        }
                        className="border-input"
                        placeholder="City, Country"
                      />
                    </div>
                    <div>
                      <Label className="text-foreground">Website</Label>
                      <Input
                        value={profileData.website}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            website: e.target.value,
                          })
                        }
                        className="border-input"
                        placeholder="https://yourwebsite.com"
                      />
                    </div>
                  </div>

                  <Button
                    onClick={handleProfileSave}
                    className="bg-primary hover:bg-primary/90"
                  >
                    Save Changes
                  </Button>
                </div>
              </Card>
            )}

            {/* Security Tab */}
            {activeTab === "security" && (
              <Card className="p-6">
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Change Password
                </h2>

                <div className="space-y-4">
                  <div>
                    <Label className="text-foreground">Current Password</Label>
                    <div className="relative">
                      <Input
                        type={showPasswords.current ? "text" : "password"}
                        placeholder="••••••••"
                        value={passwordData.currentPassword}
                        onChange={(e) =>
                          setPasswordData({
                            ...passwordData,
                            currentPassword: e.target.value,
                          })
                        }
                        className="border-input pr-10"
                      />
                      <button
                        onClick={() =>
                          setShowPasswords({
                            ...showPasswords,
                            current: !showPasswords.current,
                          })
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPasswords.current ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <Label className="text-foreground">New Password</Label>
                    <div className="relative">
                      <Input
                        type={showPasswords.new ? "text" : "password"}
                        placeholder="••••••••"
                        value={passwordData.newPassword}
                        onChange={(e) =>
                          setPasswordData({
                            ...passwordData,
                            newPassword: e.target.value,
                          })
                        }
                        className="border-input pr-10"
                      />
                      <button
                        onClick={() =>
                          setShowPasswords({
                            ...showPasswords,
                            new: !showPasswords.new,
                          })
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPasswords.new ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {passwordData.newPassword && (
                      <PasswordStrengthMeter
                        password={passwordData.newPassword}
                      />
                    )}
                  </div>

                  <div>
                    <Label className="text-foreground">Confirm Password</Label>
                    <div className="relative">
                      <Input
                        type={showPasswords.confirm ? "text" : "password"}
                        placeholder="••••••••"
                        value={passwordData.confirmPassword}
                        onChange={(e) =>
                          setPasswordData({
                            ...passwordData,
                            confirmPassword: e.target.value,
                          })
                        }
                        className="border-input pr-10"
                      />
                      <button
                        onClick={() =>
                          setShowPasswords({
                            ...showPasswords,
                            confirm: !showPasswords.confirm,
                          })
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPasswords.confirm ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <Button
                    onClick={handlePasswordChange}
                    className="bg-primary hover:bg-primary/90"
                  >
                    Update Password
                  </Button>
                </div>
              </Card>
            )}

            {/* 2FA Tab */}
            {activeTab === "2fa" && (
              <Card className="p-6">
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Two-Factor Authentication
                </h2>

                <div className="space-y-6">
                  {/* Status */}
                  <div className="p-4 rounded-lg border-2 border-border bg-muted/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-foreground mb-1">
                          Status
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {twoFactorEnabled
                            ? "Two-factor authentication is enabled"
                            : "Two-factor authentication is disabled"}
                        </p>
                      </div>
                      <div
                        className={`w-4 h-4 rounded-full ${
                          twoFactorEnabled ? "bg-success" : "bg-destructive"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Info Box */}
                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg text-sm text-muted-foreground">
                    <p className="font-semibold text-foreground mb-2">
                      What is 2FA?
                    </p>
                    <p>
                      Two-factor authentication adds an extra layer of security
                      by requiring a second verification method in addition to
                      your password.
                    </p>
                  </div>

                  {/* Enable/Disable Button */}
                  {!twoFactorEnabled ? (
                    <Button
                      onClick={handleEnable2FA}
                      className="bg-primary hover:bg-primary/90"
                    >
                      Enable 2FA
                    </Button>
                  ) : (
                    <>
                      {/* Backup Codes */}
                      <div>
                        <p className="font-semibold text-foreground mb-3">
                          Backup Codes
                        </p>
                        <p className="text-sm text-muted-foreground mb-4">
                          Save these codes in a safe place. You can use them to
                          access your account if you lose access to your
                          authenticator.
                        </p>
                        <div className="bg-muted p-4 rounded-lg mb-4 font-mono text-sm space-y-2">
                          {backupCodes.map((code, index) => (
                            <div key={index} className="text-foreground">
                              {code}
                            </div>
                          ))}
                        </div>
                        <Button
                          onClick={handleCopyBackupCodes}
                          variant="outline"
                          className="mb-6"
                        >
                          <Copy className="w-4 h-4 mr-2" />
                          {copied ? "Copied!" : "Copy Codes"}
                        </Button>
                      </div>

                      {/* Disable Button */}
                      <Button
                        onClick={handleDisable2FA}
                        variant="outline"
                        className="border-destructive text-destructive hover:bg-destructive/10"
                      >
                        Disable 2FA
                      </Button>
                    </>
                  )}
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
