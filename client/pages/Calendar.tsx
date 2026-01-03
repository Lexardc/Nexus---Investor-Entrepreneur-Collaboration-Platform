import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Calendar,
  Clock,
  Plus,
  X,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

interface Meeting {
  id: number;
  title: string;
  participant: string;
  date: string;
  time: string;
  duration: number;
  status: "confirmed" | "pending" | "declined";
  notes?: string;
}

interface TimeSlot {
  date: string;
  startTime: string;
  endTime: string;
}

export default function CalendarPage() {
  const navigate = useNavigate();
  const [user] = useState(() => {
    const userData = sessionStorage.getItem("user");
    return userData ? JSON.parse(userData) : null;
  });

  const [selectedDate, setSelectedDate] = useState("2025-01-10");
  const [showNewMeetingModal, setShowNewMeetingModal] = useState(false);
  const [newMeeting, setNewMeeting] = useState({
    title: "",
    participant: "",
    date: "",
    time: "",
    duration: 60,
  });

  const [meetings, setMeetings] = useState<Meeting[]>([
    {
      id: 1,
      title: "Initial Discussion",
      participant: "John Smith",
      date: "2025-01-10",
      time: "14:00",
      duration: 60,
      status: "confirmed",
      notes: "Discuss Series A funding",
    },
    {
      id: 2,
      title: "Follow-up Call",
      participant: "Sarah Chen",
      date: "2025-01-11",
      time: "10:30",
      duration: 30,
      status: "pending",
      notes: "Technical discussion",
    },
    {
      id: 3,
      title: "Due Diligence",
      participant: "Mike Johnson",
      date: "2025-01-12",
      time: "15:00",
      duration: 90,
      status: "confirmed",
    },
  ]);

  const [availabilitySlots, setAvailabilitySlots] = useState<TimeSlot[]>([
    { date: "2025-01-10", startTime: "09:00", endTime: "17:00" },
    { date: "2025-01-11", startTime: "10:00", endTime: "18:00" },
    { date: "2025-01-12", startTime: "09:00", endTime: "17:00" },
  ]);

  const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
  const [newSlot, setNewSlot] = useState({
    date: "",
    startTime: "09:00",
    endTime: "17:00",
  });

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleAddMeeting = () => {
    if (newMeeting.title && newMeeting.participant && newMeeting.date && newMeeting.time) {
      const meeting: Meeting = {
        id: Math.max(...meetings.map((m) => m.id), 0) + 1,
        title: newMeeting.title,
        participant: newMeeting.participant,
        date: newMeeting.date,
        time: newMeeting.time,
        duration: newMeeting.duration,
        status: "pending",
      };
      setMeetings([...meetings, meeting]);
      setNewMeeting({
        title: "",
        participant: "",
        date: "",
        time: "",
        duration: 60,
      });
      setShowNewMeetingModal(false);
    }
  };

  const handleAddAvailability = () => {
    if (newSlot.date && newSlot.startTime && newSlot.endTime) {
      setAvailabilitySlots([...availabilitySlots, { ...newSlot }]);
      setNewSlot({
        date: "",
        startTime: "09:00",
        endTime: "17:00",
      });
      setShowAvailabilityModal(false);
    }
  };

  const handleRemoveAvailability = (index: number) => {
    setAvailabilitySlots(availabilitySlots.filter((_, i) => i !== index));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-success/10 text-success border-success/20";
      case "pending":
        return "bg-warning/10 text-warning border-warning/20";
      case "declined":
        return "bg-destructive/10 text-destructive border-destructive/20";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const sortedMeetings = [...meetings].sort((a, b) =>
    new Date(`${a.date}T${a.time}`).getTime() >
    new Date(`${b.date}T${b.time}`).getTime()
      ? 1
      : -1
  );

  return (
    <Layout isAuthenticated={true} userRole={user.role} userName={user.name}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Calendar</h1>
          <p className="text-muted-foreground">
            Manage your meetings and availability
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Meetings List */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Meetings</h2>
                <Button
                  onClick={() => setShowNewMeetingModal(true)}
                  className="bg-primary hover:bg-primary/90"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Schedule Meeting
                </Button>
              </div>

              <div className="space-y-3">
                {sortedMeetings.map((meeting) => (
                  <div
                    key={meeting.id}
                    className="p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-foreground mb-1">
                          {meeting.title}
                        </h3>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <p>with {meeting.participant}</p>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {meeting.date} at {meeting.time}
                            <span className="text-xs">
                              ({meeting.duration} mins)
                            </span>
                          </div>
                          {meeting.notes && (
                            <p className="text-xs italic">"{meeting.notes}"</p>
                          )}
                        </div>
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-xs font-semibold border whitespace-nowrap ${getStatusColor(
                          meeting.status
                        )}`}
                      >
                        {meeting.status === "confirmed"
                          ? "Confirmed"
                          : meeting.status === "pending"
                          ? "Pending"
                          : "Declined"}
                      </div>
                    </div>
                  </div>
                ))}
                {sortedMeetings.length === 0 && (
                  <div className="text-center py-8">
                    <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                    <p className="text-muted-foreground">No meetings scheduled</p>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Availability */}
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-foreground">
                  Availability
                </h2>
                <Button
                  onClick={() => setShowAvailabilityModal(true)}
                  size="sm"
                  variant="outline"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-3">
                {availabilitySlots.map((slot, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border"
                  >
                    <div className="text-sm">
                      <p className="font-semibold text-foreground">{slot.date}</p>
                      <p className="text-xs text-muted-foreground">
                        {slot.startTime} - {slot.endTime}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRemoveAvailability(index)}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 bg-success/5 border-success/20">
              <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success" />
                Tip
              </h3>
              <p className="text-sm text-muted-foreground">
                Set your availability to help others schedule meetings with you.
              </p>
            </Card>
          </div>
        </div>

        {/* New Meeting Modal */}
        {showNewMeetingModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-foreground">
                  Schedule Meeting
                </h2>
                <button
                  onClick={() => setShowNewMeetingModal(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="text-foreground">Title</Label>
                  <Input
                    placeholder="Meeting title"
                    value={newMeeting.title}
                    onChange={(e) =>
                      setNewMeeting({ ...newMeeting, title: e.target.value })
                    }
                    className="border-input"
                  />
                </div>

                <div>
                  <Label className="text-foreground">Participant Name</Label>
                  <Input
                    placeholder="Participant name"
                    value={newMeeting.participant}
                    onChange={(e) =>
                      setNewMeeting({
                        ...newMeeting,
                        participant: e.target.value,
                      })
                    }
                    className="border-input"
                  />
                </div>

                <div>
                  <Label className="text-foreground">Date</Label>
                  <Input
                    type="date"
                    value={newMeeting.date}
                    onChange={(e) =>
                      setNewMeeting({ ...newMeeting, date: e.target.value })
                    }
                    className="border-input"
                  />
                </div>

                <div>
                  <Label className="text-foreground">Time</Label>
                  <Input
                    type="time"
                    value={newMeeting.time}
                    onChange={(e) =>
                      setNewMeeting({ ...newMeeting, time: e.target.value })
                    }
                    className="border-input"
                  />
                </div>

                <div>
                  <Label className="text-foreground">Duration (minutes)</Label>
                  <Input
                    type="number"
                    value={newMeeting.duration}
                    onChange={(e) =>
                      setNewMeeting({
                        ...newMeeting,
                        duration: parseInt(e.target.value),
                      })
                    }
                    className="border-input"
                    min="15"
                    step="15"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={() => setShowNewMeetingModal(false)}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleAddMeeting}
                    className="flex-1 bg-primary hover:bg-primary/90"
                  >
                    Schedule
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Add Availability Modal */}
        {showAvailabilityModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-foreground">
                  Add Availability
                </h2>
                <button
                  onClick={() => setShowAvailabilityModal(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="text-foreground">Date</Label>
                  <Input
                    type="date"
                    value={newSlot.date}
                    onChange={(e) =>
                      setNewSlot({ ...newSlot, date: e.target.value })
                    }
                    className="border-input"
                  />
                </div>

                <div>
                  <Label className="text-foreground">Start Time</Label>
                  <Input
                    type="time"
                    value={newSlot.startTime}
                    onChange={(e) =>
                      setNewSlot({ ...newSlot, startTime: e.target.value })
                    }
                    className="border-input"
                  />
                </div>

                <div>
                  <Label className="text-foreground">End Time</Label>
                  <Input
                    type="time"
                    value={newSlot.endTime}
                    onChange={(e) =>
                      setNewSlot({ ...newSlot, endTime: e.target.value })
                    }
                    className="border-input"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={() => setShowAvailabilityModal(false)}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleAddAvailability}
                    className="flex-1 bg-primary hover:bg-primary/90"
                  >
                    Add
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
