import { useState, useMemo, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Search, Filter, Play, Star, MessageCircle, Calendar, BarChart3, Users, TrendingUp, MapPin, UserPlus, GraduationCap, FileText, Send } from "lucide-react";

export function RecruiterDashboard() {
  const [selectedSport, setSelectedSport] = useState<string>("all");
  const [selectedAge, setSelectedAge] = useState<string>("all");
  const [selectedState, setSelectedState] = useState<string>("all");
  const [selectedPerformance, setSelectedPerformance] = useState<string>("all");

  // Memoized change handlers
  const handleSportChange = useCallback((value: string) => setSelectedSport(value), []);
  const handleAgeChange = useCallback((value: string) => setSelectedAge(value), []);
  const handleStateChange = useCallback((value: string) => setSelectedState(value), []);
  const handlePerformanceChange = useCallback((value: string) => setSelectedPerformance(value), []);

  // Static athlete data - memoized to prevent re-creation
  const athletes = useMemo(() => [
    {
      id: 1,
      name: "Aarav Sharma",
      age: 18,
      sport: "Cricket",
      city: "Mumbai",
      state: "Maharashtra",
      streak: 58,
      points: 3240,
      modules: 18,
      rating: 4.8,
      school: "DPS Mumbai",
      publicProfile: true,
      achievements: 5,
      recentActivity: "Completed Advanced Batting Module",
      activityTime: "3 hours ago",
      verified: true,
      specialization: ["Batting", "Wicket Keeping"],
      meritScore: 85,
      referrals: 3
    },
    {
      id: 2,
      name: "Priya Singh",
      age: 17,
      sport: "Badminton",
      city: "Delhi",
      state: "Delhi",
      streak: 52,
      points: 3120,
      modules: 16,
      rating: 4.6,
      school: "St. Xavier's Delhi",
      publicProfile: true,
      achievements: 4,
      recentActivity: "Achieved 50-day training streak",
      activityTime: "1 day ago",
      verified: true,
      specialization: ["Singles", "Doubles"],
      meritScore: 78,
      referrals: 2
    },
    {
      id: 3,
      name: "Rohan Mehta",
      age: 16,
      sport: "Football",
      city: "Bangalore",
      state: "Karnataka",
      streak: 48,
      points: 2980,
      modules: 15,
      rating: 4.9,
      school: "Kendriya Vidyalaya",
      publicProfile: true,
      achievements: 6,
      recentActivity: "Uploaded match performance video",
      activityTime: "5 hours ago",
      verified: false,
      specialization: ["Midfielder", "Striker"],
      meritScore: 92,
      referrals: 5
    },
    {
      id: 4,
      name: "Arjun Kumar",
      age: 17,
      sport: "Hockey",
      city: "Chennai",
      state: "Tamil Nadu",
      streak: 44,
      points: 2810,
      modules: 14,
      rating: 4.7,
      school: "DAV Public School",
      publicProfile: true,
      achievements: 4,
      recentActivity: "Completed Defensive Techniques Module",
      activityTime: "2 days ago",
      verified: true,
      specialization: ["Defense", "Penalty Corner"],
      meritScore: 72,
      referrals: 1
    },
    {
      id: 5,
      name: "Kavya Reddy",
      age: 16,
      sport: "Swimming",
      city: "Hyderabad",
      state: "Telangana",
      streak: 41,
      points: 2750,
      modules: 12,
      rating: 4.5,
      school: "Oakridge International",
      publicProfile: false,
      achievements: 3,
      recentActivity: "Completed Stroke Improvement Module",
      activityTime: "1 day ago",
      verified: true,
      specialization: ["Freestyle", "Butterfly"],
      meritScore: 65,
      referrals: 0
    }
  ], []);

  // Static schools data - memoized to prevent re-creation
  const schools = useMemo(() => [
    {
      id: 1,
      name: "DPS Mumbai",
      city: "Mumbai",
      state: "Maharashtra",
      athletes: 45,
      topSports: ["Cricket", "Swimming", "Athletics"],
      contact: "sports@dpsmumbai.edu.in",
      lastWorkshop: "2 months ago"
    },
    {
      id: 2,
      name: "St. Xavier's Delhi",
      city: "Delhi", 
      state: "Delhi",
      athletes: 38,
      topSports: ["Badminton", "Tennis", "Basketball"],
      contact: "athletics@stxaviers.edu.in",
      lastWorkshop: "4 months ago"
    },
    {
      id: 3,
      name: "Kendriya Vidyalaya Bangalore",
      city: "Bangalore",
      state: "Karnataka",
      athletes: 42,
      topSports: ["Football", "Hockey", "Athletics"],
      contact: "sports@kvbangalore.edu.in",
      lastWorkshop: "1 month ago"
    }
  ], []);

  // Memoized calculations to prevent re-renders
  const filteredAthletes = useMemo(() => {
    return athletes.filter(athlete => {
      if (selectedSport !== "all" && athlete.sport.toLowerCase() !== selectedSport.toLowerCase()) return false;
      if (selectedAge !== "all") {
        const [min, max] = selectedAge.split("-").map(Number);
        if (athlete.age < min || athlete.age > max) return false;
      }
      if (selectedState !== "all" && athlete.state.toLowerCase() !== selectedState.toLowerCase()) return false;
      if (selectedPerformance !== "all") {
        if (selectedPerformance === "elite" && athlete.points < 2000) return false;
        if (selectedPerformance === "advanced" && (athlete.points < 1500 || athlete.points >= 2000)) return false;
        if (selectedPerformance === "intermediate" && (athlete.points < 1000 || athlete.points >= 1500)) return false;
      }
      return true;
    });
  }, [selectedSport, selectedAge, selectedState, selectedPerformance]);

  // Memoized top performing athletes to prevent re-computation
  const topByStreak = useMemo(() => {
    return [...athletes].sort((a, b) => b.streak - a.streak).slice(0, 5);
  }, [athletes]);

  const topByPoints = useMemo(() => {
    return [...athletes].sort((a, b) => b.points - a.points).slice(0, 5);
  }, [athletes]);

  // Fixed recent activity - use first 3 athletes instead of random
  const recentlyActive = useMemo(() => {
    return athletes.slice(0, 3);
  }, [athletes]);

  return (
    <div className="pb-20 bg-athlete-gray-light min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-athlete-green to-athlete-green-dark text-white p-4 pt-12">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <Search className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-medium">Talent Discovery Hub</h2>
            <p className="text-green-100 text-sm">Find and nurture India's sporting talents</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Quick Analytics */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-3 text-center">
              <Users className="w-6 h-6 text-athlete-saffron mx-auto mb-1 flex-shrink-0" />
              <p className="text-lg text-athlete-saffron font-medium">{athletes.length}</p>
              <p className="text-xs text-gray-600 leading-tight">Available Athletes</p>
            </CardContent>
          </Card>
          <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-3 text-center">
              <TrendingUp className="w-6 h-6 text-athlete-green mx-auto mb-1 flex-shrink-0" />
              <p className="text-lg text-athlete-green font-medium">{athletes.filter(a => a.publicProfile).length}</p>
              <p className="text-xs text-gray-600 leading-tight">Public Profiles</p>
            </CardContent>
          </Card>
          <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-3 text-center">
              <MapPin className="w-6 h-6 text-athlete-navy mx-auto mb-1 flex-shrink-0" />
              <p className="text-lg text-athlete-navy font-medium">{new Set(athletes.map(a => a.state)).size}</p>
              <p className="text-xs text-gray-600 leading-tight">States Covered</p>
            </CardContent>
          </Card>
        </div>

        {/* Advanced Search Filters */}
        <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-base">
              <Filter className="w-5 h-5 text-athlete-green flex-shrink-0" />
              <span className="truncate">Advanced Talent Filters</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input placeholder="Search by name, school, sport, or specialization..." className="w-full" />
            
            <div className="grid grid-cols-2 gap-3">
              <Select value={selectedSport} onValueChange={handleSportChange}>
                <SelectTrigger className="min-w-0">
                  <SelectValue placeholder="Sport" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sports</SelectItem>
                  <SelectItem value="cricket">Cricket</SelectItem>
                  <SelectItem value="badminton">Badminton</SelectItem>
                  <SelectItem value="football">Football</SelectItem>
                  <SelectItem value="hockey">Hockey</SelectItem>
                  <SelectItem value="swimming">Swimming</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedAge} onValueChange={handleAgeChange}>
                <SelectTrigger className="min-w-0">
                  <SelectValue placeholder="Age Group" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Ages</SelectItem>
                  <SelectItem value="14-16">14-16 years</SelectItem>
                  <SelectItem value="17-18">17-18 years</SelectItem>
                  <SelectItem value="19-21">19-21 years</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <Select value={selectedState} onValueChange={handleStateChange}>
                <SelectTrigger className="min-w-0">
                  <SelectValue placeholder="State" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All States</SelectItem>
                  <SelectItem value="maharashtra">Maharashtra</SelectItem>
                  <SelectItem value="delhi">Delhi</SelectItem>
                  <SelectItem value="karnataka">Karnataka</SelectItem>
                  <SelectItem value="tamil nadu">Tamil Nadu</SelectItem>
                  <SelectItem value="telangana">Telangana</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedPerformance} onValueChange={handlePerformanceChange}>
                <SelectTrigger className="min-w-0">
                  <SelectValue placeholder="Performance Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="elite">Elite (2000+ points)</SelectItem>
                  <SelectItem value="advanced">Advanced (1500-2000)</SelectItem>
                  <SelectItem value="intermediate">Intermediate (1000-1500)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <Badge variant="outline" className="border-athlete-green text-athlete-green text-xs">
                {filteredAthletes.length} athletes found
              </Badge>
              <span className="text-xs text-gray-400">•</span>
              <span className="text-xs text-gray-600">{filteredAthletes.filter(a => a.publicProfile).length} with public profiles</span>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs defaultValue="athletes" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3 h-12 p-1 bg-white border border-gray-200">
            <TabsTrigger 
              value="athletes" 
              className="h-10 px-3 text-xs sm:text-sm font-medium rounded-md transition-all duration-200 data-[state=active]:bg-athlete-green data-[state=active]:text-white data-[state=active]:shadow-sm hover:bg-gray-50"
            >
              <span className="hidden sm:inline whitespace-nowrap">Athlete Profiles</span>
              <span className="sm:hidden">Athletes</span>
            </TabsTrigger>
            <TabsTrigger 
              value="analytics" 
              className="h-10 px-3 text-xs sm:text-sm font-medium rounded-md transition-all duration-200 data-[state=active]:bg-athlete-saffron data-[state=active]:text-white data-[state=active]:shadow-sm hover:bg-gray-50"
            >
              <span className="hidden sm:inline whitespace-nowrap">Performance Analytics</span>
              <span className="sm:hidden">Analytics</span>
            </TabsTrigger>
            <TabsTrigger 
              value="schools" 
              className="h-10 px-3 text-xs sm:text-sm font-medium rounded-md transition-all duration-200 data-[state=active]:bg-athlete-navy data-[state=active]:text-white data-[state=active]:shadow-sm hover:bg-gray-50"
            >
              <span className="hidden sm:inline whitespace-nowrap">School Partnerships</span>
              <span className="sm:hidden">Schools</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="athletes">
            {/* Recent Activity Feed */}
            <Card className="mb-4 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-base">
                  <TrendingUp className="w-5 h-5 text-athlete-green flex-shrink-0" />
                  <span className="truncate">Recent Athlete Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentlyActive.map((athlete) => (
                  <div key={athlete.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                    <div className="w-8 h-8 bg-athlete-saffron-light rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xs text-athlete-saffron font-medium">{athlete.name.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{athlete.name}</p>
                      <p className="text-xs text-gray-600 truncate">{athlete.recentActivity}</p>
                    </div>
                    <span className="text-xs text-gray-500 flex-shrink-0">{athlete.activityTime}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Athlete Profiles */}
            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between text-base">
                  <span className="truncate">Athlete Profiles</span>
                  <Badge variant="outline" className="border-athlete-green text-athlete-green text-xs flex-shrink-0">
                    {filteredAthletes.length} Results
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredAthletes.map((athlete) => (
                  <div key={athlete.id} className="border rounded-lg p-4 space-y-3 hover:shadow-md transform hover:scale-[1.01] transition-all duration-200 hover:border-athlete-green/50 bg-white">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center space-x-3 min-w-0 flex-1">
                        <div className="w-12 h-12 bg-athlete-saffron-light rounded-full flex items-center justify-center relative flex-shrink-0">
                          <span className="text-sm text-athlete-saffron font-medium">{athlete.name.split(' ').map(n => n[0]).join('')}</span>
                          {athlete.verified && (
                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-athlete-green rounded-full flex items-center justify-center">
                              <span className="text-xs text-white">✓</span>
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center space-x-2 mb-1 min-w-0">
                            <h4 className="text-sm font-medium truncate flex-1">{athlete.name}</h4>
                            {!athlete.publicProfile && (
                              <Badge variant="outline" className="text-xs text-gray-500 flex-shrink-0">Private</Badge>
                            )}
                          </div>
                          <p className="text-xs text-gray-600 truncate">{athlete.age} • {athlete.sport}</p>
                          <p className="text-xs text-gray-500 truncate">{athlete.city}, {athlete.state}</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {athlete.specialization.map((spec, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs border-athlete-saffron text-athlete-saffron">
                                {spec}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0 min-w-0">
                        <div className="flex items-center space-x-1 mb-1 justify-end">
                          <Star className="w-4 h-4 text-athlete-saffron fill-current flex-shrink-0" />
                          <span className="text-sm font-medium">{athlete.rating}</span>
                        </div>
                        <p className="text-xs text-gray-500 truncate max-w-[100px]">{athlete.school}</p>
                      </div>
                    </div>
                    
                    {/* Performance Metrics */}
                    <div className="grid grid-cols-4 gap-2 py-3 border-t border-b bg-athlete-gray-light/30 rounded">
                      <div className="text-center min-w-0">
                        <p className="text-sm text-athlete-green font-medium truncate">{athlete.streak}</p>
                        <p className="text-xs text-gray-600 truncate">Streak</p>
                      </div>
                      <div className="text-center min-w-0">
                        <p className="text-sm text-athlete-saffron font-medium truncate">{athlete.points}</p>
                        <p className="text-xs text-gray-600 truncate">Points</p>
                      </div>
                      <div className="text-center min-w-0">
                        <p className="text-sm text-athlete-navy font-medium truncate">{athlete.modules}</p>
                        <p className="text-xs text-gray-600 truncate">Modules</p>
                      </div>
                      <div className="text-center min-w-0">
                        <p className="text-sm text-purple-600 font-medium truncate">{athlete.achievements}</p>
                        <p className="text-xs text-gray-600 truncate">Awards</p>
                      </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-athlete-green-light p-3 rounded-lg">
                      <p className="text-sm text-athlete-green-dark">
                        <strong>Latest:</strong> <span className="break-words">{athlete.recentActivity}</span>
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{athlete.activityTime}</p>
                    </div>

                    {/* Merit Score & Referrals - Only for athletes with merit scores */}
                    {athlete.meritScore && (
                      <div className="bg-athlete-saffron-light/50 p-3 rounded-lg border border-athlete-saffron/30">
                        <div className="flex items-center justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <p className="text-sm text-athlete-saffron-dark font-medium">
                              Merit Score: {athlete.meritScore}/100
                            </p>
                            <p className="text-xs text-gray-600 mt-1 break-words">
                              Earned through {athlete.referrals} successful referrals
                            </p>
                          </div>
                          <div className="text-center flex-shrink-0">
                            <div className="w-12 h-12 bg-athlete-saffron rounded-full flex items-center justify-center">
                              <span className="text-white text-sm font-medium">{athlete.meritScore}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {/* Action Buttons */}
                    <div className="flex flex-col gap-3 sm:grid sm:grid-cols-3 sm:gap-2">
                      <Button 
                        className="h-10 px-4 bg-athlete-green hover:bg-athlete-green-dark text-white transition-all duration-200 hover:shadow-md flex items-center justify-center gap-2 whitespace-nowrap" 
                        disabled={!athlete.publicProfile}
                      >
                        <Calendar className="w-4 h-4 flex-shrink-0" />
                        <span className="hidden sm:inline">Invite to Trial</span>
                        <span className="sm:hidden">Invite</span>
                      </Button>
                      <Button 
                        variant="outline" 
                        className="h-10 px-4 border-athlete-saffron text-athlete-saffron hover:bg-athlete-saffron hover:text-white transition-all duration-200 hover:shadow-md flex items-center justify-center gap-2 whitespace-nowrap" 
                        disabled={!athlete.publicProfile}
                      >
                        <MessageCircle className="w-4 h-4 flex-shrink-0" />
                        <span>Contact</span>
                      </Button>
                      <Button 
                        variant="outline" 
                        className="h-10 px-4 border-athlete-navy text-athlete-navy hover:bg-athlete-navy hover:text-white transition-all duration-200 hover:shadow-md flex items-center justify-center gap-2 whitespace-nowrap"
                      >
                        <FileText className="w-4 h-4 flex-shrink-0" />
                        <span className="hidden sm:inline">Assign Module</span>
                        <span className="sm:hidden">Assign</span>
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid grid-cols-1 gap-4">
              {/* Top by Streak */}
              <Card className="shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center space-x-2 text-base">
                    <TrendingUp className="w-5 h-5 text-athlete-green flex-shrink-0" />
                    <span className="truncate">Most Consistent Athletes</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {topByStreak.map((athlete, index) => (
                    <div key={athlete.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 border border-gray-100">
                      <div className="flex items-center space-x-3 min-w-0 flex-1">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs text-white font-medium flex-shrink-0 ${
                          index === 0 ? "bg-athlete-saffron" :
                          index === 1 ? "bg-gray-400" :
                          index === 2 ? "bg-orange-500" :
                          "bg-athlete-navy"
                        }`}>
                          {index + 1}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium truncate">{athlete.name}</p>
                          <p className="text-xs text-gray-600 truncate">{athlete.sport} • {athlete.city}</p>
                        </div>
                      </div>
                      <Badge className="bg-athlete-green text-white flex-shrink-0">{athlete.streak} days</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Top by Points */}
              <Card className="shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center space-x-2 text-base">
                    <BarChart3 className="w-5 h-5 text-athlete-saffron flex-shrink-0" />
                    <span className="truncate">Highest Performing Athletes</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {topByPoints.map((athlete, index) => (
                    <div key={athlete.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 border border-gray-100">
                      <div className="flex items-center space-x-3 min-w-0 flex-1">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs text-white font-medium flex-shrink-0 ${
                          index === 0 ? "bg-athlete-saffron" :
                          index === 1 ? "bg-gray-400" :
                          index === 2 ? "bg-orange-500" :
                          "bg-athlete-navy"
                        }`}>
                          {index + 1}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium truncate">{athlete.name}</p>
                          <p className="text-xs text-gray-600 truncate">{athlete.sport} • {athlete.city}</p>
                        </div>
                      </div>
                      <Badge className="bg-athlete-saffron text-white flex-shrink-0">{athlete.points} pts</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="schools">
            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-base">
                  <GraduationCap className="w-5 h-5 text-athlete-navy flex-shrink-0" />
                  <span className="truncate">School Partnership Program</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {schools.map((school) => (
                  <div key={school.id} className="border rounded-lg p-4 space-y-3 hover:shadow-md transition-all duration-200 bg-white">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-medium truncate">{school.name}</h4>
                        <p className="text-xs text-gray-600 truncate">{school.city}, {school.state}</p>
                        <p className="text-xs text-gray-500">{school.athletes} active athletes</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xs text-gray-500">Last workshop</p>
                        <p className="text-sm text-athlete-navy font-medium">{school.lastWorkshop}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {school.topSports.map((sport, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs border-athlete-green text-athlete-green">
                          {sport}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button size="sm" className="flex-1 bg-athlete-navy hover:bg-blue-800 transition-all duration-200 min-w-0">
                        <GraduationCap className="w-4 h-4 flex-shrink-0" />
                        <span className="hidden sm:inline">Request Workshop</span>
                        <span className="sm:hidden">Workshop</span>
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 hover:border-athlete-green transition-all duration-200 min-w-0">
                        <Send className="w-4 h-4 flex-shrink-0" />
                        <span className="hidden sm:inline">Contact School</span>
                        <span className="sm:hidden">Contact</span>
                      </Button>
                    </div>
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