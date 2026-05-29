import prisma from "../lib/prisma.js";

export const createStaffService = async (data) => {
  // check if user exists
  const user = await prisma.user.findUnique({
    where: {
      id: data.user_id,
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  // check if profile already exists
  const existingStaff = await prisma.staff.findUnique({
    where: {
      user_id: data.user_id,
    },
  });

  if (existingStaff) {
    throw new Error("Staff profile already exists");
  }

  // create staff
  const staff = await prisma.staff.create({
    data: {
      user_id: data.user_id,
      subject: data.subject,
      gender: data.gender,
      phone_number: data.phone_number,
      address: data.address,
      date_of_birth: new Date(data.date_of_birth),
      staff_class: data.staff_class,
    },

    include: {
      user: true,
    },
  });

  return staff;
};

export const getAllStaffService = async () => {
  return await prisma.staff.findMany({
    include: {
      user: true,
      results: true,
    },
  });
};

export const getSingleStaffService = async (id) => {
  return await prisma.staff.findUnique({
    where: {
      id,
    },

    include: {
      user: true,
      results: true,
    },
  });
};

export const updateStaffService = async (id, data) => {
  return await prisma.staff.update({
    where: {
      id,
    },

    data: {
      subject: data.subject,
      gender: data.gender,
      phone_number: data.phone_number,
      address: data.address,
      date_of_birth: data.date_of_birth
        ? new Date(data.date_of_birth)
        : undefined,
      staff_class: data.staff_class,
    },

    include: {
      user: true,
    },
  });
};

export const deleteStaffService = async (id) => {
  return await prisma.staff.delete({
    where: {
      id,
    },
  });
};