import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Badge } from "../components/ui/Badge";
import { Progress } from "../components/ui/Progress";
import { Upload, CheckCircle, Clock, Sparkles, X, FileText, Download } from "lucide-react";

interface Submission {
  id: number;
  studentName: string;
  submittedAt: string;
  status: "pending" | "graded" | "reviewing";
  aiGrade?: number;
  aiConfidence?: number;
  fileName?: string;
}

export default function AIGrading() {
  const [activeTab, setActiveTab] = useState<"upload" | "review">("upload");
  const [submissions, setSubmissions] = useState<Submission[]>(() => {
    const saved = localStorage.getItem('arcus_submissions');
    return saved ? JSON.parse(saved) : [
      { id: 1, studentName: "Sarah Johnson", submittedAt: "2 hours ago", status: "graded", aiGrade: 92, aiConfidence: 95 },
      { id: 2, studentName: "Michael Chen", submittedAt: "3 hours ago", status: "graded", aiGrade: 88, aiConfidence: 92 },
      { id: 3, studentName: "Emily Rodriguez", submittedAt: "4 hours ago", status: "graded", aiGrade: 95, aiConfidence: 98 },
      { id: 4, studentName: "David Kim", submittedAt: "5 hours ago", status: "reviewing", aiGrade: 85, aiConfidence: 87 },
      { id: 5, studentName: "Jessica Williams", submittedAt: "6 hours ago", status: "pending" },
    ];
  });
  
  const [rubricFile, setRubricFile] = useState<File | null>(null);
  const [studentFiles, setStudentFiles] = useState<File[]>([]);
  const [assignmentName, setAssignmentName] = useState("");
  const [courseName, setCourseName] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  
  const rubricInputRef = useRef<HTMLInputElement>(null);
  const studentInputRef = useRef<HTMLInputElement>(null);
  
  useEffect(() => {
    localStorage.setItem('arcus_submissions', JSON.stringify(submissions));
  }, [submissions]);
  
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };
  
  const handleRubricDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setRubricFile(e.dataTransfer.files[0]);
    }
  };
  
  const handleStudentDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files) {
      setStudentFiles(Array.from(e.dataTransfer.files));
    }
  };
  
  const handleRubricChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setRubricFile(e.target.files[0]);
    }
  };
  
  const handleStudentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setStudentFiles(Array.from(e.target.files));
    }
  };
  
  const simulateGrading = async () => {
    if (!rubricFile || studentFiles.length === 0 || !assignmentName) {
      alert('Please upload rubric, student submissions, and enter assignment name');
      return;
    }
    
    setIsProcessing(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate random grades for uploaded files
    const newSubmissions = studentFiles.map((file, index) => {
      const grade = Math.floor(Math.random() * 20) + 80; // 80-100
      const confidence = Math.floor(Math.random() * 15) + 85; // 85-100
      
      return {
        id: Date.now() + index,
        studentName: file.name.replace(/\.[^/.]+$/, "").replace(/_/g, " "),
        submittedAt: "Just now",
        status: "graded" as const,
        aiGrade: grade,
        aiConfidence: confidence,
        fileName: file.name
      };
    });
    
    setSubmissions([...newSubmissions, ...submissions]);
    setIsProcessing(false);
    setActiveTab("review");
    
    // Reset form
    setRubricFile(null);
    setStudentFiles([]);
    setAssignmentName("");
    setCourseName("");
  };
  
  const approveGrade = (id: number) => {
    setSubmissions(submissions.map(sub => 
      sub.id === id ? { ...sub, status: "graded" as const } : sub
    ));
  };
  
  const deleteSubmission = (id: number) => {
    setSubmissions(submissions.filter(sub => sub.id !== id));
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Grading Assistant</h1>
            <p className="text-gray-600">Streamline your grading workflow with AI-powered assistance</p>
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Results
          </Button>
        </div>
        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("upload")}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === "upload"
                ? "text-primary border-b-2 border-primary"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Upload Assignment
          </button>
          <button
            onClick={() => setActiveTab("review")}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === "review"
                ? "text-primary border-b-2 border-primary"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Review Submissions
          </button>
        </div>

        {activeTab === "upload" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upload Section */}
            <Card>
              <CardHeader>
                <CardTitle>Upload Rubric & Submissions</CardTitle>
                <CardDescription>Drag and drop or click to upload assignment materials</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Rubric Upload */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Assignment Rubric</label>
                  <input
                    ref={rubricInputRef}
                    type="file"
                    onChange={handleRubricChange}
                    accept=".pdf,.doc,.docx,.txt"
                    className="hidden"
                  />
                  <div
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleRubricDrop}
                    onClick={() => rubricInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
                      dragActive ? "border-primary bg-primary/5" : "border-gray-300 hover:border-primary"
                    }`}
                  >
                    {rubricFile ? (
                      <div className="flex items-center justify-center gap-3">
                        <FileText className="w-8 h-8 text-primary" />
                        <div className="text-left">
                          <p className="text-sm font-medium text-gray-900">{rubricFile.name}</p>
                          <p className="text-xs text-gray-500">{(rubricFile.size / 1024).toFixed(2)} KB</p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setRubricFile(null);
                          }}
                          className="ml-auto p-1 hover:bg-gray-100 rounded"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                        <p className="text-sm text-gray-600 mb-1">Drop rubric file here or click to browse</p>
                        <p className="text-xs text-gray-500">Supports PDF, DOCX, TXT</p>
                      </>
                    )}
                  </div>
                </div>

                {/* Student Submissions Upload */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Student Submissions</label>
                  <input
                    ref={studentInputRef}
                    type="file"
                    onChange={handleStudentChange}
                    accept=".pdf,.doc,.docx,.txt,.zip"
                    multiple
                    className="hidden"
                  />
                  <div
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleStudentDrop}
                    onClick={() => studentInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
                      dragActive ? "border-primary bg-primary/5" : "border-gray-300 hover:border-primary"
                    }`}
                  >
                    {studentFiles.length > 0 ? (
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-900">{studentFiles.length} file(s) selected</p>
                        <div className="max-h-32 overflow-y-auto space-y-1">
                          {studentFiles.map((file, index) => (
                            <div key={index} className="flex items-center gap-2 text-xs text-gray-600">
                              <FileText className="w-3 h-3" />
                              <span>{file.name}</span>
                            </div>
                          ))}
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setStudentFiles([]);
                          }}
                          className="mt-2 text-xs text-red-600 hover:text-red-700"
                        >
                          Clear all
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                        <p className="text-sm text-gray-600 mb-1">Drop student files here or click to browse</p>
                        <p className="text-xs text-gray-500">Supports bulk upload (ZIP, PDF, DOCX)</p>
                      </>
                    )}
                  </div>
                </div>

                {/* Assignment Details */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Assignment Name</label>
                    <Input 
                      placeholder="e.g., Midterm Essay - American Literature" 
                      value={assignmentName}
                      onChange={(e) => setAssignmentName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Course</label>
                    <Input 
                      placeholder="e.g., ENG 301" 
                      value={courseName}
                      onChange={(e) => setCourseName(e.target.value)}
                    />
                  </div>
                </div>

                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={simulateGrading}
                  disabled={isProcessing || !rubricFile || studentFiles.length === 0 || !assignmentName}
                >
                  {isProcessing ? (
                    <>
                      <Clock className="w-4 h-4 mr-2 animate-spin" />
                      Processing {studentFiles.length} submission(s)...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Start AI Grading
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* AI Features */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary" />
                    AI Grading Features
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-sm">Rubric-Based Evaluation</h4>
                      <p className="text-xs text-gray-600">AI analyzes submissions against your specific rubric criteria</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-sm">Detailed Feedback Generation</h4>
                      <p className="text-xs text-gray-600">Automatic constructive feedback linked to rubric points</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-sm">Plagiarism Detection</h4>
                      <p className="text-xs text-gray-600">Built-in similarity checking across submissions and databases</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-sm">Faculty Override Control</h4>
                      <p className="text-xs text-gray-600">You maintain final authority on all grades and feedback</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Time Savings Estimate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Traditional Grading Time</span>
                        <span className="font-semibold">~15 min/student</span>
                      </div>
                      <Progress value={100} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">With AI Assistant</span>
                        <span className="font-semibold text-green-600">~3 min/student</span>
                      </div>
                      <Progress value={20} className="h-2" />
                    </div>
                    <div className="pt-4 border-t">
                      <p className="text-2xl font-bold text-primary">80% Time Reduction</p>
                      <p className="text-sm text-gray-600 mt-1">For a class of 30 students: Save ~6 hours per assignment</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Time Savings Calculator */}
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-900">
                    <Clock className="w-5 h-5 text-green-600" />
                    Time Savings Calculator
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-900">Average time per manual grading:</span>
                      <span className="font-bold text-gray-900">25 minutes</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-900">Average time with AI:</span>
                      <span className="font-bold text-green-600">5 minutes</span>
                    </div>
                    <div className="border-t-2 border-green-200 pt-3">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-semibold text-gray-900">Time saved per assignment:</span>
                        <span className="font-bold text-lg text-green-600">20 minutes</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold text-gray-900">For 30 students:</span>
                        <span className="font-bold text-2xl text-green-600">10 hours saved!</span>
                      </div>
                    </div>
                    <div className="mt-4 p-3 bg-white rounded-lg">
                      <p className="text-xs text-gray-900 font-semibold">💡 That's equivalent to:</p>
                      <ul className="text-xs text-gray-700 mt-2 space-y-1">
                        <li>• 1.25 full workdays reclaimed</li>
                        <li>• More time for research and student interaction</li>
                        <li>• Reduced burnout and improved work-life balance</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === "review" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Submission Queue</CardTitle>
                <CardDescription>Review and approve AI-generated grades</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {submissions.map((submission) => (
                    <div
                      key={submission.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-semibold text-gray-700">
                          {submission.studentName.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{submission.studentName}</h4>
                          <p className="text-sm text-gray-600 flex items-center gap-2">
                            <Clock className="w-3 h-3" />
                            Submitted {submission.submittedAt}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-6">
                        {submission.status === "graded" && (
                          <>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-primary">{submission.aiGrade}</p>
                              <p className="text-xs text-gray-600">AI Confidence: {submission.aiConfidence}%</p>
                            </div>
                            <Badge variant="success">Ready for Review</Badge>
                            <Button size="sm" onClick={() => approveGrade(submission.id)}>Approve</Button>
                            <Button size="sm" variant="outline" onClick={() => deleteSubmission(submission.id)}>Delete</Button>
                          </>
                        )}
                        {submission.status === "reviewing" && (
                          <>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-yellow-600">{submission.aiGrade}</p>
                              <p className="text-xs text-gray-600">AI Confidence: {submission.aiConfidence}%</p>
                            </div>
                            <Badge variant="warning">Needs Attention</Badge>
                            <Button size="sm" onClick={() => approveGrade(submission.id)}>Approve</Button>
                            <Button size="sm" variant="outline" onClick={() => deleteSubmission(submission.id)}>Delete</Button>
                          </>
                        )}
                        {submission.status === "pending" && (
                          <>
                            <Badge variant="secondary">Processing...</Badge>
                            <Button size="sm" disabled>
                              <Clock className="w-4 h-4 mr-2" />
                              In Queue
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Sample Graded Submission Detail */}
            <Card>
              <CardHeader>
                <CardTitle>Sample: Sarah Johnson - Grading Detail</CardTitle>
                <CardDescription>AI-generated evaluation with rubric breakdown</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Overall Grade</p>
                    <p className="text-4xl font-bold text-primary">92/100</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">AI Confidence</p>
                    <p className="text-4xl font-bold text-green-600">95%</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Rubric Breakdown</h4>
                  
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-sm">Thesis & Argument (30 pts)</span>
                        <span className="font-bold text-green-700">28/30</span>
                      </div>
                      <p className="text-xs text-gray-700">Strong central thesis with well-developed supporting arguments. Minor improvement needed in counterargument acknowledgment.</p>
                    </div>

                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-sm">Evidence & Analysis (30 pts)</span>
                        <span className="font-bold text-green-700">28/30</span>
                      </div>
                      <p className="text-xs text-gray-700">Excellent use of textual evidence with insightful analysis. Could benefit from more diverse source integration.</p>
                    </div>

                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-sm">Organization & Structure (20 pts)</span>
                        <span className="font-bold text-green-700">19/20</span>
                      </div>
                      <p className="text-xs text-gray-700">Clear, logical flow with effective transitions. Conclusion could be strengthened.</p>
                    </div>

                    <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-sm">Grammar & Style (20 pts)</span>
                        <span className="font-bold text-yellow-700">17/20</span>
                      </div>
                      <p className="text-xs text-gray-700">Generally strong writing with minor grammatical errors. 3 instances of passive voice that could be revised.</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t">
                  <Button variant="outline" className="flex-1">Adjust Grade</Button>
                  <Button variant="outline" className="flex-1">Edit Feedback</Button>
                  <Button className="flex-1">Approve & Send</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
