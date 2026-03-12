import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { mockExams, mockResults } from "../../data/mockData";
import { ArrowLeft, Download, FileSpreadsheet, FileText } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import { Label } from "../../components/ui/label";

export default function Statistics() {
  const navigate = useNavigate();
  const [selectedExam, setSelectedExam] = useState<string>("all");

  const filteredResults = selectedExam === "all" 
    ? mockResults 
    : mockResults.filter(r => r.examId === selectedExam);

  // Calculate statistics
  const totalAttempts = filteredResults.length;
  const averageScore = filteredResults.reduce((sum, r) => sum + r.score, 0) / totalAttempts || 0;
  const completionRate = 100; // Mock: all completed
  
  // Score distribution
  const scoreDistribution = [
    { range: "0-2", count: filteredResults.filter(r => r.score < 2).length },
    { range: "2-4", count: filteredResults.filter(r => r.score >= 2 && r.score < 4).length },
    { range: "4-6", count: filteredResults.filter(r => r.score >= 4 && r.score < 6).length },
    { range: "6-8", count: filteredResults.filter(r => r.score >= 6 && r.score < 8).length },
    { range: "8-10", count: filteredResults.filter(r => r.score >= 8 && r.score <= 10).length },
  ];

  // Pass/Fail distribution
  const passCount = filteredResults.filter(r => r.score >= 5).length;
  const failCount = filteredResults.filter(r => r.score < 5).length;
  const passFailData = [
    { name: "Đạt", value: passCount, color: "#22c55e" },
    { name: "Không đạt", value: failCount, color: "#ef4444" },
  ];

  // Exam participation
  const examParticipation = mockExams.map(exam => ({
    name: exam.title.substring(0, 20) + "...",
    participants: mockResults.filter(r => r.examId === exam.id).length,
  }));

  // Score trend (mock data)
  const scoreTrend = [
    { date: "20/02", avgScore: 7.2 },
    { date: "21/02", avgScore: 7.5 },
    { date: "22/02", avgScore: 7.8 },
    { date: "23/02", avgScore: 8.0 },
    { date: "24/02", avgScore: 8.2 },
  ];

  const handleExportPDF = () => {
    toast.success("Đang xuất báo cáo PDF...");
  };

  const handleExportExcel = () => {
    toast.success("Đang xuất báo cáo Excel...");
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl mb-1">Thống kê</h1>
            <p className="text-gray-600">Báo cáo và biểu đồ chi tiết</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleExportPDF}
            >
              <FileText className="w-4 h-4 mr-2" />
              Xuất PDF
            </Button>
            <Button
              variant="outline"
              onClick={handleExportExcel}
            >
              <FileSpreadsheet className="w-4 h-4 mr-2" />
              Xuất Excel
            </Button>
          </div>
        </div>

        {/* Filter */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <Label className="min-w-fit">Lọc theo kỳ thi:</Label>
              <Select value={selectedExam} onValueChange={setSelectedExam}>
                <SelectTrigger className="max-w-md">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả kỳ thi</SelectItem>
                  {mockExams.map(exam => (
                    <SelectItem key={exam.id} value={exam.id}>{exam.title}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">Tổng số lượt thi</p>
                <p className="text-4xl text-primary mb-1">{totalAttempts}</p>
                <p className="text-sm text-green-600">+15% so với tháng trước</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">Điểm trung bình</p>
                <p className="text-4xl text-secondary mb-1">{averageScore.toFixed(1)}</p>
                <p className="text-sm text-green-600">+0.5 điểm</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">Tỷ lệ hoàn thành</p>
                <p className="text-4xl text-green-600 mb-1">{completionRate}%</p>
                <p className="text-sm text-green-600">Xuất sắc</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Score Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Phân phối điểm số</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={scoreDistribution}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="range" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" fill="#0B3B7A" name="Số sinh viên" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Pass/Fail Ratio */}
          <Card>
            <CardHeader>
              <CardTitle>Tỷ lệ đạt/không đạt</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={passFailData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {passFailData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Exam Participation */}
          <Card>
            <CardHeader>
              <CardTitle>Số lượng sinh viên tham gia</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={examParticipation} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={120} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="participants" fill="#FF8C00" name="Sinh viên" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Score Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Xu hướng điểm số</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={scoreTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[0, 10]} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="avgScore" stroke="#0B3B7A" strokeWidth={2} name="Điểm TB" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Results Table */}
        <Card>
          <CardHeader>
            <CardTitle>Kết quả chi tiết</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm">Sinh viên</th>
                    <th className="px-4 py-3 text-left text-sm">Kỳ thi</th>
                    <th className="px-4 py-3 text-center text-sm">Điểm</th>
                    <th className="px-4 py-3 text-center text-sm">Đúng/Tổng</th>
                    <th className="px-4 py-3 text-left text-sm">Thời gian</th>
                    <th className="px-4 py-3 text-center text-sm">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredResults.map((result) => {
                    const exam = mockExams.find(e => e.id === result.examId);
                    return (
                      <tr key={result.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">{result.studentName}</td>
                        <td className="px-4 py-3 text-sm">{exam?.title}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`font-medium ${result.score >= 5 ? 'text-green-600' : 'text-red-600'}`}>
                            {result.score.toFixed(1)}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          {result.correctAnswers}/{result.totalQuestions}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {new Date(result.completedAt).toLocaleString("vi-VN")}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            result.score >= 5 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {result.score >= 5 ? 'Đạt' : 'Không đạt'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}