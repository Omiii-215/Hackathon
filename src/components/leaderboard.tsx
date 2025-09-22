import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Trophy, Medal, Award, TrendingUp, Filter, Users, School, Eye, Lock, MapPin, UserCheck, Star } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface LeaderboardProps {
  userRole: "athlete" | "recruiter" | "school";
}

export function Leaderboard({ userRole }: LeaderboardProps) {
  const [selectedSport, setSelectedSport] = useState("Overall");
  const [selectedRegion, setSelectedRegion] = useState("All India");
  const [selectedAge, setSelectedAge] = useState("All Ages");
  const [viewType, setViewType] = useState<"athlete" | "school">("athlete");

  // Base athlete data with role-based visibility
  const baseAthletes = useMemo(() => [
    {
      id: 1,
      rank: 1,
      name: "Aarav Sharma",
      sport: "Cricket",
      streak: 58,
      points: 3240,
      school: "DPS Mumbai",
      city: "Mumbai",
      state: "Maharashtra",
      region: "West",
      age: 16,
      achievements: 5,
      publicProfile: true,
      isMe: userRole === "athlete",
      schoolId: "dps-mumbai",
      verified: true
    },
    {
      id: 2,
      rank: 2,
      name: "Priya Singh",
      sport: "Badminton",
      streak: 52,
      points: 3120,
      school: "St. Xavier's Delhi",
      city: "Delhi",
      state: "Delhi",
      region: "North",
      age: 17,
      achievements: 4,
      publicProfile: true,
      isMe: false,
      schoolId: "st-xaviers-delhi",
      verified: true
    },
    {
      id: 3,
      rank: 3,
      name: "Rohan Mehta",
      sport: "Football",
      streak: 48,
      points: 2980,
      school: "Kendriya Vidyalaya Bangalore",
      city: "Bangalore",
      state: "Karnataka",
      region: "South",
      age: 15,
      achievements: 6,
      publicProfile: true,
      isMe: false,
      schoolId: "kv-bangalore",
      verified: false
    },
    {
      id: 4,
      name: "Ishika Patel",
      rank: 4,
      sport: "Swimming",
      streak: 46,
      points: 2890,
      school: "Kendriya Vidyalaya Bangalore",
      city: "Ahmedabad",
      state: "Gujarat",
      region: "West",
      age: 16,
      achievements: 3,
      publicProfile: false,
      isMe: false,
      schoolId: "kv-bangalore",
      verified: true
    },
    {
      id: 5,
      rank: 5,
      name: "Arjun Kumar",
      sport: "Hockey",
      streak: 44,
      points: 2810,
      school: "DAV Public School",
      city: "Chennai",
      state: "Tamil Nadu",
      region: "South",
      age: 17,
      achievements: 4,
      publicProfile: true,
      isMe: false,
      schoolId: "dav-chennai",
      verified: true
    },
    {
      id: 6,
      rank: 6,
      name: "Kavya Reddy",
      sport: "Tennis",
      streak: 41,
      points: 2750,
      school: "Kendriya Vidyalaya Bangalore",
      city: "Hyderabad",
      state: "Telangana",
      region: "South",
      age: 16,
      achievements: 2,
      publicProfile: true,
      isMe: false,
      schoolId: "kv-bangalore",
      verified: false
    }
  ], [userRole]);

  // Role-based data filtering
  const getVisibleAthletes = () => {
    let filteredAthletes = baseAthletes;

    // Apply role-specific restrictions
    if (userRole === "athlete") {
      // Athletes can see all basic athlete data but not school/college specific data
      filteredAthletes = filteredAthletes.map(athlete => ({
        ...athlete,
        canViewDetails: athlete.isMe || athlete.publicProfile,
        canContact: false,
        showSchoolData: false
      }));
    } else if (userRole === "recruiter") {
      // Recruiters can view all athlete profiles and metrics
      filteredAthletes = filteredAthletes.map(athlete => ({
        ...athlete,
        canViewDetails: true,
        canContact: athlete.publicProfile,
        canInvite: athlete.publicProfile,
        showSchoolData: false
      }));
    } else if (userRole === "school") {
      // Schools can only view athletes from their own school (simulating KV Bangalore)
      filteredAthletes = filteredAthletes
        .filter(athlete => athlete.schoolId === "kv-bangalore")
        .map(athlete => ({
          ...athlete,
          canViewDetails: true,
          canEndorse: true,
          canTrack: true,
          showSchoolData: true
        }));
    }

    return filteredAthletes;
  };

  // Apply additional filters
  const filteredAthletes = useMemo(() => {
    let filtered = getVisibleAthletes();

    if (selectedSport !== "Overall") {
      filtered = filtered.filter(athlete => athlete.sport === selectedSport);
    }

    if (selectedRegion !== "All India") {
      filtered = filtered.filter(athlete => athlete.region === selectedRegion);
    }

    if (selectedAge !== "All Ages") {
      const ageRanges = {
        "13-15": [13, 15],
        "16-17": [16, 17],
        "18+": [18, 25]
      };
      const [min, max] = ageRanges[selectedAge as keyof typeof ageRanges] || [0, 100];
      filtered = filtered.filter(athlete => athlete.age >= min && athlete.age <= max);
    }

    return filtered;
  }, [selectedSport, selectedRegion, selectedAge, userRole]);

  const categories = [
    { name: "Overall", count: 2847 },
    { name: "Cricket", count: 680 },
    { name: "Badminton", count: 520 },
    { name: "Football", count: 490 },
    { name: "Hockey", count: 340 },
    { name: "Swimming", count: 285 },
    { name: "Athletics", count: 532 }
  ];

  const regions = ["All India", "North", "South", "East", "West", "Northeast"];
  const ageGroups = ["All Ages", "13-15", "16-17", "18+"];

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-6 h-6 text-athlete-saffron" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-gray-400" />;
    if (rank === 3) return <Award className="w-6 h-6 text-orange-500" />;
    return (
      <div className="w-6 h-6 bg-athlete-navy text-white rounded-full flex items-center justify-center text-sm">
        {rank}
      </div>
    );
  };

  const getRankBackground = (rank: number) => {
    if (rank === 1) return "bg-gradient-to-r from-athlete-saffron-light to-yellow-100 border-athlete-saffron";
    if (rank === 2) return "bg-gradient-to-r from-gray-50 to-gray-100 border-gray-300";
    if (rank === 3) return "bg-gradient-to-r from-orange-50 to-orange-100 border-orange-300";
    return "bg-white";
  };

  const getHeaderInfo = () => {
    switch (userRole) {
      case "athlete":
        return {
          title: "Athlete Rankings",
          subtitle: "Compete with fellow athletes nationwide",
          gradient: "bg-gradient-to-r from-athlete-saffron to-athlete-saffron-dark"
        };
      case "recruiter":
        return {
          title: "Talent Discovery",
          subtitle: "Find India's brightest sporting talents",
          gradient: "bg-gradient-to-r from-athlete-green to-athlete-green-dark"
        };
      case "school":
        return {
          title: "School Athletes",
          subtitle: "Track your students' performance",
          gradient: "bg-gradient-to-r from-athlete-navy to-blue-800"
        };
      default:
        return {
          title: "Leaderboard",
          subtitle: "Athletic performance tracking",
          gradient: "bg-gradient-to-r from-athlete-saffron to-athlete-saffron-dark"
        };
    }
  };

  const headerInfo = getHeaderInfo();

  // Don't show school tab for athletes as per requirements
  const showSchoolTab = userRole !== "athlete";

  return (
    <div className="pb-20 bg-athlete-gray-light min-h-screen">
      {/* Header */}
      <div className={`${headerInfo.gradient} text-white p-4 pt-12`}>
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <Trophy className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <h2 className="truncate">{headerInfo.title}</h2>
            <p className="text-white/80 text-sm truncate">{headerInfo.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Role-specific Access Notice */}
        <Card className={`border-l-4 shadow-sm ${
          userRole === "athlete" ? "border-l-athlete-saffron bg-athlete-saffron-light" :
          userRole === "recruiter" ? "border-l-athlete-green bg-athlete-green-light" :
          "border-l-athlete-navy bg-athlete-navy-light"
        }`}>
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <div className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                userRole === "athlete" ? "text-athlete-saffron" :
                userRole === "recruiter" ? "text-athlete-green" :
                "text-athlete-navy"
              }`}>
                {userRole === "athlete" ? <Users className="w-5 h-5" /> :
                 userRole === "recruiter" ? <Eye className="w-5 h-5" /> :
                 <School className="w-5 h-5" />}
              </div>
              <div className="min-w-0">
                {userRole === "athlete" && (
                  <p className="text-sm text-athlete-saffron">
                    <strong>Athlete View:</strong> You can see athlete-wide rankings and your own detailed profile. 
                    Other athletes' detailed info requires public profile setting.
                  </p>
                )}
                {userRole === "recruiter" && (
                  <p className="text-sm text-athlete-green">
                    <strong>Recruiter Access:</strong> View all athlete profiles and metrics. 
                    Filter by sport, location, age group, streak, and points. Invite athletes for trials.
                  </p>
                )}
                {userRole === "school" && (
                  <p className="text-sm text-athlete-navy">
                    <strong>School Admin:</strong> View only your school's athletes ({filteredAthletes.length} students). 
                    Track metrics, endorse performances. No access to other schools' data.
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Filters */}
        <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2">
              <Filter className={`w-5 h-5 flex-shrink-0 ${
                userRole === "athlete" ? "text-athlete-saffron" :
                userRole === "recruiter" ? "text-athlete-green" :
                "text-athlete-navy"
              }`} />
              <span>Filters</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Sport</label>
                <Select value={selectedSport} onValueChange={setSelectedSport}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.name} value={category.name}>
                        {category.name} ({category.count})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Region</label>
                <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {regions.map((region) => (
                      <SelectItem key={region} value={region}>
                        {region}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Age filter for recruiters */}
            {userRole === "recruiter" && (
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Age Group</label>
                <Select value={selectedAge} onValueChange={setSelectedAge}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ageGroups.map((age) => (
                      <SelectItem key={age} value={age}>
                        {age}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </CardContent>
        </Card>

        {/* View Toggle - Hidden for schools as they only see athletes */}
        {showSchoolTab && userRole !== "school" && (
          <Tabs value={viewType} onValueChange={(value) => setViewType(value as "athlete" | "school")}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="athlete" className="flex items-center space-x-2">
                <Users className="w-4 h-4" />
                <span>Athletes</span>
              </TabsTrigger>
              <TabsTrigger value="school" className="flex items-center space-x-2">
                <School className="w-4 h-4" />
                <span>Schools</span>
              </TabsTrigger>
            </TabsList>
            <TabsContent value="school" className="space-y-4 mt-4">
              {userRole !== "school" && (
                <Card className="shadow-sm">
                  <CardContent className="p-6 text-center">
                    <School className="w-12 h-12 text-athlete-gray mx-auto mb-4" />
                    <h3>School Rankings</h3>
                    <p className="text-sm text-athlete-gray">
                      {userRole === "athlete" ? 
                        "School data not available to athletes to protect institutional privacy." :
                        "School performance metrics and institutional rankings."}
                    </p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        )}

        {/* Athletes List */}
        {(viewType === "athlete" || userRole === "school") && (
          <>
            {/* Top 3 Podium - Only for athletes */}
            {filteredAthletes.length >= 3 && userRole === "athlete" && (
              <Card className="shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-end justify-center space-x-2 sm:space-x-4">
                    {/* 2nd Place */}
                    <div className="text-center flex-1 max-w-[80px]">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-full flex items-center justify-center mb-2 mx-auto">
                        <span className="text-sm sm:text-lg text-gray-600">
                          {filteredAthletes[1]?.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="bg-gray-400 h-8 sm:h-12 rounded-t flex flex-col items-center justify-start pt-1">
                        <Medal className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                        <span className="text-xs text-white mt-1">2nd</span>
                      </div>
                      <p className="text-xs mt-1 truncate">{filteredAthletes[1]?.name.split(' ')[0]}</p>
                      <p className="text-xs text-athlete-gray">{filteredAthletes[1]?.points}pt</p>
                    </div>

                    {/* 1st Place */}
                    <div className="text-center flex-1 max-w-[100px]">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-athlete-saffron-light rounded-full flex items-center justify-center mb-2 mx-auto">
                        <span className="text-lg sm:text-xl text-athlete-saffron">
                          {filteredAthletes[0]?.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="bg-athlete-saffron h-12 sm:h-16 rounded-t flex flex-col items-center justify-start pt-1">
                        <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                        <span className="text-xs text-white mt-1">1st</span>
                      </div>
                      <p className="text-xs sm:text-sm mt-1 truncate">{filteredAthletes[0]?.name.split(' ')[0]}</p>
                      <p className="text-xs text-athlete-gray">{filteredAthletes[0]?.points}pt</p>
                    </div>

                    {/* 3rd Place */}
                    <div className="text-center flex-1 max-w-[80px]">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-100 rounded-full flex items-center justify-center mb-2 mx-auto">
                        <span className="text-sm sm:text-lg text-orange-600">
                          {filteredAthletes[2]?.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="bg-orange-500 h-6 sm:h-8 rounded-t flex flex-col items-center justify-start pt-1">
                        <Award className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                        <span className="text-xs text-white">3rd</span>
                      </div>
                      <p className="text-xs mt-1 truncate">{filteredAthletes[2]?.name.split(' ')[0]}</p>
                      <p className="text-xs text-athlete-gray">{filteredAthletes[2]?.points}pt</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Full Rankings */}
            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base truncate">
                  {userRole === "school" ? "Your School Athletes" : "Rankings"} - {selectedSport} ({filteredAthletes.length} athletes)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {filteredAthletes.map((athlete) => (
                  <div 
                    key={athlete.id} 
                    className={`border rounded-lg p-4 ${getRankBackground(athlete.rank)} hover:shadow-md transform hover:scale-[1.01] transition-all duration-200 ${athlete.isMe ? 'ring-2 ring-athlete-saffron' : ''}`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex items-center space-x-2 flex-shrink-0">
                        {getRankIcon(athlete.rank)}
                        {athlete.verified && <UserCheck className="w-4 h-4 text-athlete-green" />}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center space-x-2 mb-1">
                              <h4 className="text-sm truncate">{athlete.name}</h4>
                              {athlete.isMe && <Badge variant="outline" className="text-xs border-athlete-saffron text-athlete-saffron flex-shrink-0">You</Badge>}
                              {!athlete.publicProfile && !athlete.isMe && <Lock className="w-4 h-4 text-gray-400 flex-shrink-0" />}
                            </div>
                            <p className="text-xs text-athlete-gray truncate">{athlete.sport} • Age {athlete.age}</p>
                            {(athlete.canViewDetails || userRole === "school") && (
                              <>
                                <p className="text-xs text-athlete-gray truncate">{athlete.school}</p>
                                <div className="flex items-center space-x-2 text-xs text-athlete-gray">
                                  <MapPin className="w-3 h-3 flex-shrink-0" />
                                  <span className="truncate">{athlete.city}, {athlete.state}</span>
                                </div>
                              </>
                            )}
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className={`text-sm ${
                              userRole === "athlete" ? "text-athlete-saffron" :
                              userRole === "recruiter" ? "text-athlete-green" :
                              "text-athlete-navy"
                            }`}>{athlete.points} pts</p>
                            <p className="text-xs text-athlete-gray">{athlete.streak}d streak</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-3 pt-3 border-t gap-3">
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="outline" className="text-xs border-athlete-green text-athlete-green">
                          {athlete.streak}d streak
                        </Badge>
                        <Badge variant="outline" className="text-xs border-athlete-saffron text-athlete-saffron">
                          {athlete.achievements} achievements
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {/* Role-specific action buttons */}
                        {userRole === "recruiter" && athlete.canContact && (
                          <Button 
                            size="sm" 
                            className="bg-athlete-green hover:bg-athlete-green-dark text-white transition-all duration-200 hover:shadow-md"
                          >
                            <span className="truncate">Invite to Trial</span>
                          </Button>
                        )}
                        {userRole === "school" && athlete.canEndorse && (
                          <Button 
                            size="sm" 
                            variant="outline"
                            className="hover:bg-athlete-navy-light transition-all duration-200"
                          >
                            <Star className="w-4 h-4 mr-1 flex-shrink-0" />
                            <span className="truncate">Endorse</span>
                          </Button>
                        )}
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="transition-all duration-200 hover:shadow-md"
                          disabled={!athlete.canViewDetails}
                        >
                          <span className="truncate">{athlete.canViewDetails ? "View Profile" : "Private"}</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </>
        )}

        {/* My Position (Athletes only) */}
        {userRole === "athlete" && (
          <Card className="border-athlete-saffron bg-athlete-saffron-light shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-athlete-saffron text-base">Your Position</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-athlete-saffron text-white rounded-full flex items-center justify-center text-sm flex-shrink-0">
                  1
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm text-athlete-saffron truncate">Aarav Sharma</h4>
                  <p className="text-xs text-athlete-saffron truncate">Cricket • DPS Mumbai</p>
                  <p className="text-xs text-athlete-gray truncate">Mumbai, Maharashtra</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm text-athlete-saffron">3,240 pts</p>
                  <p className="text-xs text-athlete-gray">58 day streak</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}