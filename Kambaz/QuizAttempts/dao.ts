import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function QuizAttemptsDao() {
  const findAttemptsForQuizAndUser = (quizId, userId) =>
    model.find({ quiz: quizId, user: userId }).sort({ attempt: 1 });
  const findAttemptsForCourseAndUser = (courseId, userId) =>
    model.find({ course: courseId, user: userId }).sort({ attempt: 1 });
  const createAttempt = (attempt) =>
    model.create({ ...attempt, _id: uuidv4() });
  const deleteAttemptsForQuiz = (quizId) =>
    model.deleteMany({ quiz: quizId });
  return {
    findAttemptsForQuizAndUser, findAttemptsForCourseAndUser,
    createAttempt, deleteAttemptsForQuiz,
  };
}
