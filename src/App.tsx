import { useState } from "react";
import { LoginScreen } from "./components/login-screen";
import { BottomNavigation } from "./components/bottom-navigation";
import { AthleteDashboard } from "./components/athlete-dashboard";
import { RecruiterDashboard } from "./components/recruiter-dashboard";
import { SchoolDashboard } from "./components/school-dashboard";
import { TrainingModules } from "./components/training-modules";
import { NotificationFeed } from "./components/notification-feed";
import { Leaderboard } from "./components/leaderboard";
import { ProfileScreen } from "./components/profile-screen";

type UserRole = "athlete" | "recruiter" | "school";

// Move LoadingSpinner outside of App component to prevent recreation on every render
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-athlete-saffron"></div>
  </div>
);

export default function App() {
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [activeTab, setActiveTab] = useState("home");

  // If user hasn't logged in yet, show login screen
  if (!userRole) {
    return <LoginScreen onRoleSelect={setUserRole} />;
  }

  // Render the appropriate screen based on active tab
  const renderScreen = () => {
    switch (activeTab) {
      case "home":
        switch (userRole) {
          case "athlete":
            return <AthleteDashboard />;
          case "recruiter":
            return <RecruiterDashboard />;
          case "school":
            return <SchoolDashboard />;
          default:
            return <AthleteDashboard />;
        }
      case "modules":
        // Training modules are only available to athletes
        if (userRole === "athlete") {
          return <TrainingModules />;
        } else {
          // Redirect non-athletes to their respective dashboards
          switch (userRole) {
            case "recruiter":
              return <RecruiterDashboard />;
            case "school":
              return <SchoolDashboard />;
            default:
              return <AthleteDashboard />;
          }
        }
      case "leaderboard":
        return <Leaderboard userRole={userRole} />;
      case "notifications":
        return <NotificationFeed userRole={userRole} />;
      case "profile":
        return <ProfileScreen userRole={userRole} />;
      default:
        return <AthleteDashboard />;
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen relative">
      {renderScreen()}
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} userRole={userRole} />
    </div>
  );
}