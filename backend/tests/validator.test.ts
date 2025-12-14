import { validateCandidateData } from '../src/application/validator';

describe('validateCandidateData', () => {
    describe('Validación exitosa', () => {
        it('debe pasar la validación con datos válidos mínimos', () => {
            const validData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            expect(() => validateCandidateData(validData)).not.toThrow();
        });

        it('debe pasar la validación con todos los campos opcionales', () => {
            const validData = {
                firstName: 'María',
                lastName: 'García',
                email: 'maria.garcia@example.com',
                phone: '612345678',
                address: 'Calle Principal 123'
            };

            expect(() => validateCandidateData(validData)).not.toThrow();
        });

        it('debe pasar la validación cuando se proporciona ID (modo edición)', () => {
            const dataWithId = {
                id: 1,
                firstName: 'Test',
                lastName: 'User'
            };

            expect(() => validateCandidateData(dataWithId)).not.toThrow();
        });
    });

    describe('Validación de nombre (firstName)', () => {
        it('debe lanzar error si firstName está vacío', () => {
            const invalidData = {
                firstName: '',
                lastName: 'Pérez',
                email: 'test@example.com'
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid name');
        });

        it('debe lanzar error si firstName es undefined', () => {
            const invalidData = {
                lastName: 'Pérez',
                email: 'test@example.com'
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid name');
        });

        it('debe lanzar error si firstName tiene menos de 2 caracteres', () => {
            const invalidData = {
                firstName: 'A',
                lastName: 'Pérez',
                email: 'test@example.com'
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid name');
        });

        it('debe lanzar error si firstName tiene más de 100 caracteres', () => {
            const invalidData = {
                firstName: 'A'.repeat(101),
                lastName: 'Pérez',
                email: 'test@example.com'
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid name');
        });

        it('debe lanzar error si firstName contiene caracteres especiales no permitidos', () => {
            const invalidData = {
                firstName: 'Juan123',
                lastName: 'Pérez',
                email: 'test@example.com'
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid name');
        });

        it('debe aceptar nombres con acentos y ñ', () => {
            const validData = {
                firstName: 'José María',
                lastName: 'Muñoz',
                email: 'test@example.com'
            };

            expect(() => validateCandidateData(validData)).not.toThrow();
        });
    });

    describe('Validación de apellido (lastName)', () => {
        it('debe lanzar error si lastName está vacío', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: '',
                email: 'test@example.com'
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid name');
        });

        it('debe lanzar error si lastName es undefined', () => {
            const invalidData = {
                firstName: 'Juan',
                email: 'test@example.com'
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid name');
        });

        it('debe lanzar error si lastName tiene menos de 2 caracteres', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'P',
                email: 'test@example.com'
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid name');
        });

        it('debe lanzar error si lastName tiene más de 100 caracteres', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'P'.repeat(101),
                email: 'test@example.com'
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid name');
        });
    });

    describe('Validación de email', () => {
        it('debe lanzar error si email está vacío', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: ''
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid email');
        });

        it('debe lanzar error si email es undefined', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez'
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid email');
        });

        it('debe lanzar error si email no tiene formato válido', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'email-invalido'
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid email');
        });

        it('debe lanzar error si email no tiene dominio', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@'
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid email');
        });

        it('debe aceptar email válido', () => {
            const validData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'juan.perez@example.com'
            };

            expect(() => validateCandidateData(validData)).not.toThrow();
        });
    });

    describe('Validación de teléfono', () => {
        it('debe aceptar teléfono válido que empiece con 6', () => {
            const validData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                phone: '612345678'
            };

            expect(() => validateCandidateData(validData)).not.toThrow();
        });

        it('debe aceptar teléfono válido que empiece con 7', () => {
            const validData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                phone: '712345678'
            };

            expect(() => validateCandidateData(validData)).not.toThrow();
        });

        it('debe aceptar teléfono válido que empiece con 9', () => {
            const validData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                phone: '912345678'
            };

            expect(() => validateCandidateData(validData)).not.toThrow();
        });

        it('debe lanzar error si teléfono no empieza con 6, 7 o 9', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                phone: '512345678'
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid phone');
        });

        it('debe lanzar error si teléfono no tiene 9 dígitos', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                phone: '61234567'
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid phone');
        });

        it('debe aceptar teléfono vacío (opcional)', () => {
            const validData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                phone: ''
            };

            expect(() => validateCandidateData(validData)).not.toThrow();
        });
    });

    describe('Validación de dirección', () => {
        it('debe lanzar error si dirección tiene más de 100 caracteres', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                address: 'A'.repeat(101)
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid address');
        });

        it('debe aceptar dirección válida con menos de 100 caracteres', () => {
            const validData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                address: 'Calle Principal 123'
            };

            expect(() => validateCandidateData(validData)).not.toThrow();
        });

        it('debe aceptar dirección vacía (opcional)', () => {
            const validData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                address: ''
            };

            expect(() => validateCandidateData(validData)).not.toThrow();
        });
    });

    describe('Validación de educación', () => {
        it('debe lanzar error si institución está vacía', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                educations: [{
                    institution: '',
                    title: 'Ingeniería',
                    startDate: '2020-01-01'
                }]
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid institution');
        });

        it('debe lanzar error si institución tiene más de 100 caracteres', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                educations: [{
                    institution: 'A'.repeat(101),
                    title: 'Ingeniería',
                    startDate: '2020-01-01'
                }]
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid institution');
        });

        it('debe lanzar error si título está vacío', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                educations: [{
                    institution: 'Universidad',
                    title: '',
                    startDate: '2020-01-01'
                }]
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid title');
        });

        it('debe lanzar error si título tiene más de 100 caracteres', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                educations: [{
                    institution: 'Universidad',
                    title: 'A'.repeat(101),
                    startDate: '2020-01-01'
                }]
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid title');
        });

        it('debe lanzar error si startDate no tiene formato válido', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                educations: [{
                    institution: 'Universidad',
                    title: 'Ingeniería',
                    startDate: '01-01-2020'
                }]
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid date');
        });

        it('debe lanzar error si endDate no tiene formato válido', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                educations: [{
                    institution: 'Universidad',
                    title: 'Ingeniería',
                    startDate: '2020-01-01',
                    endDate: '01-01-2024'
                }]
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid end date');
        });

        it('debe aceptar educación válida', () => {
            const validData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                educations: [{
                    institution: 'Universidad',
                    title: 'Ingeniería',
                    startDate: '2020-01-01',
                    endDate: '2024-01-01'
                }]
            };

            expect(() => validateCandidateData(validData)).not.toThrow();
        });

        it('debe aceptar educación sin endDate', () => {
            const validData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                educations: [{
                    institution: 'Universidad',
                    title: 'Ingeniería',
                    startDate: '2020-01-01'
                }]
            };

            expect(() => validateCandidateData(validData)).not.toThrow();
        });
    });

    describe('Validación de experiencia laboral', () => {
        it('debe lanzar error si empresa está vacía', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                workExperiences: [{
                    company: '',
                    position: 'Desarrollador',
                    startDate: '2020-01-01'
                }]
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid company');
        });

        it('debe lanzar error si empresa tiene más de 100 caracteres', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                workExperiences: [{
                    company: 'A'.repeat(101),
                    position: 'Desarrollador',
                    startDate: '2020-01-01'
                }]
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid company');
        });

        it('debe lanzar error si puesto está vacío', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                workExperiences: [{
                    company: 'Empresa',
                    position: '',
                    startDate: '2020-01-01'
                }]
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid position');
        });

        it('debe lanzar error si puesto tiene más de 100 caracteres', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                workExperiences: [{
                    company: 'Empresa',
                    position: 'A'.repeat(101),
                    startDate: '2020-01-01'
                }]
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid position');
        });

        it('debe lanzar error si descripción tiene más de 200 caracteres', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                workExperiences: [{
                    company: 'Empresa',
                    position: 'Desarrollador',
                    description: 'A'.repeat(201),
                    startDate: '2020-01-01'
                }]
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid description');
        });

        it('debe lanzar error si startDate no tiene formato válido', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                workExperiences: [{
                    company: 'Empresa',
                    position: 'Desarrollador',
                    startDate: '01-01-2020'
                }]
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid date');
        });

        it('debe aceptar experiencia laboral válida', () => {
            const validData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                workExperiences: [{
                    company: 'Empresa',
                    position: 'Desarrollador',
                    description: 'Desarrollo de aplicaciones',
                    startDate: '2020-01-01',
                    endDate: '2024-01-01'
                }]
            };

            expect(() => validateCandidateData(validData)).not.toThrow();
        });

        it('debe aceptar experiencia laboral sin descripción', () => {
            const validData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                workExperiences: [{
                    company: 'Empresa',
                    position: 'Desarrollador',
                    startDate: '2020-01-01'
                }]
            };

            expect(() => validateCandidateData(validData)).not.toThrow();
        });
    });

    describe('Validación de CV', () => {
        it('debe lanzar error si CV no es un objeto', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                cv: 'not-an-object'
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid CV data');
        });

        it('debe lanzar error si CV no tiene filePath', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                cv: {
                    fileType: 'pdf'
                }
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid CV data');
        });

        it('debe lanzar error si CV no tiene fileType', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                cv: {
                    filePath: '/path/to/file.pdf'
                }
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid CV data');
        });

        it('debe lanzar error si filePath no es string', () => {
            const invalidData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                cv: {
                    filePath: 123,
                    fileType: 'pdf'
                }
            };

            expect(() => validateCandidateData(invalidData)).toThrow('Invalid CV data');
        });

        it('debe aceptar CV válido', () => {
            const validData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                cv: {
                    filePath: '/path/to/file.pdf',
                    fileType: 'pdf'
                }
            };

            expect(() => validateCandidateData(validData)).not.toThrow();
        });

        it('debe aceptar objeto vacío como CV (no valida si está vacío)', () => {
            const validData = {
                firstName: 'Juan',
                lastName: 'Pérez',
                email: 'test@example.com',
                cv: {}
            };

            expect(() => validateCandidateData(validData)).not.toThrow();
        });
    });
});
