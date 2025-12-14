import { addCandidate } from '../src/application/services/candidateService';
import { Candidate } from '../src/domain/models/Candidate';
import { Education } from '../src/domain/models/Education';
import { WorkExperience } from '../src/domain/models/WorkExperience';
import { Resume } from '../src/domain/models/Resume';
import { validateCandidateData } from '../src/application/validator';

// Mock de los modelos y validador
jest.mock('../src/domain/models/Candidate');
jest.mock('../src/domain/models/Education');
jest.mock('../src/domain/models/WorkExperience');
jest.mock('../src/domain/models/Resume');
jest.mock('../src/application/validator');

describe('addCandidate Service', () => {
    let mockCandidateInstance: any;
    let mockEducationInstance: any;
    let mockWorkExperienceInstance: any;
    let mockResumeInstance: any;

    beforeEach(() => {
        jest.clearAllMocks();

        // Mock de instancias
        mockCandidateInstance = {
            save: jest.fn(),
            education: [],
            workExperience: [],
            resumes: []
        };

        mockEducationInstance = {
            save: jest.fn(),
            candidateId: undefined
        };

        mockWorkExperienceInstance = {
            save: jest.fn(),
            candidateId: undefined
        };

        mockResumeInstance = {
            save: jest.fn(),
            candidateId: undefined
        };

        // Mock de constructores
        (Candidate as jest.MockedClass<typeof Candidate>).mockImplementation(
            (data: any) => {
                return mockCandidateInstance;
            }
        );

        (Education as jest.MockedClass<typeof Education>).mockImplementation(
            (data: any) => {
                return mockEducationInstance;
            }
        );

        (WorkExperience as jest.MockedClass<typeof WorkExperience>).mockImplementation(
            (data: any) => {
                return mockWorkExperienceInstance;
            }
        );

        (Resume as jest.MockedClass<typeof Resume>).mockImplementation(
            (data: any) => {
                return mockResumeInstance;
            }
        );
    });

    describe('Inserción exitosa', () => {
        it('debe insertar un candidato con datos mínimos', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            const mockSavedCandidate = {
                id: 1,
                ...candidateData
            };

            mockCandidateInstance.save.mockResolvedValue(mockSavedCandidate);
            (validateCandidateData as jest.Mock).mockImplementation(() => {});

            const result = await addCandidate(candidateData);

            expect(validateCandidateData).toHaveBeenCalledWith(candidateData);
            expect(Candidate).toHaveBeenCalledWith(candidateData);
            expect(mockCandidateInstance.save).toHaveBeenCalled();
            expect(result).toEqual(mockSavedCandidate);
        });

        it('debe insertar un candidato con todos los campos opcionales', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com',
                phone: '612345678',
                address: 'Calle Principal 123'
            };

            const mockSavedCandidate = {
                id: 1,
                ...candidateData
            };

            mockCandidateInstance.save.mockResolvedValue(mockSavedCandidate);
            (validateCandidateData as jest.Mock).mockImplementation(() => {});

            const result = await addCandidate(candidateData);

            expect(validateCandidateData).toHaveBeenCalledWith(candidateData);
            expect(Candidate).toHaveBeenCalledWith(candidateData);
            expect(mockCandidateInstance.save).toHaveBeenCalled();
            expect(result).toEqual(mockSavedCandidate);
        });

        it('debe insertar un candidato con educaciones', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com',
                educations: [
                    {
                        institution: 'Universidad',
                        title: 'Ingeniería',
                        startDate: '2020-01-01',
                        endDate: '2024-01-01'
                    }
                ]
            };

            const mockSavedCandidate = {
                id: 1,
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            mockCandidateInstance.save.mockResolvedValue(mockSavedCandidate);
            mockEducationInstance.save.mockResolvedValue({ id: 1 });
            (validateCandidateData as jest.Mock).mockImplementation(() => {});

            const result = await addCandidate(candidateData);

            expect(validateCandidateData).toHaveBeenCalledWith(candidateData);
            expect(Candidate).toHaveBeenCalledWith(candidateData);
            expect(mockCandidateInstance.save).toHaveBeenCalled();
            expect(Education).toHaveBeenCalledWith(candidateData.educations[0]);
            expect(mockEducationInstance.candidateId).toBe(1);
            expect(mockEducationInstance.save).toHaveBeenCalled();
            expect(result).toEqual(mockSavedCandidate);
        });

        it('debe insertar un candidato con experiencias laborales', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com',
                workExperiences: [
                    {
                        company: 'Empresa',
                        position: 'Desarrollador',
                        description: 'Desarrollo de apps',
                        startDate: '2020-01-01',
                        endDate: '2024-01-01'
                    }
                ]
            };

            const mockSavedCandidate = {
                id: 1,
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            mockCandidateInstance.save.mockResolvedValue(mockSavedCandidate);
            mockWorkExperienceInstance.save.mockResolvedValue({ id: 1 });
            (validateCandidateData as jest.Mock).mockImplementation(() => {});

            const result = await addCandidate(candidateData);

            expect(validateCandidateData).toHaveBeenCalledWith(candidateData);
            expect(Candidate).toHaveBeenCalledWith(candidateData);
            expect(mockCandidateInstance.save).toHaveBeenCalled();
            expect(WorkExperience).toHaveBeenCalledWith(candidateData.workExperiences[0]);
            expect(mockWorkExperienceInstance.candidateId).toBe(1);
            expect(mockWorkExperienceInstance.save).toHaveBeenCalled();
            expect(result).toEqual(mockSavedCandidate);
        });

        it('debe insertar un candidato con CV', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com',
                cv: {
                    filePath: '/path/to/file.pdf',
                    fileType: 'pdf'
                }
            };

            const mockSavedCandidate = {
                id: 1,
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            mockCandidateInstance.save.mockResolvedValue(mockSavedCandidate);
            mockResumeInstance.save.mockResolvedValue({ id: 1 });
            (validateCandidateData as jest.Mock).mockImplementation(() => {});

            const result = await addCandidate(candidateData);

            expect(validateCandidateData).toHaveBeenCalledWith(candidateData);
            expect(Candidate).toHaveBeenCalledWith(candidateData);
            expect(mockCandidateInstance.save).toHaveBeenCalled();
            expect(Resume).toHaveBeenCalledWith(candidateData.cv);
            expect(mockResumeInstance.candidateId).toBe(1);
            expect(mockResumeInstance.save).toHaveBeenCalled();
            expect(result).toEqual(mockSavedCandidate);
        });

        it('debe insertar un candidato con todos los datos completos', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com',
                phone: '612345678',
                address: 'Calle Principal 123',
                educations: [
                    {
                        institution: 'Universidad',
                        title: 'Ingeniería',
                        startDate: '2020-01-01',
                        endDate: '2024-01-01'
                    }
                ],
                workExperiences: [
                    {
                        company: 'Empresa',
                        position: 'Desarrollador',
                        description: 'Desarrollo de apps',
                        startDate: '2020-01-01',
                        endDate: '2024-01-01'
                    }
                ],
                cv: {
                    filePath: '/path/to/file.pdf',
                    fileType: 'pdf'
                }
            };

            const mockSavedCandidate = {
                id: 1,
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            mockCandidateInstance.save.mockResolvedValue(mockSavedCandidate);
            mockEducationInstance.save.mockResolvedValue({ id: 1 });
            mockWorkExperienceInstance.save.mockResolvedValue({ id: 1 });
            mockResumeInstance.save.mockResolvedValue({ id: 1 });
            (validateCandidateData as jest.Mock).mockImplementation(() => {});

            const result = await addCandidate(candidateData);

            expect(validateCandidateData).toHaveBeenCalledWith(candidateData);
            expect(Candidate).toHaveBeenCalledWith(candidateData);
            expect(mockCandidateInstance.save).toHaveBeenCalled();
            expect(Education).toHaveBeenCalled();
            expect(WorkExperience).toHaveBeenCalled();
            expect(Resume).toHaveBeenCalled();
            expect(mockEducationInstance.save).toHaveBeenCalled();
            expect(mockWorkExperienceInstance.save).toHaveBeenCalled();
            expect(mockResumeInstance.save).toHaveBeenCalled();
            expect(result).toEqual(mockSavedCandidate);
        });

        it('no debe guardar educaciones si no se proporcionan', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            const mockSavedCandidate = {
                id: 1,
                ...candidateData
            };

            mockCandidateInstance.save.mockResolvedValue(mockSavedCandidate);
            (validateCandidateData as jest.Mock).mockImplementation(() => {});

            await addCandidate(candidateData);

            expect(Education).not.toHaveBeenCalled();
        });

        it('no debe guardar experiencias si no se proporcionan', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            const mockSavedCandidate = {
                id: 1,
                ...candidateData
            };

            mockCandidateInstance.save.mockResolvedValue(mockSavedCandidate);
            (validateCandidateData as jest.Mock).mockImplementation(() => {});

            await addCandidate(candidateData);

            expect(WorkExperience).not.toHaveBeenCalled();
        });

        it('no debe guardar CV si no se proporciona', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            const mockSavedCandidate = {
                id: 1,
                ...candidateData
            };

            mockCandidateInstance.save.mockResolvedValue(mockSavedCandidate);
            (validateCandidateData as jest.Mock).mockImplementation(() => {});

            await addCandidate(candidateData);

            expect(Resume).not.toHaveBeenCalled();
        });

        it('no debe guardar CV si el objeto está vacío', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com',
                cv: {}
            };

            const mockSavedCandidate = {
                id: 1,
                ...candidateData
            };

            mockCandidateInstance.save.mockResolvedValue(mockSavedCandidate);
            (validateCandidateData as jest.Mock).mockImplementation(() => {});

            await addCandidate(candidateData);

            expect(Resume).not.toHaveBeenCalled();
        });
    });

    describe('Manejo de errores', () => {
        it('debe propagar error de validación', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'invalid-email'
            };

            const validationError = new Error('Invalid email');
            (validateCandidateData as jest.Mock).mockImplementation(() => {
                throw validationError;
            });

            await expect(addCandidate(candidateData)).rejects.toThrow('Invalid email');
            expect(Candidate).not.toHaveBeenCalled();
        });

        it('debe manejar error de email duplicado (P2002)', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'duplicate@example.com'
            };

            const prismaError: any = new Error('Unique constraint failed');
            prismaError.code = 'P2002';

            mockCandidateInstance.save.mockRejectedValue(prismaError);
            (validateCandidateData as jest.Mock).mockImplementation(() => {});

            await expect(addCandidate(candidateData)).rejects.toThrow(
                'The email already exists in the database'
            );
        });

        it('debe propagar otros errores de Prisma', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com'
            };

            const prismaError = new Error('Database connection error');
            mockCandidateInstance.save.mockRejectedValue(prismaError);
            (validateCandidateData as jest.Mock).mockImplementation(() => {});

            await expect(addCandidate(candidateData)).rejects.toThrow(
                'Database connection error'
            );
        });

        it('debe propagar error al guardar educación', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                educations: [
                    {
                        institution: 'Universidad',
                        title: 'Ingeniería',
                        startDate: '2020-01-01'
                    }
                ]
            };

            const mockSavedCandidate = {
                id: 1,
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com'
            };

            const educationError = new Error('Error saving education');

            mockCandidateInstance.save.mockResolvedValue(mockSavedCandidate);
            mockEducationInstance.save.mockRejectedValue(educationError);
            (validateCandidateData as jest.Mock).mockImplementation(() => {});

            await expect(addCandidate(candidateData)).rejects.toThrow(
                'Error saving education'
            );
        });

        it('debe propagar error al guardar experiencia laboral', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                workExperiences: [
                    {
                        company: 'Empresa',
                        position: 'Desarrollador',
                        startDate: '2020-01-01'
                    }
                ]
            };

            const mockSavedCandidate = {
                id: 1,
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com'
            };

            const experienceError = new Error('Error saving work experience');

            mockCandidateInstance.save.mockResolvedValue(mockSavedCandidate);
            mockWorkExperienceInstance.save.mockRejectedValue(experienceError);
            (validateCandidateData as jest.Mock).mockImplementation(() => {});

            await expect(addCandidate(candidateData)).rejects.toThrow(
                'Error saving work experience'
            );
        });

        it('debe propagar error al guardar CV', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                cv: {
                    filePath: '/path/to/file.pdf',
                    fileType: 'pdf'
                }
            };

            const mockSavedCandidate = {
                id: 1,
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com'
            };

            const resumeError = new Error('Error saving resume');

            mockCandidateInstance.save.mockResolvedValue(mockSavedCandidate);
            mockResumeInstance.save.mockRejectedValue(resumeError);
            (validateCandidateData as jest.Mock).mockImplementation(() => {});

            await expect(addCandidate(candidateData)).rejects.toThrow('Error saving resume');
        });
    });
});
