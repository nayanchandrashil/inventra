import * as staffService from "../services/staff_service.js";

export const createStaff = async (req, res) => {
  try {
    const { firebase_uid, name, email, role, status } = req.body;

    if (!firebase_uid || !name || !email || !role) {
      return res.status(400).json({
        status: "fail",
        message: "Missing required fields: firebase_uid, name, email, role",
      });
    }

    const newStaff = await staffService.createStaff({
      firebase_uid,
      name,
      email,
      role,
      status,
    });

    return res.status(201).json({
      status: "success",
      message: "Staff created successfully",
      data: newStaff,
    });
  } catch (error) {
    return res.status(400).json({
      status: "error",
      message: error.message,
    });
  }
};

export const getAllStaff = async (req, res) => {
  try {
    const staffList = await staffService.getAllStaff();
    return res.status(200).json({
      status: "success",
      data: staffList,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

export const getStaffById = async (req, res) => {
  try {
    const staff = await staffService.getStaffById(req.params.id);
    return res.status(200).json({
      status: "success",
      data: staff,
    });
  } catch (error) {
    return res.status(404).json({
      status: "error",
      message: error.message,
    });
  }
};

export const updateStaff = async (req, res) => {
  try {
    const updatedStaff = await staffService.updateStaff(req.params.id, req.body);
    return res.status(200).json({
      status: "success",
      message: "Staff updated successfully",
      data: updatedStaff,
    });
  } catch (error) {
    return res.status(400).json({
      status: "error",
      message: error.message,
    });
  }
};

export const deleteStaff = async (req, res) => {
  try {
    await staffService.deleteStaff(req.params.id);
    return res.status(200).json({
      status: "success",
      message: "Staff deleted successfully",
    });
  } catch (error) {
    return res.status(400).json({
      status: "error",
      message: error.message,
    });
  }
};
