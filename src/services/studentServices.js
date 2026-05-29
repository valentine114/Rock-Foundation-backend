import prisma from "../lib/prisma.js";

export const createStudentService = async (data) => {
  // check if user exists
  const user = await prisma.user.findUnique({
    where: {
      id: data.user_id,
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  // check if student profile exists
  const existingStudent = await prisma.student.findUnique({
    where: {
      user_id: data.user_id,
    },
  });

  if (existingStudent) {
    throw new Error("Student profile already exists");
  }

  // create student
  const student = await prisma.student.create({
    data: {
      user_id: data.user_id,
      student_class: data.student_class,
      gender: data.gender,
      phone_number: data.phone_number,
      address: data.address,
      date_of_birth: new Date(data.date_of_birth),
      guardian: data.guardian,
      guardian_phone_number:
        data.guardian_phone_number,
      enrolled_date: new Date(data.enrolled_date),
    },

    include: {
      user: true,
    },
  });

  return student;
};

export const getAllStudentsService = async () => {
  return await prisma.student.findMany({
    include: {
      user: true,
      results: true,
      schoolFees: true,
    },
  });
};

export const getSingleStudentService = async (id) => {
  return await prisma.student.findUnique({
    where: {
      id,
    },

    include: {
      user: true,

      results: {
        include: {
          staff: {
            include: {
              user: true,
            },
          },
        },
      },

      schoolFees: true,
    },
  });
};

export const updateStudentService = async (
  id,
  data
) => {
  return await prisma.student.update({
    where: {
      id,
    },

    data: {
      student_class: data.student_class,
      gender: data.gender,
      phone_number: data.phone_number,
      address: data.address,

      date_of_birth: data.date_of_birth
        ? new Date(data.date_of_birth)
        : undefined,

      guardian: data.guardian,

      guardian_phone_number:
        data.guardian_phone_number,

      enrolled_date: data.enrolled_date
        ? new Date(data.enrolled_date)
        : undefined,
    },

    include: {
      user: true,
    },
  });
};

export const deleteStudentService = async (id) => {
  return await prisma.student.delete({
    where: {
      id,
    },
  });
};