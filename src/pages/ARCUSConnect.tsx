import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Badge } from "../components/ui/Badge";
import { MessageSquare, Users, Lightbulb, X } from "lucide-react";

interface Discussion {
  id: number;
  title: string;
  author: string;
  department: string;
  replies: number;
  category: string;
  timestamp: string;
}

export default function ARCUSConnect() {
  const { user } = useAuth();
  const [discussions, setDiscussions] = useState<Discussion[]>(() => {
    const saved = localStorage.getItem('arcus_discussions');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: "Interdisciplinary AI Ethics Course Proposal", author: "Dr. Sarah Chen", department: "Philosophy", replies: 12, category: "Curriculum", timestamp: "2 days ago" },
      { id: 2, title: "Improving Student Mental Health Resources", author: "Prof. Michael Torres", department: "Psychology", replies: 24, category: "Student Services", timestamp: "1 week ago" },
      { id: 3, title: "Sustainability in Campus Operations", author: "Dr. Emily Watson", department: "Environmental Science", replies: 8, category: "Operations", timestamp: "3 days ago" },
    ];
  });
  
  const [selectedCategory, setSelectedCategory] = useState("All Topics");
  const [showNewDiscussion, setShowNewDiscussion] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("Curriculum");
  
  useEffect(() => {
    localStorage.setItem('arcus_discussions', JSON.stringify(discussions));
  }, [discussions]);
  
  const categories = ["All Topics", "Curriculum", "Research", "Operations", "Student Services"];
  
  const filteredDiscussions = selectedCategory === "All Topics" 
    ? discussions 
    : discussions.filter(d => d.category === selectedCategory);
  
  const handlePostDiscussion = () => {
    if (!newTitle.trim()) return;
    
    const newDiscussion: Discussion = {
      id: Date.now(),
      title: newTitle,
      author: user?.name || "Anonymous",
      department: user?.department || "Unknown",
      replies: 0,
      category: newCategory,
      timestamp: "Just now"
    };
    
    setDiscussions([newDiscussion, ...discussions]);
    setNewTitle("");
    setShowNewDiscussion(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">ARCUS Connect</h1>
            <p className="text-gray-600">University-wide collaboration and idea exchange</p>
          </div>
          <Button onClick={() => setShowNewDiscussion(true)}>
            <Lightbulb className="w-4 h-4 mr-2" />
            New Discussion
          </Button>
        </div>
        
        {/* New Discussion Modal */}
        {showNewDiscussion && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <Card className="w-full max-w-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Start New Discussion</CardTitle>
                  <button onClick={() => setShowNewDiscussion(false)} className="p-1 hover:bg-gray-100 rounded">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Discussion Title</label>
                  <Input
                    placeholder="e.g., Proposal for New Interdisciplinary Program"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-white px-3 py-2 text-sm text-gray-900 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="Curriculum">Curriculum</option>
                    <option value="Research">Research</option>
                    <option value="Operations">Operations</option>
                    <option value="Student Services">Student Services</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-4">
                  <Button variant="outline" className="flex-1" onClick={() => setShowNewDiscussion(false)}>
                    Cancel
                  </Button>
                  <Button className="flex-1" onClick={handlePostDiscussion}>
                    Post Discussion
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle>Active Discussions</CardTitle>
                <CardDescription>
                  {selectedCategory === "All Topics" 
                    ? "Breaking down departmental silos through collaborative dialogue"
                    : `Showing ${filteredDiscussions.length} discussion(s) in ${selectedCategory}`}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredDiscussions.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <MessageSquare className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                    <p>No discussions in this category yet.</p>
                    <p className="text-sm mt-1">Be the first to start one!</p>
                  </div>
                ) : (
                  filteredDiscussions.map((discussion) => (
                  <div key={discussion.id} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium mb-2">{discussion.title}</h4>
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {discussion.author}
                          </span>
                          <span>•</span>
                          <span>{discussion.department}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <MessageSquare className="w-3 h-3" />
                            {discussion.replies} replies
                          </span>
                          <span>•</span>
                          <span>{discussion.timestamp}</span>
                        </div>
                      </div>
                      <Badge>{discussion.category}</Badge>
                    </div>
                  </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
