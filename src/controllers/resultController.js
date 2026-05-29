import {
  createResultService,
  getAllResultsService,
  getSingleResultService,
  updateResultService,
  deleteResultService,
} from "../services/resultServices.js";

export const createResult = async (
  req,
  res
) => {
  try {
    const result =
      await createResultService(req.body);

    res.status(201).json({
      success: true,
      message:
        "Result uploaded successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllResults = async (
  req,
  res
) => {
  try {
    const results =
      await getAllResultsService();

    res.status(200).json({
      success: true,
      data: results,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSingleResult = async (
  req,
  res
) => {
  try {
    const result =
      await getSingleResultService(
        req.params.id
      );

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Result not found",
      });
    }

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateResult = async (
  req,
  res
) => {
  try {
    const result =
      await updateResultService(
        req.params.id,
        req.body
      );

    res.status(200).json({
      success: true,
      message:
        "Result updated successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteResult = async (
  req,
  res
) => {
  try {
    await deleteResultService(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message:
        "Result deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};