import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Upload, Calendar, Trophy, Target, Award, BarChart3, TrendingUp, FileText } from "lucide-react";

export function AthleteDashboard() {
  const currentDate = new Date();
  
  // Enhanced streak data
  const streakDays = [
    { date: 15, active: true, day: 'Mon' },
    { date: 16, active: true, day: 'Tue' },
    { date: 17, active: false, day: 'Wed' },
    { date: 18, active: true, day: 'Thu' },
    { date: 19, active: true, day: 'Fri' },
    { date: 20, active: true, day: 'Sat' },
    { date: 21, active: true, day: 'Sun' }
  ];

  // Current athlete data
  const currentAthlete = {
    name: "Aarav Sharma",
    age: 18,
    sport: "Cricket",
    city: "Mumbai",
    state: "Maharashtra",
    school: "DPS Mumbai",
    currentStreak: 23,
    totalPoints: 1850,
    modulesCompleted: 12,
    rank: 8
  };

  // Top performers
  const topAthletes = [
    { name: "Priya Singh", streak: 45, sport: "Badminton", points: 2340, city: "Delhi" },
    { name: "Rohan Mehta", streak: 38, sport: "Football", points: 2180, city: "Bangalore" },
    { name: "Ishika Patel", streak: 35, sport: "Swimming", points: 2050, city: "Ahmedabad" },
    { name: "Arjun Kumar", streak: 32, sport: "Hockey", points: 1980, city: "Chennai" }
  ];

  // Progress metrics
  const progressMetrics = [
    { label: "Points This Month", value: 485, max: 500, percentage: 97 },
    { label: "Modules Progress", value: 12, max: 20, percentage: 60 },
    { label: "Training Consistency", value: 23, max: 30, percentage: 77 }
  ];

  return (
    <div className="pb-20 bg-athlete-gray-light min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-athlete-saffron to-athlete-saffron-dark text-white p-4 pt-12">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-sm">AS</span>
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="truncate">Welcome back, {currentAthlete.name}!</h2>
            <p className="text-orange-100 text-sm truncate">
              {currentAthlete.city}, {currentAthlete.state} • Rank #{currentAthlete.rank}
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Enhanced Profile Card */}
        <Card className="border-l-4 border-l-athlete-saffron shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-base">Your Profile</span>
              <Badge variant="secondary" className="bg-athlete-green text-white text-xs">
                Verified Athlete
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-athlete-saffron-light rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xl text-athlete-saffron">AS</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="truncate">{currentAthlete.name}</h3>
                <p className="text-sm text-gray-600 truncate">
                  Age: {currentAthlete.age} • {currentAthlete.sport}
                </p>
                <p className="text-sm text-gray-600 truncate">
                  {currentAthlete.school}
                </p>
                <div className="flex flex-wrap gap-1 mt-2">
                  <Badge variant="outline" className="text-xs border-athlete-green text-athlete-green">
                    State Level
                  </Badge>
                  <Badge variant="outline" className="text-xs border-athlete-navy text-athlete-navy">
                    Captain
                  </Badge>
                </div>
              </div>
            </div>
            
            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-2 pt-3 border-t">
              <div className="text-center">
                <div className="text-lg text-athlete-saffron truncate">{currentAthlete.totalPoints}</div>
                <div className="text-xs text-gray-600">Total Points</div>
              </div>
              <div className="text-center">
                <div className="text-lg text-athlete-green">{currentAthlete.currentStreak}</div>
                <div className="text-xs text-gray-600">Day Streak</div>
              </div>
              <div className="text-center">
                <div className="text-lg text-athlete-navy">{currentAthlete.modulesCompleted}</div>
                <div className="text-xs text-gray-600">Modules Done</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress Metrics */}
        <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-athlete-saffron flex-shrink-0" />
              <span className="text-base">Progress Overview</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {progressMetrics.map((metric, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 truncate">{metric.label}</span>
                  <span className="text-athlete-saffron flex-shrink-0 ml-2">
                    {metric.value}/{metric.max}
                  </span>
                </div>
                <Progress value={metric.percentage} className="h-2 w-full" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Enhanced Streak Tracker */}
        <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-athlete-green flex-shrink-0" />
                <span className="text-base">Training Streak</span>
              </div>
              <Badge variant="outline" className="border-athlete-green text-athlete-green text-xs">
                <TrendingUp className="w-3 h-3 mr-1" />
                {currentAthlete.currentStreak} days
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">This Week</span>
              <span className="text-sm text-athlete-green">6/7 days completed</span>
            </div>
            <div className="space-y-2">
              <div className="grid grid-cols-7 gap-1 text-xs text-gray-500 text-center">
                {streakDays.map((day, index) => (
                  <span key={index} className="truncate">{day.day}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {streakDays.map((day, index) => (
                  <div
                    key={index}
                    className={`aspect-square rounded flex items-center justify-center text-xs transition-all ${
                      day.active
                        ? "bg-athlete-green text-white shadow-sm"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {day.date}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-athlete-green-light p-3 rounded-lg">
              <div className="flex items-start space-x-2">
                <TrendingUp className="w-4 h-4 text-athlete-green flex-shrink-0 mt-0.5" />
                <p className="text-sm text-athlete-green">
                  You're on fire! Keep your streak going to earn bonus points.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Training Video Upload */}
        <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardContent className="p-4">
            <Button className="w-full bg-athlete-green hover:bg-athlete-green-dark text-white transition-all duration-200 hover:shadow-md">
              <Upload className="w-4 h-4 mr-2 flex-shrink-0" />
              <span className="truncate">Upload Training Video</span>
            </Button>
            <p className="text-xs text-gray-500 mt-2 text-center truncate">
              Auto-timestamp: {currentDate.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        {/* Achievements Upload */}
        <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-athlete-saffron flex-shrink-0" />
              <span className="text-base truncate">Achievements & Certificates</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full bg-athlete-saffron hover:bg-athlete-saffron-dark text-white transition-all duration-200 hover:shadow-md">
              <Upload className="w-4 h-4 mr-2 flex-shrink-0" />
              <span className="truncate">Upload New Achievement</span>
            </Button>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg gap-3">
                <div className="flex items-center space-x-3 min-w-0">
                  <FileText className="w-4 h-4 text-gray-600 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm truncate">State Championship Certificate</p>
                    <p className="text-xs text-gray-500">2024-08-15</p>
                  </div>
                </div>
                <Badge variant="default" className="bg-athlete-green text-xs flex-shrink-0">
                  Verified
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Leaderboard Preview */}
        <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-athlete-saffron flex-shrink-0" />
              <span className="text-base">Top Performers - India</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topAthletes.map((athlete, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200 cursor-pointer">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${
                  index === 0 ? "bg-athlete-saffron text-white" :
                  index === 1 ? "bg-gray-400 text-white" :
                  index === 2 ? "bg-orange-500 text-white" :
                  "bg-athlete-navy text-white"
                }`}>
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{athlete.name}</p>
                  <p className="text-xs text-gray-500 truncate">{athlete.sport} • {athlete.city}</p>
                </div>
                <div className="flex flex-col gap-1 flex-shrink-0">
                  <Badge variant="outline" className="text-xs border-athlete-green text-athlete-green">
                    {athlete.streak}d
                  </Badge>
                  <Badge variant="outline" className="text-xs border-athlete-navy text-athlete-navy">
                    {athlete.points}pt
                  </Badge>
                </div>
              </div>
            ))}
            
            <Button variant="outline" className="w-full mt-3 transition-all duration-200 hover:shadow-md">
              View Full Leaderboard
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}