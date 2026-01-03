import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Zap } from "lucide-react";

interface PlaceholderProps {
  title?: string;
  description?: string;
}

export default function Placeholder({
  title = "Page Under Development",
  description = "This page is currently being developed. Check back soon for updates!",
}: PlaceholderProps) {
  return (
    <Layout>
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
        <Card className="max-w-md w-full p-8 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
            <Zap className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-3">{title}</h1>
          <p className="text-muted-foreground mb-8">{description}</p>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Want to help us build this page? Let us know what features you'd like to see!
            </p>
            <Link to="/dashboard" className="block">
              <Button className="w-full bg-primary hover:bg-primary/90">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </Layout>
  );
}
