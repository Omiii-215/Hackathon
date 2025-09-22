import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { ReferralModal } from "./referral-modal";
import { 
  Settings, Edit, Share, Trophy, BarChart, 
  Award, MapPin, Phone, Mail, CheckCircle, Eye, EyeOff, Users, Star
} from "lucide-react";

interface ProfileScreenProps {
  userRole: "athlete" | "recruiter" | "school";
}

export function ProfileScreen({ userRole }: ProfileScreenProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [privacyLevel, setPrivacyLevel] = useState<"public" | "private">("public");
  const [showReferralModal, setShowReferralModal] = useState(false);
  const [meritScore, setMeritScore] = useState(85); // Starting merit score
  const [totalReferrals, setTotalReferrals] = useState(3); // Starting referrals count

  const handleReferralSent = () => {
    setMeritScore(prev => prev + 5);
    setTotalReferrals(prev => prev + 1);
    setShowReferralModal(false);
  };

  const athleteData = useMemo(() => ({
    name: "Aarav Sharma",
    age: 17,
    sport: "Cricket",
    position: "All-rounder",
    school: "DPS Mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    gpa: 3.8,
    height: "5'11\"",
    weight: "68kg",
    email: "aarav.sharma@dpsmumbai.edu.in",
    phone: "+91 98765 43210",
    bio: "Passionate cricket player with 5 years of experience. Captain of school team.",
    nationalRank: 23,
    stateRank: 5,
    districtRank: 1,
    totalPoints: 1850,
    currentStreak: 23
  }), []);

  const recruiterData = useMemo(() => ({
    name: "Rajesh Kumar",
    company: "SportsCorp India",
    specialization: ["Cricket", "Football", "Hockey"],
    experience: "8 years",
    location: "Mumbai, Maharashtra",
    email: "rajesh.kumar@sportscorp.in",
    phone: "+91 98765 43211",
    bio: "Senior talent scout specializing in cricket and football.",
    athletesRecruited: 45,
    schoolsPartnered: 23,
    successStories: 12
  }), []);

  const schoolData = useMemo(() => ({
    name: "DPS Mumbai",
    type: "CBSE Affiliated",
    location: "Mumbai, Maharashtra",
    established: "1985",
    principal: "Dr. Meera Patel",
    email: "sports@dpsmumbai.edu.in",
    phone: "+91 22 2434 5678",
    totalAthletes: 45,
    nationalRanks: 8,
    stateChampions: 23
  }), []);

  const achievements = useMemo(() => [
    { 
      title: "State Cricket Championship", 
      year: "2024", 
      sport: "Cricket",
      level: "State",
      verified: true
    },
    { 
      title: "Inter-School MVP Award", 
      year: "2024", 
      sport: "Cricket",
      level: "District",
      verified: true
    },
    { 
      title: "Mumbai Zone Championship", 
      year: "2023", 
      sport: "Cricket",
      level: "Zone",
      verified: false
    }
  ], []);

  if (userRole === "athlete") {
    return (
      <div className="pb-20 bg-gray-50 min-h-screen">
        {/* Header */}
        <div className="bg-gradient-to-r from-athlete-blue to-blue-700 text-white p-4 pt-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-xl">AS</span>
              </div>
              <div>
                <h2>{athleteData.name}</h2>
                <p className="text-blue-100 text-sm">{athleteData.sport} • {athleteData.school}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <MapPin className="w-3 h-3" />
                  <span className="text-xs text-blue-100">{athleteData.city}, {athleteData.state}</span>
                </div>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 transition-colors duration-200">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {/* Privacy Control */}
          <Card className="border-l-4 border-l-athlete-blue shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm">Profile Visibility</h3>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => setPrivacyLevel(privacyLevel === "public" ? "private" : "public")}
                  className="transition-all duration-200"
                >
                  {privacyLevel === "public" ? (
                    <>
                      <Eye className="w-4 h-4 mr-1 text-athlete-green" />
                      Public
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-4 h-4 mr-1 text-red-500" />
                      Private
                    </>
                  )}
                </Button>
              </div>
              <p className="text-xs text-gray-600">
                {privacyLevel === "public" 
                  ? "Visible to all recruiters and schools" 
                  : "Visible only to your school"}
              </p>
            </CardContent>
          </Card>

          {/* Merit & Referrals Section */}
          <Card className="border-l-4 border-l-athlete-saffron shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-athlete-saffron" />
                <span>Merit & Referrals</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-athlete-saffron-light rounded-lg border border-athlete-saffron/30">
                  <p className="text-2xl text-athlete-saffron">{meritScore}</p>
                  <p className="text-xs text-gray-600">Merit Score</p>
                </div>
                <div className="text-center p-3 bg-athlete-green-light rounded-lg border border-athlete-green/30">
                  <p className="text-2xl text-athlete-green">{totalReferrals}</p>
                  <p className="text-xs text-gray-600">Successful Referrals</p>
                </div>
              </div>
              
              <div className="bg-athlete-navy-light/40 p-3 rounded-lg">
                <p className="text-xs text-gray-700 leading-relaxed">
                  Higher merit scores make your profile more attractive to recruiters and schools. 
                  Each friend you refer adds +5 points to your merit score.
                </p>
              </div>

              <Button 
                onClick={() => setShowReferralModal(true)}
                className="w-full bg-athlete-saffron hover:bg-athlete-saffron-dark text-white transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
              >
                <Users className="w-4 h-4 mr-2" />
                Refer a Friend
              </Button>
            </CardContent>
          </Card>

          {/* Profile Summary */}
          <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3>Profile Summary</h3>
                  <p className="text-sm text-gray-600">Age: {athleteData.age} • {athleteData.position}</p>
                </div>
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => setIsEditing(!isEditing)}
                  className="transition-all duration-200 hover:shadow-md"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  {isEditing ? "Save" : "Edit"}
                </Button>
              </div>
              
              {isEditing ? (
                <div className="space-y-3">
                  <Textarea 
                    placeholder="Tell recruiters about yourself..."
                    defaultValue={athleteData.bio}
                    className="min-h-20"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Input placeholder="Height" defaultValue={athleteData.height} />
                    <Input placeholder="Weight" defaultValue={athleteData.weight} />
                    <Input placeholder="Position" defaultValue={athleteData.position} />
                    <Input placeholder="GPA" defaultValue={athleteData.gpa.toString()} />
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-sm text-gray-700">{athleteData.bio}</p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Height</p>
                      <p>{athleteData.height}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Weight</p>
                      <p>{athleteData.weight}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Position</p>
                      <p>{athleteData.position}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">GPA</p>
                      <p>{athleteData.gpa}</p>
                    </div>
                  </div>
                </>
              )}

              <Button className="w-full bg-athlete-blue hover:bg-blue-700 transition-all duration-200 hover:shadow-md">
                <Share className="w-4 h-4 mr-2" />
                Share Profile
              </Button>
            </CardContent>
          </Card>

          {/* Rankings */}
          <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                <span>Current Rankings</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-2xl text-yellow-600">#{athleteData.nationalRank}</p>
                  <p className="text-xs text-gray-600">National</p>
                </div>
                <div className="text-center p-3 bg-athlete-blue-light rounded-lg border border-athlete-blue">
                  <p className="text-2xl text-athlete-blue">#{athleteData.stateRank}</p>
                  <p className="text-xs text-gray-600">State</p>
                </div>
                <div className="text-center p-3 bg-athlete-green-light rounded-lg border border-athlete-green">
                  <p className="text-2xl text-athlete-green">#{athleteData.districtRank}</p>
                  <p className="text-xs text-gray-600">District</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                <span>Recent Achievements</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {achievements.slice(0, 3).map((achievement, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors duration-200">
                  <div className="flex items-start space-x-3">
                    <div className="mt-1">
                      <CheckCircle className={`w-5 h-5 ${achievement.verified ? 'text-athlete-green' : 'text-yellow-500'}`} />
                    </div>
                    <div>
                      <h4 className="text-sm">{achievement.title}</h4>
                      <p className="text-xs text-gray-500">{achievement.sport} • {achievement.year}</p>
                      <Badge variant="outline" className="text-xs mt-1">
                        {achievement.level}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-sm">{athleteData.email}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-sm">{athleteData.phone}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Referral Modal - Only for Athletes */}
        <ReferralModal 
          isOpen={showReferralModal}
          onClose={() => setShowReferralModal(false)}
          onReferralSent={handleReferralSent}
        />
      </div>
    );
  }

  if (userRole === "recruiter") {
    return (
      <div className="pb-20 bg-gray-50 min-h-screen">
        {/* Header */}
        <div className="bg-gradient-to-r from-athlete-green to-green-700 text-white p-4 pt-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-xl">RK</span>
              </div>
              <div>
                <h2>{recruiterData.name}</h2>
                <p className="text-green-100 text-sm">{recruiterData.company}</p>
                <p className="text-xs text-green-200">{recruiterData.location}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 transition-colors duration-200">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {/* Professional Summary */}
          <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3>Professional Profile</h3>
                  <p className="text-sm text-gray-600">{recruiterData.experience} experience</p>
                </div>
                <Button size="sm" variant="outline" className="transition-all duration-200 hover:shadow-md">
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              </div>
              
              <p className="text-sm text-gray-700">{recruiterData.bio}</p>
              
              <div className="space-y-2">
                <p className="text-sm text-gray-600">Specialization:</p>
                <div className="flex flex-wrap gap-2">
                  {recruiterData.specialization.map((sport, index) => (
                    <Badge key={index} variant="outline" className="border-athlete-green text-athlete-green">
                      {sport}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Stats */}
          <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart className="w-5 h-5" />
                <span>Recruitment Statistics</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-athlete-green-light rounded-lg">
                  <p className="text-2xl text-athlete-green">{recruiterData.athletesRecruited}</p>
                  <p className="text-sm text-gray-600">Athletes Recruited</p>
                </div>
                <div className="text-center p-3 bg-athlete-blue-light rounded-lg">
                  <p className="text-2xl text-athlete-blue">{recruiterData.schoolsPartnered}</p>
                  <p className="text-sm text-gray-600">School Partners</p>
                </div>
                <div className="text-center p-3 bg-yellow-50 rounded-lg">
                  <p className="text-2xl text-yellow-600">{recruiterData.successStories}</p>
                  <p className="text-sm text-gray-600">Success Stories</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-sm">{recruiterData.email}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-sm">{recruiterData.phone}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // School Admin Profile
  return (
    <div className="pb-20 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-600 to-gray-700 text-white p-4 pt-12">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-xl">DM</span>
            </div>
            <div>
              <h2>{schoolData.name}</h2>
              <p className="text-gray-100 text-sm">{schoolData.type}</p>
              <p className="text-xs text-gray-200">{schoolData.location}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 transition-colors duration-200">
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* School Information */}
        <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardContent className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3>School Information</h3>
                <p className="text-sm text-gray-600">Established: {schoolData.established}</p>
              </div>
              <Button size="sm" variant="outline" className="transition-all duration-200 hover:shadow-md">
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </Button>
            </div>
            
            <div className="grid grid-cols-1 gap-3 text-sm">
              <div>
                <p className="text-gray-600">Principal</p>
                <p>{schoolData.principal}</p>
              </div>
              <div>
                <p className="text-gray-600">Total Athletes</p>
                <p>{schoolData.totalAthletes}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Stats */}
        <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart className="w-5 h-5" />
              <span>Athletic Performance</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-athlete-blue-light rounded-lg">
                <p className="text-2xl text-athlete-blue">{schoolData.totalAthletes}</p>
                <p className="text-sm text-gray-600">Total Athletes</p>
              </div>
              <div className="text-center p-3 bg-athlete-green-light rounded-lg">
                <p className="text-2xl text-athlete-green">{schoolData.nationalRanks}</p>
                <p className="text-sm text-gray-600">National Ranks</p>
              </div>
              <div className="text-center p-3 bg-yellow-50 rounded-lg">
                <p className="text-2xl text-yellow-600">{schoolData.stateChampions}</p>
                <p className="text-sm text-gray-600">State Champions</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-gray-400" />
              <span className="text-sm">{schoolData.email}</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-gray-400" />
              <span className="text-sm">{schoolData.phone}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}