import prisma from "../lib/prisma.js";

export const createAnnouncement = async (req, res) => {
  const { title, content, author, category, priority } = req.body;

  const annoucementExist = await prisma.announcement.findFirst({
    where: { title: title },
  });

  if (annoucementExist) {
    return res.status(409).json({ message: "Announcement already exist" });
  }

  const createAnnouncement = await prisma.announcement.create({
    data: {
      title,
      content,
      author,
      category,
      priority,
    },
  });

  res.status(201).json({ createAnnouncement });
};

export const getAnnouncement = async (req, res) => {
  try {
    const annoucement = await prisma.announcement.findMany();

    res.status(200).json({ annoucement });
  } catch (error) {
    throw new Error(error);
  }
};

export const deleteAnnouncement = async (req, res) => {
  try {
    const annoucement = await prisma.announcement.delete({
      where: {
        id: req.params.id,
      },
    });

    res.status(200).json({ annoucement });
  } catch (error) {
    throw new Error(error);
  }
};
