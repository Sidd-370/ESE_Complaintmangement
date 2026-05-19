import Complaint from "../models/Complaint.js";

import openrouterAPI from "../services/openrouterService.js";

const getLocalAnalysis =
  (complaint) => {
    const text = [
      complaint.title,
      complaint.description,
      complaint.category,
      complaint.location,
    ]
      .join(" ")
      .toLowerCase();

    let priority = "Medium";
    let department = "General Administration Department";

    if (
      /electric|power|fire|shock|danger|emergency/.test(
        text
      )
    ) {
      priority = "High";
      department = "Electricity Department";
    } else if (
      /water|leak|pipeline|supply/.test(
        text
      )
    ) {
      department = "Water Department";
    } else if (
      /garbage|waste|trash|sanitation|drain/.test(
        text
      )
    ) {
      department = "Sanitation Department";
    } else if (
      /road|pothole|street|traffic/.test(
        text
      )
    ) {
      department = "Public Works Department";
    }

    const summary =
      `${complaint.title}: ${complaint.description}`.slice(
        0,
        220
      );

    return `Priority: ${priority}
Responsible Department: ${department}
Summary: ${summary}
Auto Response: Your complaint has been registered and forwarded to the ${department}. The team will review it and update the status soon.`;
  };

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
You are an assistant for a smart municipal complaint management system.
Analyze this complaint and return a clear report with exactly these labels:

Title: ${complaint.title}
Description: ${complaint.description}
Category: ${complaint.category}
Location: ${complaint.location}
Current Status: ${complaint.status}

Required output:
Priority:
Responsible Department:
Summary:
Auto Response:
`;

      let result;
      let provider = "openrouter";
      let warning = null;

      try {
        result =
          await openrouterAPI(
            prompt
          );
      } catch (error) {
        provider = "local-fallback";
        warning =
          error.response?.status
            ? `OpenRouter unavailable with status ${error.response.status}. Used local fallback analysis.`
            : `OpenRouter unavailable. Used local fallback analysis.`;
        result =
          getLocalAnalysis(
            complaint
          );
      }

      res.json({
        success: true,
        complaint,
        provider,
        warning,
        result,
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };
