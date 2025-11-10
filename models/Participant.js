import mongoose from "mongoose";

const ParticipantSchema = new mongoose.Schema({
  name: String,
  group: String,
  assigned: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

export default mongoose.model('Participant', ParticipantSchema);
