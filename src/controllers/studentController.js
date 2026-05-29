import {
  createStudentService,
  getAllStudentsService,
  getSingleStudentService,
  updateStudentService,
  deleteStudentService,
} from "../services/studentServices.js";

export const createStudent = async (req, res) => {
  try {
    const student = await createStudentService(
      req.body
    );

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllStudents = async (req, res) => {
  try {
    const students =
      await getAllStudentsService();

    res.status(200).json({
      success: true,
      data: students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSingleStudent = async (
  req,
  res
) => {
  try {
    const student =
      await getSingleStudentService(
        req.params.id
      );

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateStudent = async (req, res) => {
  try {
    const student =
      await updateStudentService(
        req.params.id,
        req.body
      );

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: student,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteStudent = async (req, res) => {
  try {
    await deleteStudentService(req.params.id);

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};