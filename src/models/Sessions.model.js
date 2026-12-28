import mongoose from "mongoose";

const SessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    templateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Template",
      default: null,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Planned focus duration in seconds this is usefull to get the state completed or not
    targetDurationSeconds: {
      type: Number,
      required: true,
      min: 1,
    },

    startedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },

    endedAt: {
      type: Date,
      default: null,
    },

    completedAt: {
      type: Date,
      default: null,
    },

    // Pause analytics
    totalPausedSeconds: {
      type: Number,
      default: 0,
    },

    pauseCount: {
      type: Number,
      default: 0,
    },

    pausedAt: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: ["completed", "unfinished"],
      default: "unfinished",
    },
  },
  {
    timestamps: true,
  },
);

SessionSchema.index({ userId: 1, startedAt: -1 });

const Session =
  mongoose.models.Session || mongoose.model("Session", SessionSchema);

export default Session;
