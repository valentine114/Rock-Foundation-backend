
import prisma from "../lib/prisma.js";
import {
  calculateGrade,
  calculateRemark,
} from "../utils/resultUtils.js";

export const createResultService = async (
  data
) => {
  // check student
  const student = await prisma.student.findUnique({
    where: {
      id: data.student_id,
    },
  });

  if (!student) {
    throw new Error("Student not found");
  }

  // check staff
  const staff = await prisma.staff.findUnique({
    where: {
      id: data.staff_id,
    },
  });

  if (!staff) {
    throw new Error("Staff not found");
  }

  // prevent duplicate result
  const existingResult =
    await prisma.studentResult.findFirst({
      where: {
        student_id: data.student_id,
        subject: data.subject,
        term: data.term,
        session: data.session,
      },
    });

  if (existingResult) {
    throw new Error(
      "Result already uploaded"
    );
  }

  // calculate total
  const total =
    Number(data.ca_score) +
    Number(data.exam_score);

  // calculate grade
  const grade = calculateGrade(total);

  // calculate remark
  const remark = calculateRemark(grade);

  // create result
  const result =
    await prisma.studentResult.create({
      data: {
        student_id: data.student_id,
        staff_id: data.staff_id,

        term: data.term,
        session: data.session,
        subject: data.subject,

        ca_score: Number(data.ca_score),
        exam_score: Number(data.exam_score),

        total,
        grade,
        remark,
      },

      include: {
        student: {
          include: {
            user: true,
          },
        },

        staff: {
          include: {
            user: true,
          },
        },
      },
    });

  return result;
};

export const getAllResultsService =
  async () => {
    return await prisma.studentResult.findMany({
      include: {
        student: {
          include: {
            user: true,
          },
        },

        staff: {
          include: {
            user: true,
          },
        },
      },
    });
  };

export const getSingleResultService =
  async (id) => {
    return await prisma.studentResult.findUnique(
      {
        where: {
          id,
        },

        include: {
          student: {
            include: {
              user: true,
            },
          },

          staff: {
            include: {
              user: true,
            },
          },
        },
      }
    );
  };

export const updateResultService =
  async (id, data) => {
    // recalculate total
    const total =
      Number(data.ca_score) +
      Number(data.exam_score);

    // recalculate grade
    const grade = calculateGrade(total);

    // recalculate remark
    const remark = calculateRemark(grade);

    return await prisma.studentResult.update({
      where: {
        id,
      },

      data: {
        term: data.term,
        session: data.session,
        subject: data.subject,

        ca_score: Number(data.ca_score),
        exam_score: Number(data.exam_score),

        total,
        grade,
        remark,
      },

      include: {
        student: {
          include: {
            user: true,
          },
        },

        staff: {
          include: {
            user: true,
          },
        },
      },
    });
  };

export const deleteResultService =
  async (id) => {
    return await prisma.studentResult.delete({
      where: {
        id,
      },
    });
  };