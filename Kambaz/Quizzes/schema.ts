import mongoose from "mongoose";
const choiceSchema = new mongoose.Schema({
  _id: String,
  text: String,
  correct: Boolean,
});
const questionSchema = new mongoose.Schema({
  _id: String,
  type: {
    type: String,
    enum: ["MULTIPLE_CHOICE", "TRUE_FALSE", "FILL_IN_BLANK"],
    default: "MULTIPLE_CHOICE",
  },
  title: String,
  points: Number,
  question: String,
  choices: [choiceSchema],
  correctAnswer: Boolean,
  possibleAnswers: [String],
});
const quizSchema = new mongoose.Schema({
  _id: String,
  course: String,
  title: String,
  description: String,
  quizType: String,
  assignmentGroup: String,
  shuffleAnswers: Boolean,
  timeLimit: Number,
  multipleAttempts: Boolean,
  howManyAttempts: Number,
  showCorrectAnswers: String,
  accessCode: String,
  oneQuestionAtATime: Boolean,
  webcamRequired: Boolean,
  lockQuestionsAfterAnswering: Boolean,
  due: String,
  available: String,
  until: String,
  published: Boolean,
  questions: [questionSchema],
},
{ collection: "quizzes" });
export default quizSchema;
