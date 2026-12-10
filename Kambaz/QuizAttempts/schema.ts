import mongoose from "mongoose";
const answerSchema = new mongoose.Schema({
  question: String,
  answer: String,
});
const quizAttemptSchema = new mongoose.Schema({
  _id: String,
  quiz: String,
  course: String,
  user: String,
  attempt: Number,
  answers: [answerSchema],
  score: Number,
  submittedAt: Date,
},
{ collection: "quizAttempts" });
export default quizAttemptSchema;
