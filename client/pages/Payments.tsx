import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  CreditCard,
  Plus,
  Minus,
  ArrowUpRight,
  ArrowDownLeft,
  Send,
  X,
  TrendingUp,
  Eye,
  EyeOff,
  Filter,
} from "lucide-react";

interface Transaction {
  id: number;
  type: "deposit" | "withdrawal" | "transfer" | "investment";
  amount: number;
  description: string;
  counterparty: string;
  date: string;
  status: "completed" | "pending";
}

export default function Payments() {
  const navigate = useNavigate();
  const [user] = useState(() => {
    const userData = sessionStorage.getItem("user");
    return userData ? JSON.parse(userData) : null;
  });

  const [walletBalance, setWalletBalance] = useState(125000);
  const [showBalance, setShowBalance] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "deposit" | "withdraw" | "transfer"
  >("deposit");
  const [showModal, setShowModal] = useState(false);

  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 1,
      type: "deposit",
      amount: 50000,
      description: "Fund deposit via bank transfer",
      counterparty: "Main Bank Account",
      date: "2025-01-08",
      status: "completed",
    },
    {
      id: 2,
      type: "investment",
      amount: 25000,
      description: "Investment in TechStartup Inc.",
      counterparty: "TechStartup Inc.",
      date: "2025-01-07",
      status: "completed",
    },
    {
      id: 3,
      type: "transfer",
      amount: 10000,
      description: "Fund transfer",
      counterparty: "Sarah Chen",
      date: "2025-01-06",
      status: "completed",
    },
    {
      id: 4,
      type: "withdrawal",
      amount: 5000,
      description: "Withdrawal to bank account",
      counterparty: "Main Bank Account",
      date: "2025-01-05",
      status: "completed",
    },
  ]);

  const [formData, setFormData] = useState({
    amount: "",
    bankAccount: "",
    recipientName: "",
    email: "",
    description: "",
  });

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleSubmitTransaction = () => {
    if (formData.amount) {
      const amount = parseFloat(formData.amount);
      let type: "deposit" | "withdrawal" | "transfer" = activeTab;
      let description = "";
      let counterparty = "";

      if (activeTab === "deposit") {
        description = "Fund deposit";
        counterparty = formData.bankAccount || "Bank Account";
        setWalletBalance((prev) => prev + amount);
      } else if (activeTab === "withdraw") {
        type = "withdrawal";
        description = "Withdrawal to bank account";
        counterparty = formData.bankAccount || "Bank Account";
        setWalletBalance((prev) => prev - amount);
      } else {
        description = "Fund transfer";
        counterparty = formData.recipientName || "Recipient";
        setWalletBalance((prev) => prev - amount);
      }

      const newTransaction: Transaction = {
        id: Math.max(...transactions.map((t) => t.id), 0) + 1,
        type,
        amount,
        description,
        counterparty,
        date: new Date().toISOString().split("T")[0],
        status: "pending",
      };

      setTransactions([newTransaction, ...transactions]);
      setFormData({
        amount: "",
        bankAccount: "",
        recipientName: "",
        email: "",
        description: "",
      });
      setShowModal(false);
    }
  };

  const getTrendData = () => {
    const lastMonth = transactions
      .filter((t) => t.type === "deposit")
      .reduce((sum, t) => sum + t.amount, 0);
    const deposits = transactions
      .filter((t) => t.type === "deposit")
      .reduce((sum, t) => sum + t.amount, 0);
    const withdrawals = transactions
      .filter((t) => t.type === "withdrawal")
      .reduce((sum, t) => sum + t.amount, 0);

    return { deposits, withdrawals, growth: deposits - withdrawals };
  };

  const trend = getTrendData();

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "deposit":
        return (
          <ArrowDownLeft className="w-5 h-5 text-success" />
        );
      case "withdrawal":
        return (
          <ArrowUpRight className="w-5 h-5 text-destructive" />
        );
      case "transfer":
        return (
          <Send className="w-5 h-5 text-warning" />
        );
      case "investment":
        return (
          <TrendingUp className="w-5 h-5 text-primary" />
        );
      default:
        return null;
    }
  };

  return (
    <Layout isAuthenticated={true} userRole={user.role} userName={user.name}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Wallet & Payments
          </h1>
          <p className="text-muted-foreground">
            Manage your funds and track transactions
          </p>
        </div>

        {/* Wallet Card */}
        <Card className="p-8 bg-gradient-to-br from-primary to-accent mb-8">
          <div className="flex items-start justify-between mb-8">
            <div>
              <p className="text-white/80 text-sm mb-2">Available Balance</p>
              <div className="flex items-baseline gap-3">
                <h2 className="text-5xl font-bold text-white">
                  {showBalance ? `$${walletBalance.toLocaleString()}` : "••••••"}
                </h2>
                <button
                  onClick={() => setShowBalance(!showBalance)}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  {showBalance ? (
                    <Eye className="w-5 h-5" />
                  ) : (
                    <EyeOff className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
            <CreditCard className="w-10 h-10 text-white/40" />
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8 pt-8 border-t border-white/20">
            <div>
              <p className="text-white/60 text-xs mb-1">Total Deposits</p>
              <p className="text-white font-bold">${trend.deposits.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-white/60 text-xs mb-1">Withdrawals</p>
              <p className="text-white font-bold">${trend.withdrawals.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-white/60 text-xs mb-1">Net Growth</p>
              <p className="text-white font-bold text-success">${trend.growth.toLocaleString()}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() => {
                setActiveTab("deposit");
                setShowModal(true);
              }}
              className="bg-white text-primary hover:bg-white/90"
            >
              <Plus className="w-4 h-4 mr-2" />
              Deposit
            </Button>
            <Button
              onClick={() => {
                setActiveTab("withdraw");
                setShowModal(true);
              }}
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              <Minus className="w-4 h-4 mr-2" />
              Withdraw
            </Button>
            <Button
              onClick={() => {
                setActiveTab("transfer");
                setShowModal(true);
              }}
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              <Send className="w-4 h-4 mr-2" />
              Transfer
            </Button>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                <ArrowDownLeft className="w-5 h-5 text-success" />
              </div>
            </div>
            <p className="text-muted-foreground text-sm mb-1">Total Deposits</p>
            <p className="text-2xl font-bold text-foreground">
              ${trend.deposits.toLocaleString()}
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center">
                <ArrowUpRight className="w-5 h-5 text-destructive" />
              </div>
            </div>
            <p className="text-muted-foreground text-sm mb-1">
              Total Withdrawals
            </p>
            <p className="text-2xl font-bold text-foreground">
              ${trend.withdrawals.toLocaleString()}
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Send className="w-5 h-5 text-primary" />
              </div>
            </div>
            <p className="text-muted-foreground text-sm mb-1">Transfers</p>
            <p className="text-2xl font-bold text-foreground">
              $
              {transactions
                .filter((t) => t.type === "transfer")
                .reduce((sum, t) => sum + t.amount, 0)
                .toLocaleString()}
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-warning" />
              </div>
            </div>
            <p className="text-muted-foreground text-sm mb-1">
              Total Transactions
            </p>
            <p className="text-2xl font-bold text-foreground">
              {transactions.length}
            </p>
          </Card>
        </div>

        {/* Transaction History */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">
              Transaction History
            </h2>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 text-muted-foreground font-medium">
                    Type
                  </th>
                  <th className="text-left py-3 text-muted-foreground font-medium">
                    Description
                  </th>
                  <th className="text-left py-3 text-muted-foreground font-medium">
                    Counterparty
                  </th>
                  <th className="text-left py-3 text-muted-foreground font-medium">
                    Date
                  </th>
                  <th className="text-right py-3 text-muted-foreground font-medium">
                    Amount
                  </th>
                  <th className="text-left py-3 text-muted-foreground font-medium">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="border-b border-border hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-4">
                      <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                        {getTransactionIcon(transaction.type)}
                      </div>
                    </td>
                    <td className="py-4 text-foreground">
                      {transaction.description}
                    </td>
                    <td className="py-4 text-muted-foreground">
                      {transaction.counterparty}
                    </td>
                    <td className="py-4 text-muted-foreground">
                      {transaction.date}
                    </td>
                    <td className="py-4 text-right font-semibold text-foreground">
                      {transaction.type === "deposit" ? "+" : "-"}$
                      {transaction.amount.toLocaleString()}
                    </td>
                    <td className="py-4">
                      <span
                        className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${
                          transaction.status === "completed"
                            ? "bg-success/10 text-success border border-success/20"
                            : "bg-warning/10 text-warning border border-warning/20"
                        }`}
                      >
                        {transaction.status === "completed"
                          ? "Completed"
                          : "Pending"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Transaction Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">
                  {activeTab === "deposit"
                    ? "Deposit Funds"
                    : activeTab === "withdraw"
                    ? "Withdraw Funds"
                    : "Transfer Funds"}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="text-foreground">Amount</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-3 text-foreground font-semibold">
                      $
                    </span>
                    <Input
                      type="number"
                      placeholder="0.00"
                      value={formData.amount}
                      onChange={(e) =>
                        setFormData({ ...formData, amount: e.target.value })
                      }
                      className="border-input pl-7"
                    />
                  </div>
                </div>

                {activeTab === "transfer" && (
                  <>
                    <div>
                      <Label className="text-foreground">
                        Recipient Name
                      </Label>
                      <Input
                        placeholder="Full name"
                        value={formData.recipientName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            recipientName: e.target.value,
                          })
                        }
                        className="border-input"
                      />
                    </div>
                    <div>
                      <Label className="text-foreground">Email Address</Label>
                      <Input
                        type="email"
                        placeholder="recipient@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="border-input"
                      />
                    </div>
                  </>
                )}

                {(activeTab === "deposit" || activeTab === "withdraw") && (
                  <div>
                    <Label className="text-foreground">Bank Account</Label>
                    <Input
                      placeholder="Select or add bank account"
                      value={formData.bankAccount}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          bankAccount: e.target.value,
                        })
                      }
                      className="border-input"
                    />
                  </div>
                )}

                <div>
                  <Label className="text-foreground">Description</Label>
                  <Input
                    placeholder="Optional note"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    className="border-input"
                  />
                </div>

                <div className="pt-4 flex gap-3">
                  <Button
                    onClick={() => setShowModal(false)}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSubmitTransaction}
                    className="flex-1 bg-primary hover:bg-primary/90"
                  >
                    {activeTab === "deposit"
                      ? "Deposit"
                      : activeTab === "withdraw"
                      ? "Withdraw"
                      : "Transfer"}
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </Layout>
  );
}
