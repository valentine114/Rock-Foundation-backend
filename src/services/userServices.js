import prisma from "../prisma/prisma.js";
import bcrypt from "bcrypt";

export const createUserService = async (data) => {
  const existingUser = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (existingUser) {
    throw new Error("Email already exists");
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await prisma.user.create({
    data: {
      full_name: data.full_name,
      email: data.email,
      password: hashedPassword,
      role: data.role,
    },
  });
  return user;
};

export const getUsersService = async () => {
  return await prisma.user.findMany({
    include: {
      staffProfile: true,
      studentProfile: true,
    },
  });
};

export const getSingleUserService = async (id) => {
  return await prisma.user.findUnique({
    where: { id },

    include: {
      staffProfile: true,
      studentProfile: true,
    },
  });
};

export const updateUserService = async (id, data) => {
  return await prisma.user.update({
    where: { id },

    data: {
      full_name: data.full_name,
      email: data.email,
      role: data.role,
    },
  });
};

export const deleteUserService = async (id) => {
  return await prisma.user.delete({
    where: { id },
  });
}
