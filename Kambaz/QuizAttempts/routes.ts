import QuizAttemptsDao from "./dao";
import QuizzesDao from "../Quizzes/dao";

export default function QuizAttemptRoutes(app) {
  const dao = QuizAttemptsDao();
  const quizzesDao = QuizzesDao();
  const findMyAttempts = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempts = await dao.findAttemptsForQuizAndUser(req.params.quizId, currentUser._id);
    const last = attempts.length > 0 ? attempts[attempts.length - 1] : null;
    res.json({ count: attempts.length, last });
  };
  const findMyAttemptsForCourse = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempts = await dao.findAttemptsForCourseAndUser(req.params.courseId, currentUser._id);
    res.json(attempts);
  };
  const submitAttempt = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const quiz = await quizzesDao.findQuizById(req.params.quizId);
    if (!quiz) {
      res.sendStatus(404);
      return;
    }
    const attempts = await dao.findAttemptsForQuizAndUser(quiz._id, currentUser._id);
    const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
    if (attempts.length >= allowed) {
      res.status(400).json({ message: "No attempts left" });
      return;
    }
    const created = await dao.createAttempt({
      quiz: quiz._id,
      course: quiz.course,
      user: currentUser._id,
      attempt: attempts.length + 1,
      answers: req.body.answers,
      score: req.body.score,
      submittedAt: new Date(),
    });
    res.json(created);
  };
  app.get("/api/quizzes/:quizId/attempts", findMyAttempts);
  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
  app.get("/api/courses/:courseId/quizAttempts", findMyAttemptsForCourse);
}
