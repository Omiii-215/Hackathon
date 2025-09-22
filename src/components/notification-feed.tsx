import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Bell, Calendar, MapPin, Trophy, Users, Clock, GraduationCap, Star, Target, Award, TrendingUp, UserPlus, FileText, Activity, CheckCircle, Hourglass, XCircle } from "lucide-react";

type UserRole = "athlete" | "recruiter" | "school";

interface NotificationFeedProps {
  userRole: UserRole;
}

export function NotificationFeed({ userRole }: NotificationFeedProps) {
  // State to track application status for athlete notifications
  const [applicationStatus, setApplicationStatus] = useState<Record<number, 'applied' | 'pending' | 'closed'>>({});

  // Handle apply now button click
  const handleApplyNow = (notificationId: number) => {
    setApplicationStatus(prev => ({
      ...prev,
      [notificationId]: 'applied'
    }));
  };

  // Role-specific notification data
  const getNotifications = () => {
    if (userRole === "athlete") {
      return [
        {
          id: 1,
          type: "tournament",
          title: "All India School Cricket Championship",
          message: "Registration is now open for the national championship",
          eventName: "All India School Cricket Championship",
          date: "March 15, 2025",
          location: "Mumbai, Maharashtra",
          deadline: "5 days left",
          urgent: true,
          time: "2 hours ago",
          isEvent: true
        },
        {
          id: 2,
          type: "trial",
          title: "Mumbai City FC Football Trials",
          message: "Professional football trials for U-19 players",
          eventName: "Mumbai City FC Talent Hunt",
          date: "March 20, 2025",
          location: "Andheri Sports Complex, Mumbai",
          urgent: false,
          time: "3 hours ago",
          isEvent: true
        },
        {
          id: 3,
          type: "workshop",
          title: "Sports Psychology Workshop",
          message: "Mental conditioning and performance enhancement training",
          eventName: "Mental Performance Workshop",
          date: "March 25, 2025",
          location: "Delhi Sports Academy, Delhi",
          urgent: true,
          time: "1 day ago",
          isEvent: true
        },
        {
          id: 4,
          type: "tournament",
          title: "State Level Swimming Championship",
          message: "Maharashtra state swimming competition registration open",
          eventName: "Maharashtra Swimming Championship",
          date: "April 5, 2025",
          location: "Pune Aquatic Center, Pune",
          deadline: "10 days left",
          urgent: false,
          time: "2 days ago",
          isEvent: true
        },
        {
          id: 5,
          type: "trial",
          title: "Badminton Academy Selection",
          message: "National level badminton academy conducting selections",
          eventName: "Prakash Padukone Academy Trials",
          date: "March 30, 2025",
          location: "Bangalore Badminton Academy",
          urgent: false,
          time: "3 days ago",
          isEvent: true
        },
        {
          id: 6,
          type: "training",
          title: "Strength Training Module Updated",
          message: "New exercises added to your personalized training plan",
          date: "Today",
          urgent: false,
          time: "4 hours ago",
          isEvent: false
        },
        {
          id: 7,
          type: "deadline",
          title: "Nutrition Module Deadline",
          message: "Complete your nutrition assessment by March 18",
          date: "March 18, 2025",
          deadline: "2 days left",
          urgent: true,
          time: "1 day ago",
          isEvent: false
        }
      ];
    } else if (userRole === "recruiter") {
      return [
        {
          id: 1,
          type: "upload",
          title: "New Achievement Upload",
          message: "Rohan Sharma uploaded state cricket championship certificate",
          athlete: "Rohan Sharma",
          sport: "Cricket",
          urgent: false,
          time: "1 hour ago"
        },
        {
          id: 2,
          type: "streak",
          title: "Training Streak Update",
          message: "Priya Patel achieved 30-day training streak",
          athlete: "Priya Patel",
          sport: "Badminton",
          urgent: false,
          time: "3 hours ago"
        },
        {
          id: 3,
          type: "application",
          title: "Trial Application Received",
          message: "15 athletes applied for football talent hunt",
          sport: "Football",
          count: 15,
          urgent: true,
          time: "2 hours ago"
        },
        {
          id: 4,
          type: "completion",
          title: "Module Completion",
          message: "Arjun Singh completed advanced training module",
          athlete: "Arjun Singh",
          sport: "Swimming",
          urgent: false,
          time: "1 day ago"
        }
      ];
    } else { // school
      return [
        {
          id: 1,
          type: "activity",
          title: "Student Activity Summary",
          message: "5 students completed training modules this week",
          count: 5,
          urgent: false,
          time: "1 hour ago"
        },
        {
          id: 2,
          type: "endorsement",
          title: "New Endorsement Received",
          message: "Cricket coach endorsed Rahul Verma's performance",
          student: "Rahul Verma",
          sport: "Cricket",
          urgent: false,
          time: "2 hours ago"
        },
        {
          id: 3,
          type: "stats",
          title: "Weekly Participation Stats",
          message: "85% students active in sports activities this week",
          percentage: "85%",
          urgent: false,
          time: "3 hours ago"
        },
        {
          id: 4,
          type: "workshop",
          title: "Upcoming Sports Workshop",
          message: "Olympic methodology workshop scheduled for next week",
          date: "March 22, 2025",
          urgent: true,
          time: "1 day ago"
        }
      ];
    }
  };

  const notifications = getNotifications();

  const getIcon = (type: string) => {
    const iconProps = "w-5 h-5 flex-shrink-0";
    switch (type) {
      case "tournament":
        return <Trophy className={`${iconProps} text-athlete-saffron`} />;
      case "training":
        return <Target className={`${iconProps} text-athlete-green`} />;
      case "deadline":
        return <Clock className={`${iconProps} text-red-600`} />;
      case "trial":
        return <Users className={`${iconProps} text-athlete-navy`} />;
      case "workshop":
        return <GraduationCap className={`${iconProps} text-athlete-green`} />;
      case "upload":
        return <FileText className={`${iconProps} text-athlete-saffron`} />;
      case "streak":
        return <TrendingUp className={`${iconProps} text-athlete-green`} />;
      case "application":
        return <UserPlus className={`${iconProps} text-athlete-navy`} />;
      case "completion":
        return <Award className={`${iconProps} text-athlete-green`} />;
      case "activity":
        return <Activity className={`${iconProps} text-athlete-saffron`} />;
      case "endorsement":
        return <Star className={`${iconProps} text-athlete-green`} />;
      case "stats":
        return <TrendingUp className={`${iconProps} text-athlete-navy`} />;
      default:
        return <Bell className={`${iconProps} text-athlete-gray`} />;
    }
  };

  const getStatusIcon = (status: string) => {
    const iconProps = "w-4 h-4";
    switch (status) {
      case "applied":
        return <CheckCircle className={`${iconProps} text-athlete-green`} />;
      case "pending":
        return <Hourglass className={`${iconProps} text-athlete-saffron`} />;
      case "closed":
        return <XCircle className={`${iconProps} text-red-500`} />;
      default:
        return null;
    }
  };

  const getBorderColor = (type: string) => {
    if (userRole === "athlete") {
      switch (type) {
        case "tournament": return "border-l-athlete-saffron";
        case "training": return "border-l-athlete-green";
        case "deadline": return "border-l-red-500";
        case "trial": return "border-l-athlete-navy";
        case "workshop": return "border-l-athlete-green";
        default: return "border-l-athlete-gray";
      }
    } else if (userRole === "recruiter") {
      switch (type) {
        case "upload": return "border-l-athlete-saffron";
        case "streak":
        case "completion": return "border-l-athlete-green";
        case "application": return "border-l-athlete-navy";
        default: return "border-l-athlete-gray";
      }
    } else { // school
      switch (type) {
        case "activity":
        case "workshop": return "border-l-athlete-saffron";
        case "endorsement": return "border-l-athlete-green";
        case "stats": return "border-l-athlete-navy";
        default: return "border-l-athlete-gray";
      }
    }
  };

  const getHeaderGradient = () => {
    switch (userRole) {
      case "athlete": return "bg-gradient-to-r from-athlete-saffron to-athlete-saffron-dark";
      case "recruiter": return "bg-gradient-to-r from-athlete-green to-athlete-green-dark";
      case "school": return "bg-gradient-to-r from-athlete-navy to-blue-800";
      default: return "bg-gradient-to-r from-athlete-saffron to-athlete-saffron-dark";
    }
  };

  const getHeaderInfo = () => {
    switch (userRole) {
      case "athlete":
        return { title: "Your Updates", subtitle: "Competitions, training & opportunities" };
      case "recruiter":
        return { title: "Athlete Updates", subtitle: "Performance & activity tracking" };
      case "school":
        return { title: "School Updates", subtitle: "Student progress & activities" };
      default:
        return { title: "Notifications", subtitle: "Stay updated" };
    }
  };

  const urgentNotifications = notifications.filter(n => n.urgent);
  const otherNotifications = notifications.filter(n => !n.urgent);
  const headerInfo = getHeaderInfo();

  return (
    <div className="pb-20 bg-athlete-gray-light min-h-screen">
      {/* Header */}
      <div className={`${getHeaderGradient()} text-white p-4 pt-12`}>
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <Bell className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <h2 className="truncate">{headerInfo.title}</h2>
            <p className="text-white/80 text-sm truncate">{headerInfo.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Urgent Notifications */}
        {urgentNotifications.length > 0 && (
          <Card className="border-red-200 bg-red-50 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-red-700">
                <Clock className="w-5 h-5 flex-shrink-0" />
                <span>Urgent Notifications</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {urgentNotifications.map((notification) => (
                <div 
                  key={notification.id} 
                  className={`bg-white border-l-4 ${getBorderColor(notification.type)} rounded-lg p-4 space-y-3 shadow-sm hover:shadow-md transform hover:scale-[1.02] transition-all duration-200 cursor-pointer`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start space-x-3 min-w-0 flex-1">
                      {getIcon(notification.type)}
                      <div className="min-w-0 flex-1">
                        <h3 className="text-gray-900 truncate">{notification.title}</h3>
                        <p className="text-sm text-athlete-gray mt-1">{notification.message}</p>
                      </div>
                    </div>
                    <span className="text-xs text-athlete-gray flex-shrink-0">{notification.time}</span>
                  </div>

                  {/* Additional info based on role */}
                  {(notification.location || notification.date) && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-athlete-gray">
                      {notification.date && (
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4 flex-shrink-0" />
                          <span className="truncate">{notification.date}</span>
                        </div>
                      )}
                      {notification.location && (
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4 flex-shrink-0" />
                          <span className="truncate">{notification.location}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Role-specific details */}
                  {(notification.athlete || notification.sport || notification.count || notification.student || notification.percentage) && (
                    <div className="text-sm text-athlete-gray flex flex-wrap gap-2">
                      {notification.athlete && <span className="text-athlete-navy">Athlete: {notification.athlete}</span>}
                      {notification.student && <span className="text-athlete-navy">Student: {notification.student}</span>}
                      {notification.sport && <span className="text-athlete-green">Sport: {notification.sport}</span>}
                      {notification.count && <span className="text-athlete-saffron">Count: {notification.count}</span>}
                      {notification.percentage && <span className="text-athlete-green">Rate: {notification.percentage}</span>}
                    </div>
                  )}

                  {/* Apply Now button for athlete events or deadline indicator */}
                  {userRole === "athlete" && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      {notification.deadline && (
                        <Badge variant="outline" className="text-red-600 border-red-300 w-fit">
                          <Clock className="w-3 h-3 mr-1" />
                          {notification.deadline}
                        </Badge>
                      )}
                      
                      {notification.isEvent && (notification.type === "trial" || notification.type === "workshop" || notification.type === "tournament") ? (
                        <div className="flex items-center gap-2">
                          {applicationStatus[notification.id] ? (
                            <Badge variant="outline" className={`w-fit ${
                              applicationStatus[notification.id] === 'applied' 
                                ? 'text-athlete-green border-athlete-green bg-athlete-green-light' 
                                : applicationStatus[notification.id] === 'pending'
                                ? 'text-athlete-saffron border-athlete-saffron bg-athlete-saffron-light'
                                : 'text-red-500 border-red-500 bg-red-50'
                            }`}>
                              {getStatusIcon(applicationStatus[notification.id])}
                              <span className="ml-1 capitalize">{applicationStatus[notification.id]}</span>
                            </Badge>
                          ) : (
                            <Button 
                              size="sm" 
                              onClick={() => handleApplyNow(notification.id)}
                              className="bg-athlete-saffron hover:bg-athlete-saffron-dark text-white transition-all duration-200 hover:shadow-md w-fit"
                            >
                              Apply Now
                            </Button>
                          )}
                        </div>
                      ) : notification.deadline && !notification.isEvent ? (
                        <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white transition-all duration-200 hover:shadow-md w-fit">
                          Take Action
                        </Button>
                      ) : null}
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* All Notifications */}
        <Card className="shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle>Recent Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {otherNotifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`border-l-4 ${getBorderColor(notification.type)} bg-white rounded-lg p-4 space-y-3 hover:shadow-md transform hover:scale-[1.01] transition-all duration-200 cursor-pointer`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start space-x-3 min-w-0 flex-1">
                    {getIcon(notification.type)}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-gray-900 truncate">{notification.title}</h3>
                      <p className="text-sm text-athlete-gray mt-1">{notification.message}</p>
                    </div>
                  </div>
                  <span className="text-xs text-athlete-gray flex-shrink-0">{notification.time}</span>
                </div>

                {/* Additional info */}
                {(notification.location || notification.date) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-athlete-gray">
                    {notification.date && (
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">{notification.date}</span>
                      </div>
                    )}
                    {notification.location && (
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">{notification.location}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Role-specific details */}
                {(notification.athlete || notification.sport || notification.count || notification.student || notification.percentage) && (
                  <div className="text-sm text-athlete-gray flex flex-wrap gap-2">
                    {notification.athlete && <span className="text-athlete-navy">Athlete: {notification.athlete}</span>}
                    {notification.student && <span className="text-athlete-navy">Student: {notification.student}</span>}
                    {notification.sport && <span className="text-athlete-green">Sport: {notification.sport}</span>}
                    {notification.count && <span className="text-athlete-saffron">Count: {notification.count}</span>}
                    {notification.percentage && <span className="text-athlete-green">Rate: {notification.percentage}</span>}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <Badge 
                    variant="outline" 
                    className={`w-fit ${
                      userRole === "athlete" 
                        ? "text-athlete-saffron border-athlete-saffron" 
                        : userRole === "recruiter"
                        ? "text-athlete-green border-athlete-green"
                        : "text-athlete-navy border-athlete-navy"
                    }`}
                  >
                    {notification.type}
                  </Badge>
                  
                  {/* Athlete-specific button logic */}
                  {userRole === "athlete" ? (
                    <div className="flex flex-wrap gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="transition-all duration-200 hover:shadow-md"
                      >
                        View Details
                      </Button>
                      
                      {notification.isEvent && (notification.type === "trial" || notification.type === "workshop" || notification.type === "tournament") ? (
                        applicationStatus[notification.id] ? (
                          <Badge variant="outline" className={`${
                            applicationStatus[notification.id] === 'applied' 
                              ? 'text-athlete-green border-athlete-green bg-athlete-green-light' 
                              : applicationStatus[notification.id] === 'pending'
                              ? 'text-athlete-saffron border-athlete-saffron bg-athlete-saffron-light'
                              : 'text-red-500 border-red-500 bg-red-50'
                          }`}>
                            {getStatusIcon(applicationStatus[notification.id])}
                            <span className="ml-1 capitalize">{applicationStatus[notification.id]}</span>
                          </Badge>
                        ) : (
                          <Button 
                            size="sm" 
                            onClick={() => handleApplyNow(notification.id)}
                            className="bg-athlete-saffron hover:bg-athlete-saffron-dark text-white transition-all duration-200 hover:shadow-md"
                          >
                            Apply Now
                          </Button>
                        )
                      ) : (
                        <Button 
                          size="sm" 
                          className="bg-athlete-saffron hover:bg-athlete-saffron-dark text-white transition-all duration-200 hover:shadow-md"
                        >
                          Action
                        </Button>
                      )}
                    </div>
                  ) : (
                    /* Non-athlete users (recruiters and schools) keep original buttons */
                    <div className="flex flex-wrap gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="transition-all duration-200 hover:shadow-md"
                      >
                        View Details
                      </Button>
                      <Button 
                        size="sm" 
                        className={`${
                          userRole === "recruiter"
                            ? "bg-athlete-green hover:bg-athlete-green-dark"
                            : "bg-athlete-navy hover:bg-blue-800"
                        } text-white transition-all duration-200 hover:shadow-md`}
                      >
                        {userRole === "recruiter" ? "Review" : "Action"}
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}