import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  FileText,
  Plus,
  Download,
  Signature,
  Eye,
  X,
  Upload,
  CheckCircle,
} from "lucide-react";

interface Document {
  id: number;
  name: string;
  status: "draft" | "in-review" | "signed";
  uploadedBy: string;
  uploadedDate: string;
  type: string;
  size: string;
  reviewer?: string;
  signedBy?: string;
  signedDate?: string;
}

export default function Documents() {
  const navigate = useNavigate();
  const [user] = useState(() => {
    const userData = sessionStorage.getItem("user");
    return userData ? JSON.parse(userData) : null;
  });

  const [documents, setDocuments] = useState<Document[]>([
    {
      id: 1,
      name: "Series A Term Sheet",
      status: "signed",
      uploadedBy: "John Smith",
      uploadedDate: "2025-01-08",
      type: "PDF",
      size: "2.4 MB",
      signedBy: "Alice Johnson",
      signedDate: "2025-01-08",
    },
    {
      id: 2,
      name: "Investment Agreement",
      status: "in-review",
      uploadedBy: "Sarah Chen",
      uploadedDate: "2025-01-07",
      type: "PDF",
      size: "1.8 MB",
      reviewer: "Legal Team",
    },
    {
      id: 3,
      name: "Cap Table",
      status: "draft",
      uploadedBy: "You",
      uploadedDate: "2025-01-06",
      type: "Excel",
      size: "0.5 MB",
    },
    {
      id: 4,
      name: "Pitch Deck",
      status: "signed",
      uploadedBy: "Mike Johnson",
      uploadedDate: "2025-01-05",
      type: "PDF",
      size: "3.2 MB",
      signedBy: "You",
      signedDate: "2025-01-05",
    },
  ]);

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showSignatureModal, setShowSignatureModal] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [signatureMode, setSignatureMode] = useState<"draw" | "type">("draw");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [typedSignature, setTypedSignature] = useState("");

  if (!user) {
    navigate("/login");
    return null;
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "signed":
        return "bg-success/10 text-success border-success/20";
      case "in-review":
        return "bg-warning/10 text-warning border-warning/20";
      case "draft":
        return "bg-muted text-muted-foreground border-border";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const handleSignDocument = (doc: Document) => {
    setSelectedDocument(doc);
    setShowSignatureModal(true);
  };

  const handleConfirmSignature = () => {
    if (selectedDocument) {
      setDocuments(
        documents.map((doc) =>
          doc.id === selectedDocument.id
            ? {
                ...doc,
                status: "signed" as const,
                signedBy: user.name,
                signedDate: new Date().toISOString().split("T")[0],
              }
            : doc
        )
      );
      setShowSignatureModal(false);
      setSelectedDocument(null);
      setTypedSignature("");
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext("2d");
        if (ctx) ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    setIsDrawing(true);
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;
    const rect = canvasRef.current.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;
    const rect = canvasRef.current.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  };

  return (
    <Layout isAuthenticated={true} userRole={user.role} userName={user.name}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Document Chamber
          </h1>
          <p className="text-muted-foreground">
            Manage contracts, agreements, and signatures securely
          </p>
        </div>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Documents</h2>
            <Button
              onClick={() => setShowUploadModal(true)}
              className="bg-primary hover:bg-primary/90"
            >
              <Plus className="w-4 h-4 mr-2" />
              Upload Document
            </Button>
          </div>

          {/* Status Filter Tabs */}
          <div className="flex gap-2 mb-6 border-b border-border">
            {["all", "signed", "in-review", "draft"].map((status) => (
              <button
                key={status}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground border-b-2 border-transparent hover:border-primary transition-all"
              >
                {status === "all" ? "All Documents" : status.replace("-", " ")}
              </button>
            ))}
          </div>

          {/* Documents List */}
          <div className="space-y-3">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start gap-4 flex-1">
                  <FileText className="w-10 h-10 text-primary flex-shrink-0 mt-1" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-foreground mb-1">{doc.name}</h3>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <p>
                        Uploaded by {doc.uploadedBy} on {doc.uploadedDate}
                      </p>
                      <p>
                        {doc.type} • {doc.size}
                      </p>
                      {doc.status === "signed" && doc.signedBy && (
                        <p className="flex items-center gap-1">
                          <CheckCircle className="w-3 h-3 text-success" />
                          Signed by {doc.signedBy} on {doc.signedDate}
                        </p>
                      )}
                      {doc.status === "in-review" && doc.reviewer && (
                        <p>Under review by {doc.reviewer}</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-semibold border whitespace-nowrap ${getStatusColor(
                      doc.status
                    )}`}
                  >
                    {doc.status === "signed"
                      ? "Signed"
                      : doc.status === "in-review"
                      ? "In Review"
                      : "Draft"}
                  </div>
                  <Button variant="ghost" size="sm">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                  {doc.status !== "signed" && (
                    <Button
                      onClick={() => handleSignDocument(doc)}
                      size="sm"
                      className="bg-accent hover:bg-accent/90"
                    >
                      <Signature className="w-4 h-4 mr-1" />
                      Sign
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Document Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card className="p-6">
            <h3 className="text-sm font-semibold text-muted-foreground mb-2">
              Total Documents
            </h3>
            <p className="text-3xl font-bold text-foreground">
              {documents.length}
            </p>
          </Card>
          <Card className="p-6">
            <h3 className="text-sm font-semibold text-muted-foreground mb-2">
              Signed
            </h3>
            <p className="text-3xl font-bold text-success">
              {documents.filter((d) => d.status === "signed").length}
            </p>
          </Card>
          <Card className="p-6">
            <h3 className="text-sm font-semibold text-muted-foreground mb-2">
              Pending Review
            </h3>
            <p className="text-3xl font-bold text-warning">
              {documents.filter((d) => d.status === "in-review").length}
            </p>
          </Card>
        </div>

        {/* Upload Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-foreground">
                  Upload Document
                </h2>
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                  <p className="text-sm font-medium text-foreground mb-1">
                    Drop file here or click to browse
                  </p>
                  <p className="text-xs text-muted-foreground">
                    PDF, Word, Excel up to 10MB
                  </p>
                </div>

                <div>
                  <Label className="text-foreground">Document Name</Label>
                  <Input
                    placeholder="e.g., Series A Term Sheet"
                    className="border-input"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={() => setShowUploadModal(false)}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => setShowUploadModal(false)}
                    className="flex-1 bg-primary hover:bg-primary/90"
                  >
                    Upload
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Signature Modal */}
        {showSignatureModal && selectedDocument && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">
                    E-Signature
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {selectedDocument.name}
                  </p>
                </div>
                <button
                  onClick={() => setShowSignatureModal(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Mode Selection */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button
                  onClick={() => setSignatureMode("draw")}
                  className={`p-3 rounded-lg border-2 font-medium transition-all ${
                    signatureMode === "draw"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  Draw Signature
                </button>
                <button
                  onClick={() => setSignatureMode("type")}
                  className={`p-3 rounded-lg border-2 font-medium transition-all ${
                    signatureMode === "type"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  Type Signature
                </button>
              </div>

              {/* Signature Area */}
              {signatureMode === "draw" ? (
                <>
                  <div className="border border-border rounded-lg overflow-hidden mb-4">
                    <canvas
                      ref={canvasRef}
                      width={500}
                      height={150}
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      className="w-full bg-white cursor-crosshair"
                    />
                  </div>
                  <Button
                    onClick={clearSignature}
                    variant="outline"
                    className="w-full mb-4"
                  >
                    Clear
                  </Button>
                </>
              ) : (
                <div className="mb-4">
                  <Label className="text-foreground">Your Signature</Label>
                  <Input
                    placeholder="Type your signature"
                    value={typedSignature}
                    onChange={(e) => setTypedSignature(e.target.value)}
                    className="border-input font-signature text-2xl"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    Your typed signature will appear in a signature font
                  </p>
                </div>
              )}

              {/* Legal Text */}
              <div className="bg-muted/50 p-4 rounded-lg mb-6 text-sm text-muted-foreground">
                <p>
                  By signing, you agree that this is your legal signature and
                  consent to use the electronic signature on this document.
                </p>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setShowSignatureModal(false)}
                  variant="outline"
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleConfirmSignature}
                  className="flex-1 bg-accent hover:bg-accent/90"
                >
                  <Signature className="w-4 h-4 mr-2" />
                  Sign Document
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </Layout>
  );
}
