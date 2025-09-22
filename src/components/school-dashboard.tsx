import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { School, Users, TrendingUp, Award, BarChart3, Upload, FileText, Star, Trophy, Calendar, MapPin, Bell, GraduationCap, Target, Clock } from "lucide-react";

export function SchoolDashboard() {
  const [selectedTab, setSelectedTab] = useState("overview");

  // School data - Kendriya Vidyalaya Bangalore
  const schoolInfo = {
    name: "Kendriya Vidyalaya Bangalore",
    city: "Bangalore",
    state: "Karnataka", 
    totalAthletes: 42,
    activeAthletes: 35,
    participationRate: 83,
    establishedYear: 1963,
    affiliation: "CBSE",
    sportsInfrastructure: ["2 Cricket Fields", "1 Football Ground", "4 Badminton Courts", "1 Swimming Pool"]
  };

  // Only athletes from this specific school
  const schoolAthletes = [
    {
      id: 1,
      name: "Rohan Mehta",
      sport: "Football",
      grade: "11th",
      age: 16,
      streak: 48,
      points: 2980,
      modules: 15,
      gpa: 3.9,
      status: "Active",
      achievements: 6,
      recentActivity: "Completed Striker Techniques Module",
      activityTime: "2 hours ago",
      enrolled: "2022-07-15",
      specialization: ["Midfielder", "Striker"],
      endorsed: true,
      endorsements: 2,
      parentContact: "+91-9876543210"
    },
    {
      id: 2,
      name: "Ishika Patel", 
      sport: "Swimming",
      grade: "12th",
      age: 17,
      streak: 46,
      points: 2890,
      modules: 12,
      gpa: 3.7,
      status: "Active",
      achievements: 3,
      recentActivity: "Achieved 45-day training streak",
      activityTime: "1 day ago",
      enrolled: "2021-08-20",
      specialization: ["Freestyle", "Butterfly"],
      endorsed: false,
      endorsements: 1,
      parentContact: "+91-9876543211"
    },
    {
      id: 3,
      name: "Kavya Reddy",
      sport: "Tennis",
      grade: "10th", 
      age: 15,
      streak: 41,
      points: 2750,
      modules: 11,
      gpa: 3.8,
      status: "Active",
      achievements: 2,
      recentActivity: "Uploaded match performance video",
      activityTime: "3 hours ago",
      enrolled: "2022-06-10",
      specialization: ["Singles", "Doubles"],
      endorsed: true,
      endorsements: 3,
      parentContact: "+91-9876543212"
    },
    {
      id: 4,
      name: "Arjun Singh",
      sport: "Athletics",
      grade: "11th",
      age: 16,
      streak: 38,
      points: 2650,
      modules: 13,
      gpa: 3.6,
      status: "Active", 
      achievements: 4,
      recentActivity: "Completed Speed Training Module",
      activityTime: "1 day ago",
      enrolled: "2022-04-05",
      specialization: ["100m Sprint", "Long Jump"],
      endorsed: false,
      endorsements: 0,
      parentContact: "+91-9876543213"
    }
  ];

  // Sport statistics for the school
  const sportStats = [
    { sport: "Football", athletes: 8, percentage: 19, avgPoints: 2650, topPerformer: "Rohan Mehta" },
    { sport: "Swimming", athletes: 6, percentage: 14, avgPoints: 2580, topPerformer: "Ishika Patel" },
    { sport: "Tennis", athletes: 7, percentage: 17, avgPoints: 2480, topPerformer: "Kavya Reddy" },
    { sport: "Athletics", athletes: 9, percentage: 21, avgPoints: 2420, topPerformer: "Arjun Singh" },
    { sport: "Cricket", athletes: 5, percentage: 12, avgPoints: 2350, topPerformer: "Vikram Kumar" },
    { sport: "Badminton", athletes: 4, percentage: 10, avgPoints: 2280, topPerformer: "Ananya Sharma" },
    { sport: "Basketball", athletes: 3, percentage: 7, avgPoints: 2180, topPerformer: "Rahul Gupta" }
  ];

  // School achievements and certificates
  const schoolAchievements = [
    {
      id: 1,
      title: "District Football Championship 2024",
      sport: "Football",
      position: "Winners",
      date: "2024-03-15",
      students: ["Rohan Mehta", "Arjun Singh"],
      certificateUploaded: true,
      verified: true
    },
    {
      id: 2,
      title: "State Swimming Championship 2024", 
      sport: "Swimming",
      position: "2nd Place",
      date: "2024-02-20",
      students: ["Ishika Patel"],
      certificateUploaded: true,
      verified: true
    },
    {
      id: 3,
      title: "Inter-School Tennis Tournament",
      sport: "Tennis", 
      position: "Semi-Finals",
      date: "2024-01-28",
      students: ["Kavya Reddy"],
      certificateUploaded: false,
      verified: false
    }
  ];

  // Upcoming events and opportunities for students
  const upcomingEvents = [
    {
      id: 1,
      title: "Karnataka State Athletics Championship",
      sport: "Athletics",
      date: "2025-04-15",
      location: "Bangalore",
      type: "Competition",
      eligibleStudents: 3,
      registrationDeadline: "2025-03-20"
    },
    {
      id: 2,
      title: "Swimming Technique Workshop",
      sport: "Swimming",
      date: "2025-03-25",
      location: "KV Bangalore Campus",
      type: "Workshop",
      eligibleStudents: 6,
      registrationDeadline: "2025-03-15"
    },
    {
      id: 3,
      title: "South Zone Football Trials",
      sport: "Football",
      date: "2025-04-02",
      location: "Bangalore Sports Complex",
      type: "Trial",
      eligibleStudents: 8,
      registrationDeadline: "2025-03-25"
    }
  ];

  const getGradeColor = (gpa: number) => {
    if (gpa >= 3.7) return "text-athlete-green";
    if (gpa >= 3.3) return "text-athlete-saffron";
    return "text-red-500";
  };

  const totalPoints = schoolAthletes.reduce((sum, athlete) => sum + athlete.points, 0);
  const avgPoints = Math.round(totalPoints / schoolAthletes.length);

  return (
    <div className="pb-20 bg-athlete-gray-light min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-athlete-navy to-blue-800 text-white p-4 pt-12">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <School className="w-6 h-6" />
          </div>
          <div>
            <h2>{schoolInfo.name}</h2>
            <p className="text-blue-100 text-sm">{schoolInfo.city}, {schoolInfo.state} • Athletic Department</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* School Access Notice */}
        <Card className="border-l-4 border-l-athlete-navy bg-athlete-navy-light shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <School className="w-5 h-5 text-athlete-navy mt-0.5" />
              <div>
                <p className="text-sm text-athlete-navy">
                  <strong>School Admin Access:</strong> You can view and track only your school's {schoolAthletes.length} athletes. 
                  Endorse performances, upload certificates, and monitor student progress. No access to other schools' data.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="border-l-4 border-l-athlete-saffron shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-4 text-center">
              <Users className="w-8 h-8 text-athlete-saffron mx-auto mb-2" />
              <p className="text-2xl text-athlete-saffron">{schoolInfo.totalAthletes}</p>
              <p className="text-sm text-gray-600">Registered Athletes</p>
              <p className="text-xs text-athlete-green">+{schoolAthletes.length} active</p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-athlete-green shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-4 text-center">
              <TrendingUp className="w-8 h-8 text-athlete-green mx-auto mb-2" />
              <p className="text-2xl text-athlete-green">{schoolInfo.participationRate}%</p>
              <p className="text-sm text-gray-600">Participation Rate</p>
              <p className="text-xs text-athlete-green">Above district avg</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-4 text-center">
              <BarChart3 className="w-6 h-6 text-athlete-navy mx-auto mb-2" />
              <p className="text-lg text-athlete-navy">{avgPoints}</p>
              <p className="text-sm text-gray-600">Avg Points</p>
            </CardContent>
          </Card>
          <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-4 text-center">
              <Trophy className="w-6 h-6 text-athlete-saffron mx-auto mb-2" />
              <p className="text-lg text-athlete-saffron">{schoolAthletes.reduce((sum, a) => sum + a.achievements, 0)}</p>
              <p className="text-sm text-gray-600">Total Awards</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="athletes" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="athletes">Athletes</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
          </TabsList>

          <TabsContent value="athletes">
            {/* Student Athletes Directory */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Student Athletes Directory</span>
                  <Badge variant="outline" className="border-athlete-navy text-athlete-navy">
                    {schoolAthletes.length} Athletes
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {schoolAthletes.map((athlete) => (
                  <div key={athlete.id} className="border rounded-lg p-4 space-y-3 hover:shadow-md transform hover:scale-[1.01] transition-all duration-200 hover:border-athlete-navy/50">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center space-x-3 min-w-0 flex-1">
                        <div className="w-12 h-12 bg-athlete-saffron-light rounded-full flex items-center justify-center relative flex-shrink-0">
                          <span className="text-sm text-athlete-saffron">{athlete.name.split(' ').map(n => n[0]).join('')}</span>
                          {athlete.endorsed && (
                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-athlete-green rounded-full flex items-center justify-center">
                              <Star className="w-2 h-2 text-white fill-current" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="text-sm truncate">{athlete.name}</h4>
                            <Badge variant="outline" className="text-xs border-athlete-navy text-athlete-navy flex-shrink-0">
                              Grade {athlete.grade}
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-600 truncate">{athlete.sport} • Age {athlete.age}</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {athlete.specialization.map((spec, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs border-athlete-green text-athlete-green">
                                {spec}
                              </Badge>
                            ))}
                          </div>
                          <p className="text-xs text-gray-500 truncate">Enrolled: {new Date(athlete.enrolled).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <Badge 
                          variant={athlete.status === "Active" ? "default" : "secondary"}
                          className={`${athlete.status === "Active" ? "bg-athlete-green" : ""} text-xs`}
                        >
                          {athlete.status}
                        </Badge>
                        <p className={`text-xs mt-1 ${getGradeColor(athlete.gpa)}`}>GPA: {athlete.gpa}</p>
                        <p className="text-xs text-gray-500">{athlete.endorsements} endorsements</p>
                      </div>
                    </div>

                    {/* Performance Metrics */}
                    <div className="grid grid-cols-4 gap-4 py-2 border-t border-b bg-athlete-gray-light/50 rounded">
                      <div className="text-center">
                        <p className="text-sm text-athlete-green">{athlete.streak}</p>
                        <p className="text-xs text-gray-600">Streak</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-athlete-saffron">{athlete.points}</p>
                        <p className="text-xs text-gray-600">Points</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-athlete-navy">{athlete.modules}</p>
                        <p className="text-xs text-gray-600">Modules</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-purple-600">{athlete.achievements}</p>
                        <p className="text-xs text-gray-600">Awards</p>
                      </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-athlete-navy-light p-3 rounded-lg">
                      <p className="text-sm text-athlete-navy">
                        <strong>Latest:</strong> {athlete.recentActivity}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{athlete.activityTime}</p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button 
                        size="sm" 
                        className="flex-1 bg-athlete-navy hover:bg-blue-800 transition-all duration-200 hover:shadow-md"
                      >
                        <Star className="w-4 h-4 mr-1 flex-shrink-0" />
                        <span className="truncate">{athlete.endorsed ? "Update Endorsement" : "Endorse Performance"}</span>
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 transition-all duration-200 hover:shadow-md hover:border-athlete-green">
                        <FileText className="w-4 h-4 mr-1 flex-shrink-0" />
                        <span className="truncate">View Profile</span>
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            {/* Sport Analytics */}
            <Card className="mb-4">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5 text-athlete-navy" />
                  <span>Sport-wise Performance</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {sportStats.map((sport, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-700">{sport.sport}</span>
                      <div className="text-right">
                        <span className="text-athlete-saffron">{sport.athletes} athletes</span>
                        <span className="text-gray-500 ml-2">Avg: {sport.avgPoints}pts</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-athlete-saffron h-2 rounded-full transition-all duration-1000" 
                        style={{ width: `${sport.percentage * 4}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500">Top performer: {sport.topPerformer}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Performance Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-athlete-green" />
                  <span>Performance Trends</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-athlete-green-light rounded-lg">
                    <p className="text-lg text-athlete-green">+{Math.round(Math.random() * 15 + 5)}%</p>
                    <p className="text-sm text-gray-600">Points Growth (Month)</p>
                  </div>
                  <div className="text-center p-4 bg-athlete-saffron-light rounded-lg">
                    <p className="text-lg text-athlete-saffron">{Math.round(Math.random() * 5 + 35)}</p>
                    <p className="text-sm text-gray-600">Avg Streak Days</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements">
            {/* Upload Section */}
            <Card className="mb-4">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Upload className="w-5 h-5 text-athlete-navy" />
                  <span>Upload School Achievement</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-athlete-navy hover:bg-blue-800 text-white transition-all duration-200 hover:shadow-md">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Achievement Certificate
                </Button>
              </CardContent>
            </Card>

            {/* School Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5 text-athlete-saffron" />
                  <span>School Achievements</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {schoolAchievements.map((achievement) => (
                  <div key={achievement.id} className="border rounded-lg p-4 space-y-3 hover:shadow-md transition-all duration-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm">{achievement.title}</h4>
                        <p className="text-xs text-gray-600">{achievement.sport} • {achievement.position}</p>
                        <p className="text-xs text-gray-500">{new Date(achievement.date).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <Badge 
                          variant={achievement.verified ? "default" : "secondary"}
                          className={achievement.verified ? "bg-athlete-green" : ""}
                        >
                          {achievement.verified ? "Verified" : "Pending"}
                        </Badge>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Students involved:</p>
                      <div className="flex space-x-1">
                        {achievement.students.map((student, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs border-athlete-saffron text-athlete-saffron">
                            {student}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {!achievement.certificateUploaded && (
                      <Button size="sm" variant="outline" className="w-full hover:border-athlete-navy">
                        <Upload className="w-4 h-4 mr-1" />
                        Upload Certificate
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events">
            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-athlete-green" />
                  <span>Upcoming Opportunities</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="border rounded-lg p-4 space-y-3 hover:shadow-md transition-all duration-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm">{event.title}</h4>
                        <p className="text-xs text-gray-600">{event.sport} • {event.type}</p>
                        <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                          <Calendar className="w-3 h-3" />
                          <span>{new Date(event.date).toLocaleDateString()}</span>
                          <MapPin className="w-3 h-3 ml-2" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline" className="border-athlete-green text-athlete-green">
                          {event.eligibleStudents} eligible
                        </Badge>
                      </div>
                    </div>

                    <div className="bg-athlete-saffron-light p-3 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-athlete-saffron" />
                        <p className="text-sm text-athlete-saffron">
                          Registration deadline: {new Date(event.registrationDeadline).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <Button size="sm" className="w-full bg-athlete-green hover:bg-athlete-green-dark transition-all duration-200">
                      <Bell className="w-4 h-4 mr-1" />
                      Notify Eligible Students
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}