import { model, models } from "mongoose";
import mongoose from "mongoose";

const roadmapSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    topic: [
      {
        topicName: { type: String, required: true },
        subtopics: [{
          subtopicName: { type: String, required: true },
          resource: { type: String, required: false },
          status: { type: String, enum: ["not started", "in progress", "completed"], default: "not started" },
          note: { type: String, required: false },
        }],
      }
    ],
  }
);
