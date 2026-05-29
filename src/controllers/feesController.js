import {
  createSchoolFeesService,
  getAllSchoolFeesService,
  getSingleSchoolFeesService,
  updateSchoolFeesService,
  deleteSchoolFeesService,
} from "../services/feesServices.js";

export const createSchoolFees = async (
  req,
  res
) => {
  try {
    const fees =
      await createSchoolFeesService(
        req.body
      );

    res.status(201).json({
      success: true,
      message:
        "School fees created successfully",
      data: fees,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllSchoolFees = async (
  req,
  res
) => {
  try {
    const fees =
      await getAllSchoolFeesService();

    res.status(200).json({
      success: true,
      data: fees,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSingleSchoolFees =
  async (req, res) => {
    try {
      const fees =
        await getSingleSchoolFeesService(
          req.params.id
        );

      if (!fees) {
        return res.status(404).json({
          success: false,
          message:
            "School fees record not found",
        });
      }

      res.status(200).json({
        success: true,
        data: fees,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

export const updateSchoolFees = async (
  req,
  res
) => {
  try {
    const fees =
      await updateSchoolFeesService(
        req.params.id,
        req.body
      );

    res.status(200).json({
      success: true,
      message:
        "School fees updated successfully",
      data: fees,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteSchoolFees = async (
  req,
  res
) => {
  try {
    await deleteSchoolFeesService(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message:
        "School fees deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};