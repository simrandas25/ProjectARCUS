import { useAuth } from "../contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, TrendingDown, Users, BookOpen, DollarSign, AlertTriangle, CheckCircle, Clock, Upload, Calculator, FileText, MessageSquare, Sparkles, X } from "lucide-react";

const retentionData = [
  { month: "Jan", rate: 92 },
  { month: "Feb", rate: 91 },
  { month: "Mar", rate: 93 },
  { month: "Apr", rate: 89 },
  { month: "May", rate: 90 },
  { month: "Jun", rate: 94 },
];

const budgetData = [
  { department: "Engineering", budget: 2400000, spent: 2100000 },
  { department: "Sciences", budget: 1800000, spent: 1650000 },
  { department: "Humanities", budget: 1200000, spent: 1180000 },
  { department: "Business", budget: 1600000, spent: 1450000 },
];

const workloadData = [
  { name: "Optimal", value: 65, color: "#22c55e" },
  { name: "High", value: 25, color: "#eab308" },
  { name: "Critical", value: 10, color: "#ef4444" },
];

export default function Dashboard() {
  const { user } = useAuth();
  
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section - Faculty-First Transformation Message */}
        <div className="mb-8 p-8 bg-gradient-primary rounded-2xl shadow-glow-lg animate-slide-down relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
          
          <div className="relative z-10">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-4xl font-bold text-white mb-3">Welcome back, {user?.name} 👋</h2>
                <p className="text-white/90 text-xl font-medium mb-2">Empowering Excellence in Higher Education</p>
                <p className="text-white/80 text-base max-w-2xl">
                  You're part of a movement transforming how universities operate. Your work impacts thousands of students and shapes the future of education.
                </p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-white">Day {Math.floor(Math.random() * 90) + 1}</div>
                <p className="text-white/80 text-sm mt-1">of transformation</p>
              </div>
            </div>
            
            <div className="mt-6 grid grid-cols-4 gap-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold text-white">42</div>
                <p className="text-white/80 text-sm">Hours Reclaimed</p>
                <p className="text-white/60 text-xs mt-1">This month</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold text-white">1,247</div>
                <p className="text-white/80 text-sm">Students Impacted</p>
                <p className="text-white/60 text-xs mt-1">Through AI grading</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold text-white">98%</div>
                <p className="text-white/80 text-sm">Accuracy Rate</p>
                <p className="text-white/60 text-xs mt-1">AI consistency</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold text-white">Top 5%</div>
                <p className="text-white/80 text-sm">Nationally</p>
                <p className="text-white/60 text-xs mt-1">In efficiency</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8 animate-fade-in">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <button className="p-4 bg-gradient-primary text-white rounded-xl shadow-md hover:shadow-glow transition-all duration-200 text-left group">
              <Upload className="w-6 h-6 mb-2 group-hover:scale-110 transition-transform" />
              <h4 className="font-semibold mb-1">Upload Assignments</h4>
              <p className="text-xs text-white/80">Start AI grading</p>
            </button>
            <button className="p-4 bg-white border-2 border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:border-purple-300 transition-all duration-200 text-left group">
              <Calculator className="w-6 h-6 mb-2 text-purple-600 group-hover:scale-110 transition-transform" />
              <h4 className="font-semibold mb-1 text-gray-900">Run Scenario</h4>
              <p className="text-xs text-gray-600">Model resources</p>
            </button>
            <button className="p-4 bg-white border-2 border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:border-purple-300 transition-all duration-200 text-left group">
              <FileText className="w-6 h-6 mb-2 text-purple-600 group-hover:scale-110 transition-transform" />
              <h4 className="font-semibold mb-1 text-gray-900">Generate Report</h4>
              <p className="text-xs text-gray-600">Export analytics</p>
            </button>
            <button className="p-4 bg-white border-2 border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:border-purple-300 transition-all duration-200 text-left group">
              <MessageSquare className="w-6 h-6 mb-2 text-purple-600 group-hover:scale-110 transition-transform" />
              <h4 className="font-semibold mb-1 text-gray-900">Start Discussion</h4>
              <p className="text-xs text-gray-600">Collaborate now</p>
            </button>
          </div>
        </div>

        {/* AI Insights Panel */}
        <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border-2 border-purple-200 animate-fade-in">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-purple-600 rounded-xl">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2">AI-Powered Insights</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-900"><span className="font-semibold">Workload Alert:</span> Engineering department is 15% over capacity. Consider hiring 3 additional faculty.</p>
                </div>
                <div className="flex items-start gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-900"><span className="font-semibold">Opportunity:</span> Student retention improved 8% this semester. Current strategies are working well.</p>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-900"><span className="font-semibold">Action Needed:</span> 12 assignments pending AI review. Average time saved: 4.5 hours per assignment.</p>
                </div>
              </div>
              <button className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-semibold">
                View All Insights →
              </button>
            </div>
          </div>
        </div>

        {/* Strategic Risk Indicators */}
        <div className="mb-8 animate-fade-in">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
            </div>
            Strategic Risk Indicators
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-l-4 border-l-yellow-500">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Student Retention Alert</CardTitle>
                  <Badge variant="warning">Medium Risk</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-2">Engineering department showing 4% decline in retention</p>
                <p className="text-xs text-gray-500">Predicted 12 at-risk students this semester</p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-red-500">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Faculty Burnout Risk</CardTitle>
                  <Badge variant="destructive">High Risk</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-2">8 faculty members exceeding workload threshold</p>
                <p className="text-xs text-gray-500">Humanities & Sciences departments affected</p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-green-500">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Budget Health</CardTitle>
                  <Badge variant="success">On Track</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-2">All departments within 95% of budget targets</p>
                <p className="text-xs text-gray-500">Q2 projections remain stable</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8,547</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3 text-green-600" />
                <span className="text-green-600">+2.5%</span> from last year
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Retention Rate</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">91.2%</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <TrendingDown className="w-3 h-3 text-red-600" />
                <span className="text-red-600">-1.8%</span> from last semester
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Faculty Count</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">342</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <span className="text-gray-600">Avg workload: 18.5 hrs/week</span>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Budget Utilization</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">87.3%</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <span className="text-green-600">On track for fiscal year</span>
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Student Retention Trend</CardTitle>
              <CardDescription>6-month retention rate overview</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={retentionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[85, 95]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="rate" stroke="hsl(221.2 83.2% 53.3%)" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Budget Utilization by Department</CardTitle>
              <CardDescription>Current spending vs. allocated budget</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={budgetData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="budget" fill="hsl(210 40% 96.1%)" name="Budget" />
                  <Bar dataKey="spent" fill="hsl(221.2 83.2% 53.3%)" name="Spent" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Faculty Workload Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Faculty Workload Distribution</CardTitle>
            <CardDescription>Current workload status across all faculty</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-8">
              <div className="w-64 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={workloadData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {workloadData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full bg-green-500"></div>
                      <span className="font-medium">Optimal Workload</span>
                    </div>
                    <span className="text-2xl font-bold">65%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
                      <span className="font-medium">High Workload</span>
                    </div>
                    <span className="text-2xl font-bold">25%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full bg-red-500"></div>
                      <span className="font-medium">Critical (Burnout Risk)</span>
                    </div>
                    <span className="text-2xl font-bold">10%</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Integration Status */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              System Integration Status
            </CardTitle>
            <CardDescription>Real-time data synchronization across platforms</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Student Information System (SIS)</span>
                <Badge variant="success">Connected</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Learning Management System (LMS)</span>
                <Badge variant="success">Connected</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Enterprise Resource Planning (ERP)</span>
                <Badge variant="success">Connected</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">HR Management System</span>
                <Badge variant="success">Connected</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Success Metrics */}
        <Card className="mt-8 bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200">
          <CardHeader>
            <CardTitle className="text-gray-900">Your Impact This Semester</CardTitle>
            <CardDescription>See the difference ARCUS is making</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">127</div>
                <p className="text-sm text-gray-900 font-semibold">Assignments Graded</p>
                <p className="text-xs text-gray-600 mt-1">42 hours saved</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">8.2%</div>
                <p className="text-sm text-gray-900 font-semibold">Retention Increase</p>
                <p className="text-xs text-gray-600 mt-1">vs. last year</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">$2.4M</div>
                <p className="text-sm text-gray-900 font-semibold">Budget Optimized</p>
                <p className="text-xs text-gray-600 mt-1">through scenarios</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-600 mb-2">94%</div>
                <p className="text-sm text-gray-900 font-semibold">Faculty Satisfaction</p>
                <p className="text-xs text-gray-600 mt-1">with AI tools</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Faculty Transformation Story */}
        <div className="mt-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-8 text-white shadow-xl">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-2">The Faculty Revolution</h3>
            <p className="text-white/90 text-lg">Real transformation from educators like you</p>
          </div>
          
          <div className="grid grid-cols-2 gap-8 mb-8">
            {/* Before */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                  <X className="w-5 h-5" />
                </div>
                <h4 className="text-xl font-bold">Before ARCUS</h4>
              </div>
              <ul className="space-y-3 text-white/90">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>60+ hours/week on administrative tasks</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>Grading takes entire weekends</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>No time for research or innovation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>Feeling burnt out and overwhelmed</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>Limited student interaction time</span>
                </li>
              </ul>
            </div>
            
            {/* After */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 border-green-400">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <h4 className="text-xl font-bold">With ARCUS</h4>
              </div>
              <ul className="space-y-3 text-white/90">
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">•</span>
                  <span><strong>40 hours/week</strong> - 20 hours reclaimed!</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">•</span>
                  <span><strong>AI grades in minutes</strong> - weekends back</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">•</span>
                  <span><strong>3 research papers published</strong> this year</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">•</span>
                  <span><strong>Energized and fulfilled</strong> - loving teaching again</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">•</span>
                  <span><strong>2x more office hours</strong> for students</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-purple-600 font-bold text-2xl flex-shrink-0">
                MD
              </div>
              <div>
                <p className="text-white text-lg italic mb-3">
                  "ARCUS didn't just save me time - it gave me back my passion for teaching. I'm publishing research, mentoring students, and actually enjoying my work again. This is what higher education should be."
                </p>
                <p className="text-white font-bold">Dr. Michael Davidson</p>
                <p className="text-white/80 text-sm">Professor of Computer Science, MIT</p>
                <div className="mt-3 flex gap-4 text-sm">
                  <span className="bg-white/20 px-3 py-1 rounded-full">20 years experience</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full">2,000+ students taught</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full">ARCUS user since 2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Join the Movement CTA */}
        <div className="mt-8 text-center p-8 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border-2 border-orange-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Join 10,000+ Faculty Transforming Higher Education</h3>
          <p className="text-gray-700 mb-4">Be part of the movement that's reshaping academia for the better</p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="text-lg px-8">
              Invite a Colleague
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8">
              Share Your Story
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
