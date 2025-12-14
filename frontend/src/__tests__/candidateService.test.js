// Mock de axios antes de importar
jest.mock('axios', () => ({
    __esModule: true,
    default: {
        post: jest.fn()
    }
}));

import { sendCandidateData, uploadCV } from '../services/candidateService';
import axios from 'axios';

describe('candidateService', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('sendCandidateData', () => {
        it('debe enviar datos del candidato correctamente', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com',
                phone: '612345678',
                address: 'Calle Principal 123'
            };

            const mockResponse = {
                data: {
                    message: 'Candidate added successfully',
                    data: {
                        id: 1,
                        ...candidateData
                    }
                }
            };

            axios.post.mockResolvedValue(mockResponse);

            const result = await sendCandidateData(candidateData);

            expect(axios.post).toHaveBeenCalledWith(
                'http://localhost:3010/candidates',
                candidateData
            );
            expect(result).toEqual(mockResponse.data);
        });

        it('debe enviar datos del candidato con educaciones', async () => {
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

            const mockResponse = {
                data: {
                    message: 'Candidate added successfully',
                    data: {
                        id: 1,
                        ...candidateData
                    }
                }
            };

            axios.post.mockResolvedValue(mockResponse);

            const result = await sendCandidateData(candidateData);

            expect(axios.post).toHaveBeenCalledWith(
                'http://localhost:3010/candidates',
                candidateData
            );
            expect(result).toEqual(mockResponse.data);
        });

        it('debe enviar datos del candidato con experiencias laborales', async () => {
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

            const mockResponse = {
                data: {
                    message: 'Candidate added successfully',
                    data: {
                        id: 1,
                        ...candidateData
                    }
                }
            };

            axios.post.mockResolvedValue(mockResponse);

            const result = await sendCandidateData(candidateData);

            expect(axios.post).toHaveBeenCalledWith(
                'http://localhost:3010/candidates',
                candidateData
            );
            expect(result).toEqual(mockResponse.data);
        });

        it('debe manejar error de red', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            const networkError = new Error('Network Error');
            // Error de red no tiene response
            networkError.response = undefined;
            axios.post.mockRejectedValue(networkError);

            await expect(sendCandidateData(candidateData)).rejects.toThrow();
        });

        it('debe manejar error del servidor', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            const serverError = {
                response: {
                    data: {
                        message: 'Error interno del servidor'
                    }
                }
            };

            axios.post.mockRejectedValue(serverError);

            await expect(sendCandidateData(candidateData)).rejects.toThrow(
                'Error al enviar datos del candidato:'
            );
        });

        it('debe hacer POST a la URL correcta', async () => {
            const candidateData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            const mockResponse = {
                data: {
                    message: 'Candidate added successfully',
                    data: { id: 1, ...candidateData }
                }
            };

            axios.post.mockResolvedValue(mockResponse);

            await sendCandidateData(candidateData);

            expect(axios.post).toHaveBeenCalledWith(
                'http://localhost:3010/candidates',
                candidateData
            );
        });
    });

    describe('uploadCV', () => {
        it('debe subir un archivo CV correctamente', async () => {
            const file = new File(['content'], 'test.pdf', { type: 'application/pdf' });
            const mockResponse = {
                data: {
                    filePath: '/path/to/file.pdf',
                    fileType: 'pdf'
                }
            };

            axios.post.mockResolvedValue(mockResponse);

            const result = await uploadCV(file);

            expect(axios.post).toHaveBeenCalledWith(
                'http://localhost:3010/upload',
                expect.any(FormData),
                {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );
            expect(result).toEqual(mockResponse.data);
        });

        it('debe crear FormData con el archivo correcto', async () => {
            const file = new File(['content'], 'test.pdf', { type: 'application/pdf' });
            const mockResponse = {
                data: {
                    filePath: '/path/to/file.pdf',
                    fileType: 'pdf'
                }
            };

            axios.post.mockResolvedValue(mockResponse);

            await uploadCV(file);

            const formDataCall = axios.post.mock.calls[0][1];
            expect(formDataCall).toBeInstanceOf(FormData);
        });

        it('debe usar headers correctos para multipart/form-data', async () => {
            const file = new File(['content'], 'test.pdf', { type: 'application/pdf' });
            const mockResponse = {
                data: {
                    filePath: '/path/to/file.pdf',
                    fileType: 'pdf'
                }
            };

            axios.post.mockResolvedValue(mockResponse);

            await uploadCV(file);

            expect(axios.post).toHaveBeenCalledWith(
                'http://localhost:3010/upload',
                expect.any(FormData),
                {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );
        });

        it('debe manejar error al subir archivo', async () => {
            const file = new File(['content'], 'test.pdf', { type: 'application/pdf' });
            const uploadError = {
                response: {
                    data: {
                        message: 'Error al subir archivo'
                    }
                }
            };

            axios.post.mockRejectedValue(uploadError);

            await expect(uploadCV(file)).rejects.toThrow('Error al subir el archivo:');
        });

        it('debe hacer POST a la URL correcta para upload', async () => {
            const file = new File(['content'], 'test.pdf', { type: 'application/pdf' });
            const mockResponse = {
                data: {
                    filePath: '/path/to/file.pdf',
                    fileType: 'pdf'
                }
            };

            axios.post.mockResolvedValue(mockResponse);

            await uploadCV(file);

            expect(axios.post).toHaveBeenCalledWith(
                'http://localhost:3010/upload',
                expect.any(FormData),
                expect.any(Object)
            );
        });
    });
});
