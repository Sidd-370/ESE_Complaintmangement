import Complaint from "../models/Complaint.js";

export const addComplaint =
  async (req, res) => {
    try {
      const complaint =
        await Complaint.create(
          req.body
        );

      res.status(201).json(
        complaint
      );
    } catch (error) {
      const statusCode =
        error.name ===
        "ValidationError"
          ? 400
          : 500;

      res.status(statusCode).json({
        message: error.message,
      });
    }
  };

export const getComplaints =
  async (req, res) => {
    try {
      const filter = {};

      if (req.query.category) {
        filter.category = {
          $regex: req.query.category,
          $options: "i",
        };
      }

      if (req.query.location) {
        filter.location = {
          $regex: req.query.location,
          $options: "i",
        };
      }

      const complaints =
        await Complaint.find(
          filter
        ).sort({
          createdAt: -1,
        });

      res.json(complaints);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

export const updateStatus =
  async (req, res) => {
    try {
      const complaint =
        await Complaint.findById(
          req.params.id
        );

      if (!complaint) {
        return res
          .status(404)
          .json({
            message:
              "Complaint not found",
          });
      }

      complaint.status =
        req.body.status ||
        complaint.status;

      const updated =
        await complaint.save();

      res.json(updated);
    } catch (error) {
      const statusCode =
        error.name ===
        "ValidationError"
          ? 400
          : 500;

      res.status(statusCode).json({
        message: error.message,
      });
    }
  };

export const searchComplaint =
  async (req, res) => {
    try {
      const complaints =
        await Complaint.find({
          location: {
            $regex:
              req.query.location || "",
            $options: "i",
          },
        }).sort({
          createdAt: -1,
        });

      res.json(complaints);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

export const deleteComplaint =
  async (req, res) => {
    try {
      const complaint =
        await Complaint.findById(
          req.params.id
        );

      if (!complaint) {
        return res
          .status(404)
          .json({
            message:
              "Complaint not found",
          });
      }

      await complaint.deleteOne();

      res.json({
        message:
          "Complaint removed",
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };
