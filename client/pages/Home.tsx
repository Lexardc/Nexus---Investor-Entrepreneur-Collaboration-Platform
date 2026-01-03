import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Video,
  FileText,
  Zap,
  TrendingUp,
  Shield,
  Users,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full mb-6 border border-primary/20">
                <Zap className="w-4 h-4 text-primary mr-2" />
                <span className="text-sm font-medium text-primary">
                  The Future of Collaboration
                </span>
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6 leading-tight">
                Connect With Investors & Entrepreneurs
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Nexus is the premier platform for meaningful connections between investors and entrepreneurs. Schedule meetings, negotiate deals, and build partnerships that matter.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/login">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  Watch Demo
                </Button>
              </div>
              <div className="mt-12 grid grid-cols-3 gap-6 pt-8 border-t border-border">
                <div>
                  <div className="text-2xl font-bold text-primary">10K+</div>
                  <p className="text-sm text-muted-foreground">Active Users</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">$500M+</div>
                  <p className="text-sm text-muted-foreground">Deals Facilitated</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">50K+</div>
                  <p className="text-sm text-muted-foreground">Meetings Scheduled</p>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative h-96 sm:h-full min-h-96 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-3xl opacity-10 blur-3xl" />
              <div className="relative w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl border border-primary/20 flex flex-col items-center justify-center p-8">
                <div className="grid grid-cols-2 gap-4 w-full">
                  <div className="bg-white/50 rounded-2xl p-4 text-center border border-primary/10">
                    <Calendar className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <p className="text-xs font-semibold text-foreground">Smart Scheduling</p>
                  </div>
                  <div className="bg-white/50 rounded-2xl p-4 text-center border border-primary/10">
                    <Video className="w-8 h-8 mx-auto mb-2 text-accent" />
                    <p className="text-xs font-semibold text-foreground">Video Calls</p>
                  </div>
                  <div className="bg-white/50 rounded-2xl p-4 text-center border border-primary/10">
                    <FileText className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <p className="text-xs font-semibold text-foreground">Secure Docs</p>
                  </div>
                  <div className="bg-white/50 rounded-2xl p-4 text-center border border-primary/10">
                    <TrendingUp className="w-8 h-8 mx-auto mb-2 text-accent" />
                    <p className="text-xs font-semibold text-foreground">Analytics</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 sm:py-32 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Everything You Need
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools designed to streamline collaboration between investors and entrepreneurs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1: Smart Calendar */}
            <div className="group p-8 rounded-2xl border border-border hover:border-primary/50 bg-card hover:bg-primary/5 transition-all duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Smart Scheduling</h3>
              <p className="text-muted-foreground mb-4">
                Intelligent calendar with availability management, meeting requests, and automated confirmations.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Set availability slots
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Send meeting requests
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Track confirmations
                </li>
              </ul>
            </div>

            {/* Feature 2: Video Calling */}
            <div className="group p-8 rounded-2xl border border-border hover:border-accent/50 bg-card hover:bg-accent/5 transition-all duration-300">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <Video className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Video Calling</h3>
              <p className="text-muted-foreground mb-4">
                Crystal-clear video and audio with screen sharing and meeting controls.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  HD video & audio
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  Screen sharing
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  Call recording
                </li>
              </ul>
            </div>

            {/* Feature 3: Document Chamber */}
            <div className="group p-8 rounded-2xl border border-border hover:border-primary/50 bg-card hover:bg-primary/5 transition-all duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Document Chamber</h3>
              <p className="text-muted-foreground mb-4">
                Secure document management with e-signatures and version tracking.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Upload & preview
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  E-signature support
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Status tracking
                </li>
              </ul>
            </div>

            {/* Feature 4: Secure Payments */}
            <div className="group p-8 rounded-2xl border border-border hover:border-accent/50 bg-card hover:bg-accent/5 transition-all duration-300">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Payment Processing</h3>
              <p className="text-muted-foreground mb-4">
                Streamlined transactions with transaction history and wallet management.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  Deposit/Withdraw
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  Transfers
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  Transaction history
                </li>
              </ul>
            </div>

            {/* Feature 5: Security */}
            <div className="group p-8 rounded-2xl border border-border hover:border-primary/50 bg-card hover:bg-primary/5 transition-all duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Enterprise Security</h3>
              <p className="text-muted-foreground mb-4">
                Bank-grade security with 2FA, password strength meters, and role-based access.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  2FA authentication
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Role-based access
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Data encryption
                </li>
              </ul>
            </div>

            {/* Feature 6: Networking */}
            <div className="group p-8 rounded-2xl border border-border hover:border-accent/50 bg-card hover:bg-accent/5 transition-all duration-300">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Community</h3>
              <p className="text-muted-foreground mb-4">
                Connect with thousands of investors and entrepreneurs in a thriving ecosystem.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  Investor directory
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  Startup profiles
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  Networking events
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 sm:py-32 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Ready to Build Something Great?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of successful investors and entrepreneurs who are building the future on Nexus.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login">
              <Button size="lg" className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
                Start Your Journey
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
