import { useState, useEffect, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Badge } from "../components/ui/Badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Calculator, TrendingUp, Users, DollarSign, AlertCircle, CheckCircle2, RefreshCw, Save } from "lucide-react";

interface Scenario {
  id: number;
  name: string;
  description: string;
  created: string;
  facultyCount: number;
  department: string;
  results?: any;
}

const BASELINE = {
  budget: 7200000,
  faculty: 342,
  students: 8547,
  avgWorkload: 18.5,
  avgSalary: 90000,
  retentionRate: 91.2,
};

export default function ResourceOptimization() {
  const [scenarios, setScenarios] = useState<Scenario[]>(() => {
    const saved = localStorage.getItem('arcus_scenarios');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: "Hire 5 Engineering Faculty", description: "Impact of adding 5 tenure-track positions", created: "2 days ago", facultyCount: 5, department: "Engineering" },
      { id: 2, name: "Reduce Class Sizes by 15%", description: "Student-faculty ratio optimization", created: "1 week ago", facultyCount: 8, department: "Sciences" },
      { id: 3, name: "New Research Lab Investment", description: "$2M investment in STEM facilities", created: "2 weeks ago", facultyCount: 3, department: "Engineering" },
    ];
  });

  const [activeScenario, setActiveScenario] = useState<"new" | number>("new");
  const [newFaculty, setNewFaculty] = useState(5);
  const [department, setDepartment] = useState("Engineering");
  const [scenarioName, setScenarioName] = useState("");
  const [showResults, setShowResults] = useState(false);
  
  useEffect(() => {
    localStorage.setItem('arcus_scenarios', JSON.stringify(scenarios));
  }, [scenarios]);

  // Calculate projections based on input
  const calculations = useMemo(() => {
    const projectedBudget = BASELINE.budget + (newFaculty * BASELINE.avgSalary);
    const projectedFaculty = BASELINE.faculty + newFaculty;
    const workloadReduction = (newFaculty / BASELINE.faculty) * 100;
    const projectedWorkload = BASELINE.avgWorkload * (1 - workloadReduction / 100);
    const retentionImprovement = Math.min(workloadReduction * 0.4, 5); // Max 5% improvement
    const projectedRetention = BASELINE.retentionRate + retentionImprovement;
    const budgetIncrease = ((projectedBudget - BASELINE.budget) / BASELINE.budget) * 100;
    const revenueIncrease = (retentionImprovement / 100) * BASELINE.students * 12000; // $12k tuition
    const roi = ((revenueIncrease * 3) / (newFaculty * BASELINE.avgSalary)) * 100; // 3-year ROI
    
    return {
      projectedBudget,
      projectedFaculty,
      projectedWorkload,
      workloadReduction,
      retentionImprovement,
      projectedRetention,
      budgetIncrease,
      revenueIncrease,
      roi,
    };
  }, [newFaculty]);

  const impactData = showResults ? [
    { metric: "Budget", current: BASELINE.budget, projected: calculations.projectedBudget },
    { metric: "Faculty", current: BASELINE.faculty, projected: calculations.projectedFaculty },
    { metric: "Students", current: BASELINE.students, projected: BASELINE.students },
    { metric: "Avg Workload", current: BASELINE.avgWorkload, projected: calculations.projectedWorkload },
  ] : [
    { metric: "Budget", current: BASELINE.budget, projected: BASELINE.budget },
    { metric: "Faculty", current: BASELINE.faculty, projected: BASELINE.faculty },
    { metric: "Students", current: BASELINE.students, projected: BASELINE.students },
    { metric: "Avg Workload", current: BASELINE.avgWorkload, projected: BASELINE.avgWorkload },
  ];

  const handleRunScenario = () => {
    setShowResults(true);
  };

  const handleReset = () => {
    setShowResults(false);
    setNewFaculty(5);
    setScenarioName("");
  };
  
  const handleSaveScenario = () => {
    const name = scenarioName || `Hire ${newFaculty} ${department} Faculty`;
    const newScenario: Scenario = {
      id: Date.now(),
      name,
      description: `Impact of adding ${newFaculty} faculty to ${department}`,
      created: "Just now",
      facultyCount: newFaculty,
      department,
      results: calculations,
    };
    setScenarios([newScenario, ...scenarios]);
    alert('Scenario saved successfully!');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Resource Optimization AI</h1>
          <p className="text-gray-600">Model scenarios and predict institutional impact</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar - Saved Scenarios */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Saved Scenarios</CardTitle>
                <CardDescription>Previously modeled what-if scenarios</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant={activeScenario === "new" ? "default" : "outline"}
                  className="w-full justify-start"
                  onClick={() => {
                    setActiveScenario("new");
                    handleReset();
                  }}
                >
                  <Calculator className="w-4 h-4 mr-2" />
                  New Scenario
                </Button>
                
                <div className="border-t pt-3 space-y-2">
                  {scenarios.map((scenario) => (
                    <button
                      key={scenario.id}
                      onClick={() => setActiveScenario(scenario.id)}
                      className={`w-full text-left p-3 rounded-lg border transition-colors ${
                        activeScenario === scenario.id
                          ? "border-primary bg-primary/5"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <h4 className="font-medium text-sm">{scenario.name}</h4>
                      <p className="text-xs text-gray-600 mt-1">{scenario.description}</p>
                      <p className="text-xs text-gray-500 mt-2">{scenario.created}</p>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-base">Current Baseline</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Faculty</span>
                  <span className="font-bold">342</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Students</span>
                  <span className="font-bold">8,547</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Annual Budget</span>
                  <span className="font-bold">$7.2M</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Avg Workload</span>
                  <span className="font-bold">18.5 hrs/wk</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content - Scenario Builder */}
          <div className="lg:col-span-2 space-y-6">
            {activeScenario === "new" && (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle>Build Your Scenario</CardTitle>
                    <CardDescription>Adjust parameters to model institutional changes</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                          Number of New Faculty
                        </label>
                        <Input
                          type="number"
                          value={newFaculty}
                          onChange={(e) => setNewFaculty(Number(e.target.value))}
                          min={1}
                          max={50}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                          Department
                        </label>
                        <select
                          value={department}
                          onChange={(e) => setDepartment(e.target.value)}
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <option>Engineering</option>
                          <option>Sciences</option>
                          <option>Humanities</option>
                          <option>Business</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Scenario Name
                      </label>
                      <Input 
                        placeholder={`Hire ${newFaculty} ${department} Faculty`}
                        value={scenarioName}
                        onChange={(e) => setScenarioName(e.target.value)}
                      />
                    </div>

                    <div className="flex gap-3">
                      <Button onClick={handleRunScenario} className="flex-1" size="lg">
                        <Calculator className="w-4 h-4 mr-2" />
                        Run Scenario Analysis
                      </Button>
                      {showResults && (
                        <Button onClick={handleReset} variant="outline" size="lg">
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Reset
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Results */}
                {showResults && (
                  <>
                    <Card className="border-l-4 border-l-primary">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <TrendingUp className="w-5 h-5 text-primary" />
                          Projected Impact Analysis
                        </CardTitle>
                        <CardDescription>
                          Scenario: Hire {newFaculty} new faculty in {department} department
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                          <BarChart data={impactData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="metric" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="current" fill="hsl(210 40% 96.1%)" name="Current" />
                            <Bar dataKey="projected" fill="hsl(221.2 83.2% 53.3%)" name="Projected" />
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>

                    {/* Impact Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Card className="border-l-4 border-l-green-500">
                        <CardHeader className="pb-3">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-base">Faculty Workload</CardTitle>
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-3xl font-bold text-green-600">-12.4%</p>
                          <p className="text-sm text-gray-600 mt-1">Average workload reduced from 18.5 to 16.2 hrs/week</p>
                          <Badge variant="success" className="mt-3">Positive Impact</Badge>
                        </CardContent>
                      </Card>

                      <Card className="border-l-4 border-l-yellow-500">
                        <CardHeader className="pb-3">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-base">Budget Impact</CardTitle>
                            <DollarSign className="w-5 h-5 text-yellow-600" />
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-3xl font-bold text-yellow-600">+$450K</p>
                          <p className="text-sm text-gray-600 mt-1">Annual increase: $90K per faculty member</p>
                          <Badge variant="warning" className="mt-3">Requires Approval</Badge>
                        </CardContent>
                      </Card>

                      <Card className="border-l-4 border-l-blue-500">
                        <CardHeader className="pb-3">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-base">Student Outcomes</CardTitle>
                            <Users className="w-5 h-5 text-blue-600" />
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-3xl font-bold text-blue-600">+3.2%</p>
                          <p className="text-sm text-gray-600 mt-1">Projected retention rate improvement</p>
                          <Badge className="mt-3 bg-blue-500">High Confidence</Badge>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Detailed Insights */}
                    <Card>
                      <CardHeader>
                        <CardTitle>AI-Generated Insights</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                          <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                          <div>
                            <h4 className="font-medium text-sm">Reduced Burnout Risk</h4>
                            <p className="text-xs text-gray-700 mt-1">
                              Adding {newFaculty} faculty will reduce average workload by {calculations.workloadReduction.toFixed(1)}%, 
                              significantly reducing burnout risk in the {department} department.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5" />
                          <div>
                            <h4 className="font-medium text-sm">Improved Student-Faculty Ratio</h4>
                            <p className="text-xs text-gray-700 mt-1">
                              Student-faculty ratio in {department} will improve from 28:1 to 24:1, aligning with peer institutions 
                              and likely improving student satisfaction scores by an estimated 8-12%.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                          <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                          <div>
                            <h4 className="font-medium text-sm">Budget Consideration</h4>
                            <p className="text-xs text-gray-700 mt-1">
                              The ${((calculations.projectedBudget - BASELINE.budget) / 1000).toFixed(0)}K annual increase represents {calculations.budgetIncrease.toFixed(2)}% of total budget. Consider phased hiring over 2 years 
                              or reallocating funds from underutilized programs to maintain fiscal stability.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                          <Users className="w-5 h-5 text-purple-600 mt-0.5" />
                          <div>
                            <h4 className="font-medium text-sm">Long-term ROI</h4>
                            <p className="text-xs text-gray-700 mt-1">
                              Improved retention rates could generate an additional ${(calculations.revenueIncrease / 1000).toFixed(0)}K in tuition revenue annually, 
                              with a 3-year ROI of {calculations.roi.toFixed(0)}%.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <Button variant="outline" className="flex-1">
                        Export Report
                      </Button>
                      <Button variant="outline" className="flex-1" onClick={handleSaveScenario}>
                        <Save className="w-4 h-4 mr-2" />
                        Save Scenario
                      </Button>
                      <Button className="flex-1">
                        Present to Board
                      </Button>
                    </div>
                  </>
                )}
              </>
            )}

            {activeScenario !== "new" && (
              <Card>
                <CardHeader>
                  <CardTitle>Saved Scenario Details</CardTitle>
                  <CardDescription>View previously run analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Select a saved scenario from the sidebar to view its details and results.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
