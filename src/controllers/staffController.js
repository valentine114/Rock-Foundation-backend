import {
  createStaffService,
  getAllStaffService,
  getSingleStaffService,
  updateStaffService,
  deleteStaffService,
} from "../services/staffServices.js";

export const createStaff = async (req, res) => {
  try {
    const staff = await createStaffService(req.body);

    res.status(201).json({
      success: true,
      message: "Staff created successfully",
      data: staff,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllStaff = async (req, res) => {
  try {
    const staffs = await getAllStaffService();

    res.status(200).json({
      success: true,
      data: staffs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSingleStaff = async (req, res) => {
  try {
    const staff = await getSingleStaffService(req.params.id);

    if (!staff) {
      return res.status(404).json({
        success: false,
        message: "Staff not found",
      });
    }

    res.status(200).json({
      success: true,
      data: staff,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateStaff = async (req, res) => {
  try {
    const staff = await updateStaffService(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Staff updated successfully",
      data: staff,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteStaff = async (req, res) => {
  try {
    await deleteStaffService(req.params.id);

    res.status(200).json({
      success: true,
      message: "Staff deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};