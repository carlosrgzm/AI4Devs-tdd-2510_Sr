// Mock de Prisma Client antes de importar Candidate
const mockPrismaClient = {
    candidate: {
        create: jest.fn(),
        update: jest.fn(),
        findUnique: jest.fn()
    }
};

jest.mock('@prisma/client', () => {
    // Mock de PrismaClientInitializationError dentro del mock
    class MockPrismaClientInitializationError extends Error {
        constructor(message: string, clientVersion?: string, errorCode?: string) {
            super(message);
            this.name = 'PrismaClientInitializationError';
        }
    }

    return {
        PrismaClient: jest.fn(() => mockPrismaClient),
        Prisma: {
            PrismaClientInitializationError: MockPrismaClientInitializationError
        }
    };
});

// Importar después del mock
import { PrismaClient, Prisma } from '@prisma/client';
import { Candidate } from '../src/domain/models/Candidate';

describe('Candidate Model', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('Constructor', () => {
        it('debe crear una instancia con datos básicos', () => {
            const data = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            const candidate = new Candidate(data);

            expect(candidate.firstName).toBe('Juan');
            expect(candidate.lastName).toBe('Pérez');
            expect(candidate.email).toBe('juan.perez@example.com');
            expect(candidate.education).toEqual([]);
            expect(candidate.workExperience).toEqual([]);
            expect(candidate.resumes).toEqual([]);
        });

        it('debe crear una instancia con todos los campos', () => {
            const data = {
                id: 1,
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com',
                phone: '612345678',
                address: 'Calle Principal 123',
                education: [{ institution: 'Universidad', title: 'Ingeniería' }],
                workExperience: [{ company: 'Empresa', position: 'Desarrollador' }],
                resumes: [{ filePath: '/path/to/file.pdf', fileType: 'pdf' }]
            };

            const candidate = new Candidate(data);

            expect(candidate.id).toBe(1);
            expect(candidate.phone).toBe('612345678');
            expect(candidate.address).toBe('Calle Principal 123');
            expect(candidate.education).toHaveLength(1);
            expect(candidate.workExperience).toHaveLength(1);
            expect(candidate.resumes).toHaveLength(1);
        });

        it('debe manejar campos opcionales undefined', () => {
            const data = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            const candidate = new Candidate(data);

            expect(candidate.phone).toBeUndefined();
            expect(candidate.address).toBeUndefined();
        });
    });

    describe('save() - Crear nuevo candidato', () => {
        it('debe crear un candidato con datos mínimos', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            const mockCreatedCandidate = {
                id: 1,
                ...candidateData
            };

            mockPrismaClient.candidate.create.mockResolvedValue(mockCreatedCandidate);

            const candidate = new Candidate(candidateData);
            const result = await candidate.save();

            expect(mockPrismaClient.candidate.create).toHaveBeenCalledWith({
                data: {
                    firstName: 'Juan',
                    lastName: 'Pérez',
                    email: 'juan.perez@example.com'
                }
            });
            expect(result).toEqual(mockCreatedCandidate);
        });

        it('debe crear un candidato con todos los campos opcionales', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com',
                phone: '612345678',
                address: 'Calle Principal 123'
            };

            const mockCreatedCandidate = {
                id: 1,
                ...candidateData
            };

            mockPrismaClient.candidate.create.mockResolvedValue(mockCreatedCandidate);

            const candidate = new Candidate(candidateData);
            const result = await candidate.save();

            expect(mockPrismaClient.candidate.create).toHaveBeenCalledWith({
                data: {
                    firstName: 'Juan',
                    lastName: 'Pérez',
                    email: 'juan.perez@example.com',
                    phone: '612345678',
                    address: 'Calle Principal 123'
                }
            });
            expect(result).toEqual(mockCreatedCandidate);
        });

        it('debe crear un candidato con educaciones', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com',
                education: [
                    {
                        institution: 'Universidad',
                        title: 'Ingeniería',
                        startDate: '2020-01-01',
                        endDate: '2024-01-01'
                    }
                ]
            };

            const mockCreatedCandidate = {
                id: 1,
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            mockPrismaClient.candidate.create.mockResolvedValue(mockCreatedCandidate);

            const candidate = new Candidate(candidateData);
            await candidate.save();

            expect(mockPrismaClient.candidate.create).toHaveBeenCalledWith({
                data: {
                    firstName: 'Juan',
                    lastName: 'Pérez',
                    email: 'juan.perez@example.com',
                    educations: {
                        create: [
                            {
                                institution: 'Universidad',
                                title: 'Ingeniería',
                                startDate: '2020-01-01',
                                endDate: '2024-01-01'
                            }
                        ]
                    }
                }
            });
        });

        it('debe crear un candidato con experiencias laborales', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com',
                workExperience: [
                    {
                        company: 'Empresa',
                        position: 'Desarrollador',
                        description: 'Desarrollo de apps',
                        startDate: '2020-01-01',
                        endDate: '2024-01-01'
                    }
                ]
            };

            const mockCreatedCandidate = {
                id: 1,
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            mockPrismaClient.candidate.create.mockResolvedValue(mockCreatedCandidate);

            const candidate = new Candidate(candidateData);
            await candidate.save();

            expect(mockPrismaClient.candidate.create).toHaveBeenCalledWith({
                data: {
                    firstName: 'Juan',
                    lastName: 'Pérez',
                    email: 'juan.perez@example.com',
                    workExperiences: {
                        create: [
                            {
                                company: 'Empresa',
                                position: 'Desarrollador',
                                description: 'Desarrollo de apps',
                                startDate: '2020-01-01',
                                endDate: '2024-01-01'
                            }
                        ]
                    }
                }
            });
        });

        it('debe crear un candidato con resumes', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com',
                resumes: [
                    {
                        filePath: '/path/to/file.pdf',
                        fileType: 'pdf'
                    }
                ]
            };

            const mockCreatedCandidate = {
                id: 1,
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            mockPrismaClient.candidate.create.mockResolvedValue(mockCreatedCandidate);

            const candidate = new Candidate(candidateData);
            await candidate.save();

            expect(mockPrismaClient.candidate.create).toHaveBeenCalledWith({
                data: {
                    firstName: 'Juan',
                    lastName: 'Pérez',
                    email: 'juan.perez@example.com',
                    resumes: {
                        create: [
                            {
                                filePath: '/path/to/file.pdf',
                                fileType: 'pdf'
                            }
                        ]
                    }
                }
            });
        });

        it('debe manejar error de conexión a base de datos', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            // Crear un error que sea reconocido como PrismaClientInitializationError
            const connectionError = Object.create(Prisma.PrismaClientInitializationError.prototype);
            connectionError.message = 'Connection error';
            connectionError.name = 'PrismaClientInitializationError';
            Object.setPrototypeOf(connectionError, Prisma.PrismaClientInitializationError.prototype);
            
            mockPrismaClient.candidate.create.mockRejectedValue(connectionError);

            const candidate = new Candidate(candidateData);

            await expect(candidate.save()).rejects.toThrow(
                'No se pudo conectar con la base de datos. Por favor, asegúrese de que el servidor de base de datos esté en ejecución.'
            );
        });

        it('debe propagar otros errores de Prisma', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            const prismaError = new Error('Prisma error');
            mockPrismaClient.candidate.create.mockRejectedValue(prismaError);

            const candidate = new Candidate(candidateData);

            await expect(candidate.save()).rejects.toThrow('Prisma error');
        });
    });

    describe('save() - Actualizar candidato existente', () => {
        it('debe actualizar un candidato existente', async () => {
            const candidateData = {
                id: 1,
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com',
                phone: '612345678'
            };

            const mockUpdatedCandidate = {
                id: 1,
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com',
                phone: '612345678'
            };

            mockPrismaClient.candidate.update.mockResolvedValue(mockUpdatedCandidate);

            const candidate = new Candidate(candidateData);
            const result = await candidate.save();

            expect(mockPrismaClient.candidate.update).toHaveBeenCalledWith({
                where: { id: 1 },
                data: {
                    firstName: 'Juan',
                    lastName: 'Pérez',
                    email: 'juan.perez@example.com',
                    phone: '612345678'
                }
            });
            expect(result).toEqual(mockUpdatedCandidate);
        });

        it('debe manejar error cuando el candidato no existe (P2025)', async () => {
            const candidateData = {
                id: 999,
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            const notFoundError: any = new Error('Record not found');
            notFoundError.code = 'P2025';
            mockPrismaClient.candidate.update.mockRejectedValue(notFoundError);

            const candidate = new Candidate(candidateData);

            await expect(candidate.save()).rejects.toThrow(
                'No se pudo encontrar el registro del candidato con el ID proporcionado.'
            );
        });

        it('debe manejar error de conexión al actualizar', async () => {
            const candidateData = {
                id: 1,
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            // Crear un error que sea reconocido como PrismaClientInitializationError
            const connectionError = Object.create(Prisma.PrismaClientInitializationError.prototype);
            connectionError.message = 'Connection error';
            connectionError.name = 'PrismaClientInitializationError';
            Object.setPrototypeOf(connectionError, Prisma.PrismaClientInitializationError.prototype);
            
            mockPrismaClient.candidate.update.mockRejectedValue(connectionError);

            const candidate = new Candidate(candidateData);

            await expect(candidate.save()).rejects.toThrow(
                'No se pudo conectar con la base de datos. Por favor, asegúrese de que el servidor de base de datos esté en ejecución.'
            );
        });
    });

    describe('findOne()', () => {
        it('debe encontrar un candidato por ID', async () => {
            const mockCandidate = {
                id: 1,
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            mockPrismaClient.candidate.findUnique.mockResolvedValue(mockCandidate);

            const candidate = await Candidate.findOne(1);

            expect(mockPrismaClient.candidate.findUnique).toHaveBeenCalledWith({
                where: { id: 1 }
            });
            expect(candidate).toBeInstanceOf(Candidate);
            expect(candidate?.firstName).toBe('Juan');
            expect(candidate?.lastName).toBe('Pérez');
        });

        it('debe retornar null si el candidato no existe', async () => {
            mockPrismaClient.candidate.findUnique.mockResolvedValue(null);

            const candidate = await Candidate.findOne(999);

            expect(mockPrismaClient.candidate.findUnique).toHaveBeenCalledWith({
                where: { id: 999 }
            });
            expect(candidate).toBeNull();
        });
    });
});
