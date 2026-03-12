import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { getExamById } from "../../data/mockData";
import { CheckCircle2, XCircle, Home, Award, Clock, FileCheck } from "lucide-react";
import { Progress } from "../../components/ui/progress";

export default function ResultPage() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const exam = examId ? getExamById(examId) : undefined;
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    if (!exam) {
      navigate("/student/home");
      return;
    }

    // Get result from localStorage
    const storedResult = localStorage.getItem(`result-${examId}`);
    if (storedResult) {
      setResult(JSON.parse(storedResult));
    } else {
      navigate("/student/home");
    }
  }, [examId, exam, navigate]);

  if (!exam || !result) {
    return null;
  }

  const scorePercentage = (result.score / 10) * 100;
  const getScoreColor = () => {
    if (result.score >= 8) return "text-green-600";
    if (result.score >= 5) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreLabel = () => {
    if (result.score >= 8) return "Xuất sắc";
    if (result.score >= 6.5) return "Khá";
    if (result.score >= 5) return "Trung bình";
    return "Yếu";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary text-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl">Kết quả bài thi</h1>
          <p className="text-sm opacity-90 mt-1">{exam.title}</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Summary Card */}
        <Card className="mb-6 border-t-4 border-primary">
          <CardHeader className="text-center pb-4">
            <div className="flex justify-center mb-4">
              <div className={`w-32 h-32 rounded-full border-8 flex items-center justify-center ${
                result.score >= 5 ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'
              }`}>
                <div className="text-center">
                  <div className={`text-4xl ${getScoreColor()}`}>
                    {result.score.toFixed(1)}
                  </div>
                  <div className="text-sm text-gray-600">điểm</div>
                </div>
              </div>
            </div>
            <CardTitle className="text-2xl">{getScoreLabel()}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
                <div>
                  <p className="text-sm text-gray-600">Trả lời đúng</p>
                  <p className="text-xl">{result.correctAnswers}/{result.totalQuestions}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                <Award className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-600">Tỷ lệ đúng</p>
                  <p className="text-xl">{((result.correctAnswers / result.totalQuestions) * 100).toFixed(0)}%</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg">
                <FileCheck className="w-8 h-8 text-purple-600" />
                <div>
                  <p className="text-sm text-gray-600">Hoàn thành</p>
                  <p className="text-xl">{new Date(result.completedAt).toLocaleTimeString("vi-VN")}</p>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Tiến độ hoàn thành</span>
                <span>{result.correctAnswers}/{result.totalQuestions} câu</span>
              </div>
              <Progress value={scorePercentage} className="h-3" />
            </div>

            <Button 
              onClick={() => navigate("/student/home")}
              className="w-full bg-primary hover:bg-primary/90"
            >
              <Home className="w-4 h-4 mr-2" />
              Về trang chủ
            </Button>
          </CardContent>
        </Card>

        {/* Detailed Answers */}
        <Card>
          <CardHeader>
            <CardTitle>Chi tiết bài làm</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {exam.questions.map((question, index) => {
              const userAnswer = result.answers[question.id];
              const isCorrect = userAnswer === question.correctAnswer;
              
              return (
                <div key={question.id} className={`p-4 rounded-lg border-2 ${
                  isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                }`}>
                  <div className="flex items-start gap-3 mb-3">
                    {isCorrect ? (
                      <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium mb-2">
                        Câu {index + 1}: {question.question}
                      </p>
                      
                      <div className="space-y-2 mb-3">
                        {question.options.map((option, optIndex) => {
                          const isUserAnswer = userAnswer === optIndex;
                          const isCorrectAnswer = optIndex === question.correctAnswer;
                          
                          return (
                            <div
                              key={optIndex}
                              className={`p-2 rounded ${
                                isCorrectAnswer 
                                  ? 'bg-green-100 border border-green-300' 
                                  : isUserAnswer 
                                  ? 'bg-red-100 border border-red-300' 
                                  : 'bg-white border border-gray-200'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                {isCorrectAnswer && <CheckCircle2 className="w-4 h-4 text-green-600" />}
                                {isUserAnswer && !isCorrectAnswer && <XCircle className="w-4 h-4 text-red-600" />}
                                <span>
                                  <strong>{String.fromCharCode(65 + optIndex)}.</strong> {option}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex gap-2 text-sm">
                        {userAnswer !== undefined ? (
                          <Badge variant="outline" className={isCorrect ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                            Bạn chọn: {String.fromCharCode(65 + userAnswer)}
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-gray-100 text-gray-800">
                            Chưa trả lời
                          </Badge>
                        )}
                        <Badge variant="outline" className="bg-green-100 text-green-800">
                          Đáp án đúng: {String.fromCharCode(65 + question.correctAnswer)}
                        </Badge>
                      </div>

                      {question.explanation && (
                        <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <p className="text-sm">
                            <strong className="text-blue-800">Giải thích:</strong> {question.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
