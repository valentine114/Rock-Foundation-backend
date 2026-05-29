import bcrypt from "bcrypt";
import prisma from "../lib/prisma.js";
import { generateAccessToken, generateRefreshToken } from "../utils/token.js";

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

export const loginService = async (data) => {
  const { email, password } = data;

  // find user
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  // compare password
  const isMatch = await bcrypt.compare(
    password,
    user.password
  );

  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  // generate tokens
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  return {
    user: {
      id: user.id,
      full_name: user.full_name,
      email: user.email,
      role: user.role,
    },
    accessToken,
    refreshToken,
  };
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
