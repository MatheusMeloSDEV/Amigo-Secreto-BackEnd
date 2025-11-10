import mongoose from "mongoose";

export default function connectDB() {
  return mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/amigo-secreto", {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });
}
