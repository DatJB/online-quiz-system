import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { mockStudents, mockExams, getResultsByStudentId } from "../../data/mockData";
import { ArrowLeft, Search, Download, FileText } from "lucide-react";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";

export default function StudentResults() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  const filteredStudents = mockStudents.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.studentCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExportStudentReport = (studentId: string) => {
    toast.success("Đang xuất báo cáo sinh viên...");
  };

  const selectedStudentData = selectedStudent 
    ? mockStudents.find(s => s.id === selectedStudent)
    : null;

  const selectedStudentResults = selectedStudent 
    ? getResultsByStudentId(selectedStudent)
    : [];

  const studentAverage = selectedStudentResults.length > 0
    ? selectedStudentResults.reduce((sum, r) => sum + r.score, 0) / selectedStudentResults.length
    : 0;

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl mb-1">Kết quả sinh viên</h1>
          <p className="text-gray-600">Xem chi tiết điểm và bài làm của sinh viên</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Student List */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Danh sách sinh viên</CardTitle>
              <div className="relative mt-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Tìm kiếm sinh viên..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {filteredStudents.map(student => {
                  const results = getResultsByStudentId(student.id);
                  const avgScore = results.length > 0
                    ? results.reduce((sum, r) => sum + r.score, 0) / results.length
                    : 0;

                  return (
                    <div
                      key={student.id}
                      className={`p-3 rounded-lg cursor-pointer transition-colors border ${
                        selectedStudent === student.id
                          ? 'bg-primary text-white border-primary'
                          : 'bg-white hover:bg-gray-50 border-gray-200'
                      }`}
                      onClick={() => setSelectedStudent(student.id)}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <p className={`font-medium ${selectedStudent === student.id ? 'text-white' : ''}`}>
                          {student.name}
                        </p>
                        <span className={`text-sm ${selectedStudent === student.id ? 'text-white' : 'text-primary'}`}>
                          {avgScore > 0 ? avgScore.toFixed(1) : 'N/A'}
                        </span>
                      </div>
                      <p className={`text-sm ${selectedStudent === student.id ? 'text-white/80' : 'text-gray-600'}`}>
                        {student.studentCode}
                      </p>
                      <p className={`text-xs ${selectedStudent === student.id ? 'text-white/70' : 'text-gray-500'}`}>
                        {results.length} bài thi
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Student Details */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>
                  {selectedStudentData ? `Chi tiết - ${selectedStudentData.name}` : 'Chọn sinh viên'}
                </CardTitle>
                {selectedStudent && (
                  <Button
                    variant="outline"
                    onClick={() => handleExportStudentReport(selectedStudent)}
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Xuất báo cáo
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {selectedStudentData ? (
                <div className="space-y-6">
                  {/* Student Info */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-600">Mã sinh viên</p>
                      <p className="font-medium">{selectedStudentData.studentCode}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium text-sm">{selectedStudentData.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Điểm trung bình</p>
                      <p className="font-medium text-2xl text-primary">{studentAverage.toFixed(1)}</p>
                    </div>
                  </div>

                  {/* Exam Results */}
                  <div>
                    <h3 className="font-medium mb-4">Kết quả các kỳ thi</h3>
                    {selectedStudentResults.length > 0 ? (
                      <div className="space-y-3">
                        {selectedStudentResults.map(result => {
                          const exam = mockExams.find(e => e.id === result.examId);
                          return (
                            <Card key={result.id} className="border-l-4 border-primary">
                              <CardContent className="pt-4">
                                <div className="flex justify-between items-start mb-3">
                                  <div className="flex-1">
                                    <h4 className="font-medium mb-1">{exam?.title}</h4>
                                    <p className="text-sm text-gray-600">
                                      {new Date(result.completedAt).toLocaleString("vi-VN")}
                                    </p>
                                  </div>
                                  <div className="text-right">
                                    <p className={`text-2xl ${result.score >= 5 ? 'text-green-600' : 'text-red-600'}`}>
                                      {result.score.toFixed(1)}
                                    </p>
                                    <Badge className={result.score >= 5 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                                      {result.score >= 5 ? 'Đạt' : 'Không đạt'}
                                    </Badge>
                                  </div>
                                </div>
                                <div className="grid grid-cols-3 gap-4 text-sm">
                                  <div>
                                    <p className="text-gray-600">Số câu đúng</p>
                                    <p className="font-medium">{result.correctAnswers}/{result.totalQuestions}</p>
                                  </div>
                                  <div>
                                    <p className="text-gray-600">Tỷ lệ đúng</p>
                                    <p className="font-medium">{((result.correctAnswers / result.totalQuestions) * 100).toFixed(0)}%</p>
                                  </div>
                                  <div>
                                    <p className="text-gray-600">Thời gian</p>
                                    <p className="font-medium">{Math.floor(result.timeSpent / 60)} phút</p>
                                  </div>
                                </div>

                                {/* Detailed Answers */}
                                {exam && Object.keys(result.answers).length > 0 && (
                                  <div className="mt-4 pt-4 border-t">
                                    <details className="cursor-pointer">
                                      <summary className="text-sm font-medium text-primary hover:underline">
                                        Xem chi tiết câu trả lời
                                      </summary>
                                      <div className="mt-3 space-y-2">
                                        {exam.questions.slice(0, 5).map((q, index) => {
                                          const userAnswer = result.answers[q.id];
                                          const isCorrect = userAnswer === q.correctAnswer;
                                          return (
                                            <div key={q.id} className={`p-2 rounded text-sm ${
                                              isCorrect ? 'bg-green-50' : 'bg-red-50'
                                            }`}>
                                              <p className="font-medium mb-1">
                                                Câu {index + 1}: {q.question}
                                              </p>
                                              <div className="flex gap-4 text-xs">
                                                <span>
                                                  Trả lời: <strong>{userAnswer !== undefined ? String.fromCharCode(65 + userAnswer) : 'Chưa trả lời'}</strong>
                                                </span>
                                                <span>
                                                  Đáp án: <strong className="text-green-700">{String.fromCharCode(65 + q.correctAnswer)}</strong>
                                                </span>
                                                {isCorrect ? (
                                                  <span className="text-green-600">✓ Đúng</span>
                                                ) : (
                                                  <span className="text-red-600">✗ Sai</span>
                                                )}
                                              </div>
                                            </div>
                                          );
                                        })}
                                        {exam.questions.length > 5 && (
                                          <p className="text-xs text-gray-500 text-center pt-2">
                                            ... và {exam.questions.length - 5} câu khác
                                          </p>
                                        )}
                                      </div>
                                    </details>
                                  </div>
                                )}
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <p>Sinh viên chưa tham gia kỳ thi nào</p>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <p>Vui lòng chọn sinh viên từ danh sách bên trái</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}