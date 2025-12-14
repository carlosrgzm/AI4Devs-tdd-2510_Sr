// Mock de Prisma Client para tests
export const mockPrismaClient = {
    candidate: {
        create: jest.fn(),
        update: jest.fn(),
        findUnique: jest.fn()
    },
    education: {
        create: jest.fn(),
        update: jest.fn()
    },
    workExperience: {
        create: jest.fn(),
        update: jest.fn()
    },
    resume: {
        create: jest.fn()
    }
};

export const PrismaClient = jest.fn(() => mockPrismaClient);
