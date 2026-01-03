import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Calendar,
  Video,
  FileText,
  TrendingUp,
  MessageSquare,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

interface User {
  email: string;
  role: "investor" | "entrepreneur";
  name: string;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const userData = sessionStorage.getItem("user");
    if (!userData) {
      navigate("/login");
      return;
    }
    setUser(JSON.parse(userData));
  }, [navigate]);

  if (!user) {
    return null;
  }

  const isInvestor = user.role === "investor";

  // Mock data
  const upcomingMeetings = [
    {
      id: 1,
      title: "Meeting with TechStartup Inc.",
      date: "2025-01-10",
      time: "14:00",
      participant: isInvestor ? "John Smith, CEO" : "Alice Johnson, Investor",
      status: "confirmed",
      avatar: "JS",
    },
    {
      id: 2,
      title: "Follow-up Discussion",
      date: "2025-01-12",
      time: "10:30",
      participant: isInvestor
        ? "Sarah Chen, CTO"
        : "David Brown, Venture Investor",
      status: "pending",
      avatar: "SC",
    },
  ];

  const recentDocuments = [
    {
      id: 1,
      name: "Term Sheet - Series A",
      status: "signed",
      date: "2025-01-08",
      user: "John Smith",
    },
    {
      id: 2,
      name: "Investment Agreement",
      status: "in-review",
      date: "2025-01-07",
      user: "Alice Johnson",
    },
    {
      id: 3,
      name: "Pitch Deck",
      status: "draft",
      date: "2025-01-06",
      user: "Sarah Chen",
    },
  ];

  const transactions = [
    {
      id: 1,
      type: "deposit",
      amount: 50000,
      description: "Fund deposit",
      date: "2025-01-08",
    },
    {
      id: 2,
      type: "transfer",
      amount: 25000,
      description: "Investment in TechStartup Inc.",
      date: "2025-01-07",
    },
    {
      id: 3,
      type: "withdraw",
      amount: 10000,
      description: "Withdrawal",
      date: "2025-01-06",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "signed":
        return "bg-success/10 text-success border-success/20";
      case "in-review":
        return "bg-warning/10 text-warning border-warning/20";
      case "draft":
        return "bg-muted text-muted-foreground border-border";
      case "confirmed":
        return "bg-success/10 text-success border-success/20";
      case "pending":
        return "bg-warning/10 text-warning border-warning/20";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  return (
    <Layout isAuthenticated={true} userRole={user.role} userName={user.name}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-muted-foreground">
            {isInvestor
              ? "Manage your investments and connect with promising startups"
              : "Pitch your idea and secure funding from investors"}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Stat 1 */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">
                +2
              </span>
            </div>
            <p className="text-muted-foreground text-sm mb-1">Upcoming Meetings</p>
            <p className="text-3xl font-bold text-foreground">8</p>
          </Card>

          {/* Stat 2 */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-accent" />
              </div>
              <span className="text-xs font-semibold text-accent bg-accent/10 px-2 py-1 rounded">
                3
              </span>
            </div>
            <p className="text-muted-foreground text-sm mb-1">Active Documents</p>
            <p className="text-3xl font-bold text-foreground">12</p>
          </Card>

          {/* Stat 3 */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-success" />
              </div>
              <span className="text-xs font-semibold text-success bg-success/10 px-2 py-1 rounded">
                +5
              </span>
            </div>
            <p className="text-muted-foreground text-sm mb-1">
              {isInvestor ? "Startups" : "Investors"}
            </p>
            <p className="text-3xl font-bold text-foreground">24</p>
          </Card>

          {/* Stat 4 */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-warning" />
              </div>
              <span className="text-xs font-semibold text-warning bg-warning/10 px-2 py-1 rounded">
                +12%
              </span>
            </div>
            <p className="text-muted-foreground text-sm mb-1">Portfolio Value</p>
            <p className="text-3xl font-bold text-foreground">$285K</p>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Upcoming Meetings */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">
                  Upcoming Meetings
                </h2>
                <Link to="/calendar">
                  <Button variant="ghost" size="sm">
                    View All
                  </Button>
                </Link>
              </div>

              <div className="space-y-4">
                {upcomingMeetings.map((meeting) => (
                  <div
                    key={meeting.id}
                    className="flex items-start gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      {meeting.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground mb-1">
                        {meeting.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {meeting.participant}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {meeting.date} at {meeting.time}
                        </span>
                      </div>
                    </div>
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                        meeting.status
                      )}`}
                    >
                      {meeting.status === "confirmed" ? "Confirmed" : "Pending"}
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/calendar">
                <Button className="w-full mt-6 bg-primary hover:bg-primary/90">
                  <Plus className="w-4 h-4 mr-2" />
                  Schedule New Meeting
                </Button>
              </Link>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <Card className="p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <Link to="/calendar" className="block">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Meeting
                  </Button>
                </Link>
                <Link to="/documents" className="block">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Upload Document
                  </Button>
                </Link>
                <Link to="/video-calls" className="block">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                  >
                    <Video className="w-4 h-4 mr-2" />
                    Start Video Call
                  </Button>
                </Link>
                <Link to="/messages" className="block">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Messages
                  </Button>
                </Link>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
              <h3 className="font-semibold text-foreground mb-2">Tip</h3>
              <p className="text-sm text-muted-foreground">
                Complete your profile to increase match quality with{" "}
                {isInvestor ? "startups" : "investors"}.
              </p>
            </Card>
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Documents */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">
                Recent Documents
              </h2>
              <Link to="/documents">
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </Link>
            </div>

            <div className="space-y-3">
              {recentDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <FileText className="w-5 h-5 text-primary flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="font-medium text-foreground truncate">
                        {doc.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {doc.user} • {doc.date}
                      </p>
                    </div>
                  </div>
                  <div
                    className={`px-2 py-1 rounded text-xs font-semibold border ${getStatusColor(
                      doc.status
                    )}`}
                  >
                    {doc.status === "signed"
                      ? "Signed"
                      : doc.status === "in-review"
                      ? "In Review"
                      : "Draft"}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Transaction History */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">
                Recent Transactions
              </h2>
              <Link to="/payments">
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </Link>
            </div>

            <div className="space-y-3">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      {transaction.type === "deposit" ? (
                        <ArrowDownLeft className="w-5 h-5 text-primary" />
                      ) : transaction.type === "transfer" ? (
                        <ArrowUpRight className="w-5 h-5 text-warning" />
                      ) : (
                        <ArrowUpRight className="w-5 h-5 text-destructive" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">
                        {transaction.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {transaction.date}
                      </p>
                    </div>
                  </div>
                  <p
                    className={`font-semibold ${
                      transaction.type === "deposit"
                        ? "text-success"
                        : "text-foreground"
                    }`}
                  >
                    {transaction.type === "deposit" ? "+" : "-"}$
                    {transaction.amount.toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
