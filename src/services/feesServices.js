
import prisma from "../lib/prisma.js";
import {
  generateReceiptNumber,
  calculateFeeStatus,
} from "../utils/fees.utils.js";

export const createSchoolFeesService =
  async (data) => {
    // check student
    const student =
      await prisma.student.findUnique({
        where: {
          id: data.student_id,
        },
      });

    if (!student) {
      throw new Error("Student not found");
    }

    const amount = Number(data.amount);

    const paid = Number(data.paid || 0);

    if (paid > amount) {
      throw new Error(
        "Paid amount cannot exceed total amount"
      );
    }

    const balance = amount - paid;

    const status = calculateFeeStatus(
      amount,
      paid
    );

    const schoolFees =
      await prisma.schoolFees.create({
        data: {
          student_id: data.student_id,

          term: data.term,
          session: data.session,

          amount,
          paid,
          balance,

          status,

          due_date: new Date(data.due_date),

          paid_date:
            paid > 0 ? new Date() : null,

          receipt_no:
            generateReceiptNumber(),
        },

        include: {
          student: {
            include: {
              user: true,
            },
          },
        },
      });

    return schoolFees;
  };

export const getAllSchoolFeesService =
  async () => {
    return await prisma.schoolFees.findMany({
      include: {
        student: {
          include: {
            user: true,
          },
        },
      },
    });
  };

export const getSingleSchoolFeesService =
  async (id) => {
    return await prisma.schoolFees.findUnique({
      where: {
        id,
      },

      include: {
        student: {
          include: {
            user: true,
          },
        },
      },
    });
  };

export const updateSchoolFeesService =
  async (id, data) => {
    // get existing record
    const existingFee =
      await prisma.schoolFees.findUnique({
        where: {
          id,
        },
      });

    if (!existingFee) {
      throw new Error(
        "School fee record not found"
      );
    }

    const amount = Number(
      data.amount || existingFee.amount
    );

    const paid = Number(
      data.paid || existingFee.paid
    );

    if (paid > amount) {
      throw new Error(
        "Paid amount cannot exceed total amount"
      );
    }

    const balance = amount - paid;

    const status = calculateFeeStatus(
      amount,
      paid
    );

    return await prisma.schoolFees.update({
      where: {
        id,
      },

      data: {
        term: data.term,
        session: data.session,

        amount,
        paid,
        balance,

        status,

        due_date: data.due_date
          ? new Date(data.due_date)
          : undefined,

        paid_date:
          paid > 0 ? new Date() : null,
      },

      include: {
        student: {
          include: {
            user: true,
          },
        },
      },
    });
  };

export const deleteSchoolFeesService =
  async (id) => {
    return await prisma.schoolFees.delete({
      where: {
        id,
      },
    });
  };