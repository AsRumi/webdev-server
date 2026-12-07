import EnrollmentsDao from "./dao";

export default function EnrollmentRoutes(app) {
  const dao = EnrollmentsDao();
  const getUserId = (req) => {
    const { userId } = req.params;
    if (userId === "current") {
      return req.session["currentUser"]?._id;
    }
    return userId;
  };
  const enrollUserInCourse = async (req, res) => {
    const userId = getUserId(req);
    if (!userId) {
      res.sendStatus(401);
      return;
    }
    await dao.enrollUserInCourse(userId, req.params.courseId);
    res.sendStatus(200);
  };
  const unenrollUserFromCourse = async (req, res) => {
    const userId = getUserId(req);
    if (!userId) {
      res.sendStatus(401);
      return;
    }
    await dao.unenrollUserFromCourse(userId, req.params.courseId);
    res.sendStatus(200);
  };
  app.post("/api/users/:userId/courses/:courseId", enrollUserInCourse);
  app.delete("/api/users/:userId/courses/:courseId", unenrollUserFromCourse);
}
