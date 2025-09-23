import { useState, useMemo, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Play, Upload, CheckCircle, Clock, ArrowLeft, BarChart3, Target, Trophy, TrendingUp } from "lucide-react";

export function TrainingModules() {
  const [selectedSport, setSelectedSport] = useState<string | null>(null);
  const [selectedModule, setSelectedModule] = useState<any>(null);

  // Assignment upload state
  const [assignmentFile, setAssignmentFile] = useState<File | null>(null);
  const [assignmentCompleted, setAssignmentCompleted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Simplified sports data
  const sports = useMemo(() => [
    { id: "cricket", name: "Cricket", icon: Trophy, modules: 15, color: "bg-athlete-saffron" },
    { id: "badminton", name: "Badminton", icon: Target, modules: 12, color: "bg-athlete-green" },
    { id: "football", name: "Football", icon: Trophy, modules: 14, color: "bg-athlete-navy" },
    { id: "hockey", name: "Hockey", icon: Target, modules: 10, color: "bg-athlete-saffron" },
    { id: "swimming", name: "Swimming", icon: Target, modules: 11, color: "bg-athlete-green" },
    { id: "athletics", name: "Athletics", icon: TrendingUp, modules: 16, color: "bg-athlete-navy" }
  ], []);

  const modules = useMemo(() => ({
    cricket: [
      {
        id: 1,
        title: "Batting Fundamentals",
        duration: "20 min",
        progress: 100,
        completed: true,
        description: "Master basic batting stance, grip, and stroke techniques.",
        points: 150
      },
      {
        id: 2,
        title: "Bowling Techniques",
        duration: "25 min",
        progress: 80,
        completed: false,
        description: "Learn fast bowling, spin bowling, and accuracy techniques.",
        points: 200
      },
      {
        id: 3,
        title: "Fielding & Wicket Keeping",
        duration: "18 min",
        progress: 0,
        completed: false,
        description: "Master fielding positions and wicket keeping skills.",
        points: 175
      }
    ],
    badminton: [
      {
        id: 1,
        title: "Grip & Footwork",
        duration: "15 min",
        progress: 100,
        completed: true,
        description: "Master proper racket grip and court movement.",
        points: 120
      },
      {
        id: 2,
        title: "Smash & Clear Shots",
        duration: "22 min",
        progress: 60,
        completed: false,
        description: "Learn powerful attacking shots and defensive clears.",
        points: 180
      }
    ]
  }), []);

  // Simplified badges
  const badges = useMemo(() => [
    { name: "Fundamentals Master", earned: true, color: "bg-athlete-saffron" },
    { name: "Technique Expert", earned: true, color: "bg-athlete-green" },
    { name: "Consistency King", earned: false, color: "bg-athlete-navy" },
    { name: "Performance Pro", earned: false, color: "bg-purple-500" }
  ], []);

  // User progress data
  const userProgress = useMemo(() => ({
    totalPoints: 1850,
    completedModules: 12,
    totalModules: 20,
    weeklyGoal: 5,
    completedThisWeek: 3,
    streak: 8
  }), []);

  // Module View
  if (selectedModule) {
    return (
      <div className="pb-20 bg-gray-50 min-h-screen">
        {/* Header */}
        <div className="bg-gradient-to-r from-athlete-saffron to-athlete-saffron-dark text-white p-4 pt-12">
          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => {
                setSelectedModule(null);
                setAssignmentFile(null);
                setAssignmentCompleted(false);
              }}
              className="text-white hover:bg-white/20 p-2 transition-colors duration-200"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h2>{selectedModule.title}</h2>
              <p className="text-orange-100 text-sm">{selectedModule.duration} • {selectedModule.points} points</p>
            </div>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {/* Video Player */}
          <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-0">
              <div className="relative">
                <div className="w-full h-48 bg-gradient-to-br from-athlete-saffron to-athlete-saffron-dark rounded-t-lg flex items-center justify-center">
                  <div className="text-center text-white">
                    <Play className="w-16 h-16 mx-auto mb-2" />
                    <p className="text-lg">{selectedModule.title}</p>
                    <p className="text-orange-100">{selectedModule.duration}</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/20 rounded-t-lg flex items-center justify-center">
                  <Button size="lg" className="bg-white/90 hover:bg-white text-black transition-all duration-200 hover:shadow-md">
                    <Play className="w-6 h-6 mr-2" />
                    Play Lesson
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Progress & Points */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="shadow-sm">
              <CardContent className="p-4 text-center">
                <div className="text-2xl text-athlete-green mb-1">{selectedModule.progress}%</div>
                <div className="text-sm text-athlete-gray">Progress</div>
                <Progress value={selectedModule.progress} className="w-full mt-2" />
              </CardContent>
            </Card>
            <Card className="shadow-sm">
              <CardContent className="p-4 text-center">
                <div className="text-2xl text-athlete-saffron mb-1">{selectedModule.points}</div>
                <div className="text-sm text-athlete-gray">Points Available</div>
                <Target className="w-6 h-6 text-athlete-saffron mx-auto mt-2" />
              </CardContent>
            </Card>
          </div>

          {/* Assignment Instructions */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-athlete-green" />
                <span>Assignment Instructions</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-athlete-gray">{selectedModule.description}</p>
              
              <div className="space-y-2">
                <h4>Your Task:</h4>
                <ul className="text-sm text-athlete-gray space-y-1">
                  <li>• Record yourself performing the demonstrated technique</li>
                  <li>• Practice for at least 15 repetitions</li>
                  <li>• Upload video showing proper form and technique</li>
                  <li>• Complete before your next training session</li>
                </ul>
              </div>

              <div className="bg-athlete-green-light p-4 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Trophy className="w-4 h-4 text-athlete-green" />
                  <p className="text-sm text-athlete-green">
                    Complete this assignment to earn {selectedModule.points} points!
                  </p>
                </div>
              </div>
              
              {/* Assignment Upload Button & Preview */}
              <div className="space-y-2">
                <input
                  type="file"
                  accept="video/*"
                  style={{ display: "none" }}
                  ref={inputRef}
                  onChange={e => {
                    const file = e.target.files?.[0];
                    if (file && file.type.startsWith("video/")) {
                      setAssignmentFile(file);
                      setAssignmentCompleted(true);
                    }
                  }}
                />
                <Button
                  className={`w-full bg-athlete-green hover:bg-athlete-green-dark text-white transition-all duration-200 hover:shadow-md ${assignmentCompleted ? "opacity-70 cursor-not-allowed" : ""}`}
                  onClick={() => inputRef.current?.click()}
                  disabled={assignmentCompleted}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  {assignmentCompleted ? "Assignment Uploaded" : "Upload Assignment"}
                </Button>
                {assignmentFile && (
                  <div className="mt-2">
                    <div className="text-sm text-athlete-green font-medium">
                      <CheckCircle className="inline w-4 h-4 mr-1" />
                      {assignmentFile.name}
                    </div>
                    <video
                      src={URL.createObjectURL(assignmentFile)}
                      width={220}
                      controls
                      className="rounded-lg mt-2 border"
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Sport Modules View
  if (selectedSport) {
    const sportModules = modules[selectedSport as keyof typeof modules] || [];
    const completedModules = sportModules.filter(m => m.completed).length;
    const overallProgress = sportModules.length > 0 ? (completedModules / sportModules.length) * 100 : 0;
    const sportData = sports.find(s => s.id === selectedSport);

    return (
      <div className="pb-20 bg-gray-50 min-h-screen">
        {/* Header */}
        <div className="bg-gradient-to-r from-athlete-saffron to-athlete-saffron-dark text-white p-4 pt-12">
          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setSelectedSport(null)}
              className="text-white hover:bg-white/20 p-2 transition-colors duration-200"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h2>{sportData?.name} Training</h2>
              <p className="text-orange-100 text-sm">{completedModules}/{sportModules.length} modules completed</p>
            </div>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {/* Progress Overview */}
          <Card className="border-l-4 border-l-athlete-green shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="w-5 h-5 text-athlete-green" />
                <span>Progress Tracker</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl text-athlete-saffron">{Math.round(overallProgress)}%</div>
                  <div className="text-sm text-athlete-gray">Completion</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl text-athlete-green">{sportModules.reduce((sum, m) => sum + (m.completed ? m.points : 0), 0)}</div>
                  <div className="text-sm text-athlete-gray">Points Earned</div>
                </div>
              </div>
              
              <Progress value={overallProgress} className="w-full h-3" />

              <div>
                <h4 className="text-sm mb-2">Badges Earned</h4>
                <div className="flex flex-wrap gap-2">
                  {badges.map((badge, index) => (
                    <div key={index} className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs text-white ${
                      badge.earned ? badge.color : "bg-gray-300"
                    }`}>
                      {badge.earned && <CheckCircle className="w-3 h-3" />}
                      <span>{badge.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Module List */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Training Modules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {sportModules.map((module) => (
                <div 
                  key={module.id} 
                  className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50 hover:shadow-md transition-all duration-200"
                  onClick={() => setSelectedModule(module)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        module.completed ? "bg-athlete-green" : "bg-gray-300"
                      }`}>
                        {module.completed ? (
                          <CheckCircle className="w-5 h-5 text-white" />
                        ) : (
                          <Clock className="w-5 h-5 text-gray-600" />
                        )}
                      </div>
                      <div>
                        <h4 className="text-sm">{module.title}</h4>
                        <p className="text-xs text-athlete-gray">{module.duration} • {module.points} points</p>
                      </div>
                    </div>
                    <Badge variant={module.completed ? "default" : "secondary"} className={module.completed ? "bg-athlete-green" : ""}>
                      {module.completed ? "Completed" : `${module.progress}%`}
                    </Badge>
                  </div>
                  
                  {!module.completed && (
                    <Progress value={module.progress} className="w-full h-2" />
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Main View
  return (
    <div className="pb-20 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-athlete-saffron to-athlete-saffron-dark text-white p-4 pt-12">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <Play className="w-6 h-6" />
          </div>
          <div>
            <h2>Training Modules</h2>
            <p className="text-orange-100 text-sm">Master your sport with expert-led training</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Progress Overview */}
        <Card className="border-l-4 border-l-athlete-green shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-athlete-green" />
              <span>Your Progress</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="text-lg text-athlete-saffron">{userProgress.totalPoints}</div>
                <div className="text-xs text-athlete-gray">Total Points</div>
              </div>
              <div className="text-center">
                <div className="text-lg text-athlete-green">{userProgress.completedModules}/{userProgress.totalModules}</div>
                <div className="text-xs text-athlete-gray">Modules</div>
              </div>
              <div className="text-center">
                <div className="text-lg text-athlete-navy">{userProgress.streak}</div>
                <div className="text-xs text-athlete-gray">Day Streak</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-athlete-gray">Weekly Goal</span>
                <span className="text-athlete-saffron">{userProgress.completedThisWeek}/{userProgress.weeklyGoal}</span>
              </div>
              <Progress value={(userProgress.completedThisWeek / userProgress.weeklyGoal) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Sport Selection */}
        <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardHeader>
            <CardTitle>Select Your Sport</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {sports.map((sport) => (
                <Button
                  key={sport.id}
                  variant="outline"
                  className="h-24 flex flex-col items-center justify-center space-y-2 hover:bg-athlete-saffron-light hover:border-athlete-saffron transition-all duration-200"
                  onClick={() => setSelectedSport(sport.id)}
                >
                  <sport.icon className="w-8 h-8 text-athlete-saffron" />
                  <div className="text-center">
                    <p className="text-sm">{sport.name}</p>
                    <p className="text-xs text-athlete-gray">{sport.modules} modules</p>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Continue Learning */}
        <Card className="shadow-sm hover:shadow-md transition-shadow duration-200">
          <CardHeader>
            <CardTitle>Continue Learning</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="border rounded-lg p-3 hover:bg-gray-50 transition-colors duration-200">
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-8 h-8 bg-athlete-green-light rounded-full flex items-center justify-center">
                  <Trophy className="w-4 h-4 text-athlete-green" />
                </div>
                <div>
                  <h4 className="text-sm">Bowling Techniques</h4>
                  <p className="text-xs text-athlete-gray">Cricket • 80% complete • 200 points</p>
                </div>
              </div>
              <Progress value={80} className="w-full h-2 mb-2" />
              <Button size="sm" className="w-full bg-athlete-saffron hover:bg-athlete-saffron-dark transition-all duration-200">
                Continue Module
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}