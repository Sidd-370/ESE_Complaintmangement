import Complaint from "../models/Complaint.js";
import ChatMessage from "../models/ChatMessage.js";

import openrouterAPI from "../services/openrouterService.js";

export const analyzeComplaint =
  async (req, res) => {
    try {
      const { complaintId } =
        req.body;

      const complaint =
        await Complaint.findById(
          complaintId
        );

      if (!complaint) {
        return res
          .status(404)
          .json({
            message:
              "Complaint not found",
          });
      }

      const prompt = `
Analyze this complaint:

Title: ${complaint.title}

Description: ${complaint.description}

Category: ${complaint.category}

Location: ${complaint.location}

Perform:
1. Detect urgency
2. Suggest department
3. Generate summary
4. Generate auto-response
`;

      const result =
        await openrouterAPI(
          prompt
        );

      res.json({
        success: true,
        result,
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

export const chatConversation = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    await ChatMessage.create({
      user: req.user._id,
      from: "user",
      text: message,
    });

    const prompt = `User: ${message}\n\nRespond conversationally and help with complaint-related information or guidance.`;
    const result = await openrouterAPI(prompt);

    await ChatMessage.create({
      user: req.user._id,
      from: "assistant",
      text: result,
    });

    res.json({ success: true, reply: result });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getChatHistory = async (req, res) => {
  try {
    const history = await ChatMessage.find({
      user: req.user._id,
    })
      .sort({ createdAt: 1 })
      .limit(100);

    res.json({ success: true, history });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};