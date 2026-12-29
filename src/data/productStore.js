import { Prisma } from '@prisma/client';
import prisma from '../lib/prisma.js';

const isNotFoundError = (err) =>
  err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025';

export const getAll = () =>
  prisma.product.findMany({
    orderBy: { id: 'asc' },
  });

export const getById = (id) =>
  prisma.product.findUnique({
    where: { id },
  });

export const insert = ({ name, price }) =>
  prisma.product.create({
    data: { name, price },
  });

export const updateById = async (id, { name, price }) => {
  try {
    return await prisma.product.update({
      where: { id },
      data: { name, price },
    });
  } catch (err) {
    if (isNotFoundError(err)) {
      return null;
    }
    throw err;
  }
};

export const removeById = async (id) => {
  try {
    return await prisma.product.delete({
      where: { id },
    });
  } catch (err) {
    if (isNotFoundError(err)) {
      return null;
    }
    throw err;
  }
};
