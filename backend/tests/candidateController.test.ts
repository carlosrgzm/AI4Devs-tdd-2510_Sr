import { Request, Response } from 'express';
import { addCandidateController } from '../src/presentation/controllers/candidateController';
import { addCandidate } from '../src/application/services/candidateService';

// Mock del servicio
jest.mock('../src/application/services/candidateService');

describe('addCandidateController', () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    let mockJson: jest.Mock;
    let mockStatus: jest.Mock;

    beforeEach(() => {
        jest.clearAllMocks();

        mockJson = jest.fn();
        mockStatus = jest.fn().mockReturnValue({ json: mockJson });

        mockRequest = {
            body: {}
        };

        mockResponse = {
            status: mockStatus,
            json: mockJson
        };
    });

    describe('Inserción exitosa', () => {
        it('debe retornar status 201 y mensaje de éxito cuando se inserta correctamente', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            const savedCandidate = {
                id: 1,
                ...candidateData
            };

            mockRequest.body = candidateData;
            (addCandidate as jest.Mock).mockResolvedValue(savedCandidate);

            await addCandidateController(
                mockRequest as Request,
                mockResponse as Response
            );

            expect(addCandidate).toHaveBeenCalledWith(candidateData);
            expect(mockStatus).toHaveBeenCalledWith(201);
            expect(mockJson).toHaveBeenCalledWith({
                message: 'Candidate added successfully',
                data: savedCandidate
            });
        });

        it('debe llamar al servicio con los datos del body', async () => {
            const candidateData = {
                firstName: 'María',
                lastName: 'García',
                email: 'maria.garcia@example.com',
                phone: '612345678',
                address: 'Calle Principal 123',
                educations: [
                    {
                        institution: 'Universidad',
                        title: 'Ingeniería',
                        startDate: '2020-01-01'
                    }
                ],
                workExperiences: [
                    {
                        company: 'Empresa',
                        position: 'Desarrollador',
                        startDate: '2020-01-01'
                    }
                ],
                cv: {
                    filePath: '/path/to/file.pdf',
                    fileType: 'pdf'
                }
            };

            const savedCandidate = {
                id: 1,
                ...candidateData
            };

            mockRequest.body = candidateData;
            (addCandidate as jest.Mock).mockResolvedValue(savedCandidate);

            await addCandidateController(
                mockRequest as Request,
                mockResponse as Response
            );

            expect(addCandidate).toHaveBeenCalledWith(candidateData);
            expect(mockStatus).toHaveBeenCalledWith(201);
        });
    });

    describe('Manejo de errores', () => {
        it('debe retornar status 400 y mensaje de error cuando hay error de validación', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'invalid-email'
            };

            const validationError = new Error('Invalid email');

            mockRequest.body = candidateData;
            (addCandidate as jest.Mock).mockRejectedValue(validationError);

            await addCandidateController(
                mockRequest as Request,
                mockResponse as Response
            );

            expect(addCandidate).toHaveBeenCalledWith(candidateData);
            expect(mockStatus).toHaveBeenCalledWith(400);
            expect(mockJson).toHaveBeenCalledWith({
                message: 'Error adding candidate',
                error: 'Invalid email'
            });
        });

        it('debe retornar status 400 cuando hay error de email duplicado', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'duplicate@example.com'
            };

            const duplicateError = new Error('The email already exists in the database');

            mockRequest.body = candidateData;
            (addCandidate as jest.Mock).mockRejectedValue(duplicateError);

            await addCandidateController(
                mockRequest as Request,
                mockResponse as Response
            );

            expect(mockStatus).toHaveBeenCalledWith(400);
            expect(mockJson).toHaveBeenCalledWith({
                message: 'Error adding candidate',
                error: 'The email already exists in the database'
            });
        });

        it('debe retornar status 400 cuando hay error de conexión a base de datos', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com'
            };

            const dbError = new Error(
                'No se pudo conectar con la base de datos. Por favor, asegúrese de que el servidor de base de datos esté en ejecución.'
            );

            mockRequest.body = candidateData;
            (addCandidate as jest.Mock).mockRejectedValue(dbError);

            await addCandidateController(
                mockRequest as Request,
                mockResponse as Response
            );

            expect(mockStatus).toHaveBeenCalledWith(400);
            expect(mockJson).toHaveBeenCalledWith({
                message: 'Error adding candidate',
                error: dbError.message
            });
        });

        it('debe manejar errores desconocidos (no instancia de Error)', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com'
            };

            const unknownError = 'Unknown error string';

            mockRequest.body = candidateData;
            (addCandidate as jest.Mock).mockRejectedValue(unknownError);

            await addCandidateController(
                mockRequest as Request,
                mockResponse as Response
            );

            expect(mockStatus).toHaveBeenCalledWith(400);
            expect(mockJson).toHaveBeenCalledWith({
                message: 'Error adding candidate',
                error: 'Unknown error'
            });
        });

        it('debe manejar errores con objeto que no es instancia de Error', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com'
            };

            const objectError = { code: 'ERROR', message: 'Something went wrong' };

            mockRequest.body = candidateData;
            (addCandidate as jest.Mock).mockRejectedValue(objectError);

            await addCandidateController(
                mockRequest as Request,
                mockResponse as Response
            );

            expect(mockStatus).toHaveBeenCalledWith(400);
            expect(mockJson).toHaveBeenCalledWith({
                message: 'Error adding candidate',
                error: 'Unknown error'
            });
        });
    });
});
