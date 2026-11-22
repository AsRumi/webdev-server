import EnrollmentsDao from "./dao";

export default function EnrollmentRoutes(app, db) {
  const dao = EnrollmentsDao(db);
  const getUserId = (req) => {
    const { userId } = req.params;
    if (userId === "current") {
      return req.session["currentUser"]?._id;
    }
    return userId;
  };
  const enrollUserInCourse = (req, res) => {
    const userId = getUserId(req);
    if (!userId) {
      res.sendStatus(401);
      return;
    }
    dao.enrollUserInCourse(userId, req.params.courseId);
    res.sendStatus(200);
  };
  const unenrollUserFromCourse = (req, res) => {
    const userId = getUserId(req);
    if (!userId) {
      res.sendStatus(401);
      return;
    }
    dao.unenrollUserFromCourse(userId, req.params.courseId);
    res.sendStatus(200);
  };
  app.post("/api/users/:userId/courses/:courseId", enrollUserInCourse);
  app.delete("/api/users/:userId/courses/:courseId", unenrollUserFromCourse);
}
