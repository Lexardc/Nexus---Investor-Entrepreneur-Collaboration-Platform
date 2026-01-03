import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Video,
  Mic,
  MicOff,
  VideoOff,
  Monitor,
  Phone,
  Plus,
  X,
  Users,
  Clock,
} from "lucide-react";

interface ActiveCall {
  id: string;
  participantName: string;
  participantAvatar: string;
  startTime: Date;
  duration: number;
}

export default function VideoCalls() {
  const navigate = useNavigate();
  const [user] = useState(() => {
    const userData = sessionStorage.getItem("user");
    return userData ? JSON.parse(userData) : null;
  });

  const [activeCall, setActiveCall] = useState<ActiveCall | null>(null);
  const [cameraEnabled, setCameraEnabled] = useState(true);
  const [micEnabled, setMicEnabled] = useState(true);
  const [screenSharing, setScreenSharing] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (activeCall) {
      interval = setInterval(() => {
        setCallDuration((d) => d + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeCall]);

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleStartCall = (participantName: string, participantAvatar: string) => {
    setActiveCall({
      id: Math.random().toString(36),
      participantName,
      participantAvatar,
      startTime: new Date(),
      duration: 0,
    });
    setCallDuration(0);
  };

  const handleEndCall = () => {
    setActiveCall(null);
    setCallDuration(0);
    setCameraEnabled(true);
    setMicEnabled(true);
    setScreenSharing(false);
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${secs
        .toString()
        .padStart(2, "0")}`;
    }
    return `${minutes}:${secs.toString().padStart(2, "0")}`;
  };

  const upcomingCalls = [
    {
      id: 1,
      name: "John Smith",
      avatar: "JS",
      company: "TechStartup Inc.",
      time: "14:00 today",
    },
    {
      id: 2,
      name: "Sarah Chen",
      avatar: "SC",
      company: "InnovateLabs",
      time: "Tomorrow at 10:00",
    },
    {
      id: 3,
      name: "Mike Johnson",
      avatar: "MJ",
      company: "Venture Capital Partners",
      time: "2025-01-15 at 15:30",
    },
  ];

  const callHistory = [
    {
      id: 1,
      name: "Alice Johnson",
      date: "2025-01-08",
      duration: 45,
      status: "completed",
    },
    {
      id: 2,
      name: "David Brown",
      date: "2025-01-07",
      duration: 30,
      status: "completed",
    },
    {
      id: 3,
      name: "Emma Wilson",
      date: "2025-01-06",
      duration: 60,
      status: "completed",
    },
  ];

  if (activeCall) {
    return (
      <Layout isAuthenticated={true} userRole={user.role} userName={user.name}>
        <div className="h-[calc(100vh-100px)] bg-black flex flex-col items-center justify-center p-4">
          {/* Remote Video */}
          <div
            ref={remoteVideoRef}
            className="w-full h-full max-w-4xl bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex flex-col items-center justify-center border-2 border-primary/30 relative"
          >
            {/* Remote Participant */}
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4">
                <span className="text-white text-4xl font-bold">
                  {activeCall.participantAvatar.charAt(0)}
                </span>
              </div>
              <h2 className="text-white text-2xl font-bold">
                {activeCall.participantName}
              </h2>
              <p className="text-white/60 mt-2">
                {cameraEnabled ? "Camera on" : "Camera off"}
              </p>
            </div>

            {/* Call Duration */}
            <div className="absolute top-6 right-6 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 text-white">
              <Clock className="w-4 h-4" />
              <span className="font-mono text-sm">{formatDuration(callDuration)}</span>
            </div>

            {/* Local Preview */}
            {cameraEnabled && (
              <div className="absolute bottom-6 right-6 w-40 h-32 bg-gradient-to-br from-secondary to-primary rounded-lg border-2 border-white/20 flex items-center justify-center overflow-hidden">
                <div className="w-full h-full flex items-center justify-center bg-black/50">
                  <span className="text-white text-2xl font-bold">You</span>
                </div>
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <Button
              onClick={() => setMicEnabled(!micEnabled)}
              size="lg"
              className={`rounded-full w-14 h-14 flex items-center justify-center ${
                micEnabled
                  ? "bg-primary hover:bg-primary/90"
                  : "bg-destructive hover:bg-destructive/90"
              }`}
            >
              {micEnabled ? (
                <Mic className="w-6 h-6" />
              ) : (
                <MicOff className="w-6 h-6" />
              )}
            </Button>

            <Button
              onClick={() => setCameraEnabled(!cameraEnabled)}
              size="lg"
              className={`rounded-full w-14 h-14 flex items-center justify-center ${
                cameraEnabled
                  ? "bg-primary hover:bg-primary/90"
                  : "bg-destructive hover:bg-destructive/90"
              }`}
            >
              {cameraEnabled ? (
                <Video className="w-6 h-6" />
              ) : (
                <VideoOff className="w-6 h-6" />
              )}
            </Button>

            <Button
              onClick={() => setScreenSharing(!screenSharing)}
              size="lg"
              variant={screenSharing ? "default" : "outline"}
              className={`rounded-full w-14 h-14 flex items-center justify-center ${
                screenSharing ? "bg-accent hover:bg-accent/90" : ""
              }`}
            >
              <Monitor className="w-6 h-6" />
            </Button>

            <Button
              onClick={handleEndCall}
              size="lg"
              className="rounded-full w-14 h-14 flex items-center justify-center bg-destructive hover:bg-destructive/90"
            >
              <Phone className="w-6 h-6" />
            </Button>
          </div>

          {screenSharing && (
            <p className="text-white mt-4 text-sm">
              Screen sharing is active
            </p>
          )}
        </div>
      </Layout>
    );
  }

  return (
    <Layout isAuthenticated={true} userRole={user.role} userName={user.name}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Video Calls
          </h1>
          <p className="text-muted-foreground">
            Connect with investors and entrepreneurs face-to-face
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upcoming Calls */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">
                Upcoming Calls
              </h2>
            </div>

            <div className="space-y-3">
              {upcomingCalls.map((call) => (
                <div
                  key={call.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                      {call.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground">
                        {call.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {call.company}
                      </p>
                      <p className="text-xs text-muted-foreground">{call.time}</p>
                    </div>
                  </div>
                  <Button
                    onClick={() => handleStartCall(call.name, call.avatar)}
                    size="sm"
                    className="bg-primary hover:bg-primary/90 flex-shrink-0"
                  >
                    <Video className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </Card>

          {/* Call History */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">
                Call History
              </h2>
            </div>

            <div className="space-y-3">
              {callHistory.map((call) => (
                <div
                  key={call.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{call.name}</h3>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <p>{call.date}</p>
                      <p>{call.duration} minutes</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-success">
                      Completed
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Features */}
        <Card className="mt-8 p-6 border-primary/20 bg-primary/5">
          <h2 className="text-2xl font-bold text-foreground mb-4">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Video className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">HD Video</h3>
                <p className="text-sm text-muted-foreground">
                  Crystal clear video quality for professional meetings
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mic className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">
                  Clear Audio
                </h3>
                <p className="text-sm text-muted-foreground">
                  Noise reduction and echo cancellation technology
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Monitor className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">
                  Screen Share
                </h3>
                <p className="text-sm text-muted-foreground">
                  Share your screen for presentations and collaboration
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
}
