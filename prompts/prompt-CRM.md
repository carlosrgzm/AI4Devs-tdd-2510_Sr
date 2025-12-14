# Prompt: Suite de Tests Unitarios para Inserción de Candidatos

Debes actuar como un experto QA tester en Jest. Quiero que analices el proyecto y me propongas una suite de tests unitarios en Jest para la funcionalidad de insertar candidatos en base de datos.

## Contexto del Proyecto

Este es un proyecto CRM para gestión de candidatos con arquitectura separada en backend y frontend:

### Backend (TypeScript + Express + Prisma)
- **Estructura:**
  - `src/application/services/candidateService.ts` - Servicio principal que orquesta la inserción
  - `src/application/validator.ts` - Validaciones de datos del candidato
  - `src/domain/models/Candidate.ts` - Modelo de dominio con método `save()` que usa Prisma
  - `src/domain/models/Education.ts` - Modelo de educación
  - `src/domain/models/WorkExperience.ts` - Modelo de experiencia laboral
  - `src/domain/models/Resume.ts` - Modelo de CV/resumen
  - `src/presentation/controllers/candidateController.ts` - Controlador Express que maneja las peticiones HTTP

- **Flujo de inserción:**
  1. El controlador recibe la petición POST en `/candidates`
  2. Llama a `addCandidate()` del servicio de aplicación
  3. El servicio valida los datos con `validateCandidateData()`
  4. Crea una instancia del modelo `Candidate` con los datos
  5. Guarda el candidato usando `candidate.save()` (que usa Prisma)
  6. Si hay educaciones, experiencias o CV, los guarda por separado

- **Validaciones implementadas:**
  - Nombre y apellido: regex `/^[a-zA-ZñÑáéíóúÁÉÍÓÚ ]+$/`, longitud 2-100
  - Email: regex estándar de email
  - Teléfono: regex `/^(6|7|9)\d{8}$/` (opcional)
  - Dirección: máximo 100 caracteres (opcional)
  - Educación: institución (max 100), título (max 100), fechas en formato YYYY-MM-DD
  - Experiencia laboral: empresa (max 100), puesto (max 100), descripción (max 200), fechas
  - CV: objeto con `filePath` y `fileType`

- **Base de datos (Prisma Schema):**
  - Modelo `Candidate` con campos: id, firstName, lastName, email (único), phone, address
  - Relaciones: educations, workExperiences, resumes
  - Modelo `Education`: institution, title, startDate, endDate
  - Modelo `WorkExperience`: company, position, description, startDate, endDate
  - Modelo `Resume`: filePath, fileType, uploadDate

### Frontend (React + TypeScript)
- **Estructura:**
  - `src/components/AddCandidateForm.js` - Componente principal del formulario
  - `src/services/candidateService.js` - Servicio que hace llamadas HTTP al backend

- **Funcionalidad:**
  - Formulario con campos: firstName, lastName, email, phone, address
  - Secciones dinámicas para agregar/eliminar educaciones y experiencias laborales
  - Upload de CV mediante componente `FileUploader`
  - Formateo de fechas a formato YYYY-MM-DD antes de enviar
  - Manejo de estados de error y éxito
  - Envío de datos mediante `fetch` a `http://localhost:3010/candidates`

## Requisitos de los Tests

### Ubicación
Los tests deben generarse en las siguientes carpetas:
- **Backend:** `/backend/tests/`
- **Frontend:** `/frontend/tests/`

### Tecnologías
- **Backend:** Jest + ts-jest (ya configurado en package.json)
- **Frontend:** Jest + React Testing Library (ya configurado en package.json)

### Cobertura Esperada

#### Backend (`/backend/tests/`)
1. **Tests del Controlador (`candidateController.test.ts`):**
   - Test de inserción exitosa (status 201)
   - Test de manejo de errores de validación (status 400)
   - Test de manejo de errores desconocidos
   - Verificar que se llama correctamente al servicio `addCandidate`
   - Verificar formato de respuesta exitosa
   - Verificar formato de respuesta de error

2. **Tests del Servicio de Aplicación (`candidateService.test.ts`):**
   - Test de inserción exitosa con datos mínimos (solo campos obligatorios)
   - Test de inserción exitosa con todos los campos opcionales
   - Test de inserción con educaciones
   - Test de inserción con experiencias laborales
   - Test de inserción con CV
   - Test de inserción con todos los datos completos
   - Test de validación fallida (debe propagar el error)
   - Test de error de email duplicado (código P2002 de Prisma)
   - Test de error de conexión a base de datos
   - Verificar que se crean correctamente las instancias de modelos relacionados

3. **Tests del Validador (`validator.test.ts`):**
   - Test de validación exitosa con datos válidos
   - Test de nombre inválido (caracteres especiales, longitud)
   - Test de apellido inválido
   - Test de email inválido (formato incorrecto)
   - Test de teléfono inválido (formato incorrecto, números no válidos)
   - Test de dirección demasiado larga
   - Test de educación inválida (institución, título, fechas)
   - Test de experiencia laboral inválida (empresa, puesto, descripción, fechas)
   - Test de CV inválido (estructura incorrecta)
   - Test de validación cuando se proporciona ID (modo edición, debe pasar)

4. **Tests del Modelo Candidate (`Candidate.test.ts`):**
   - Test de creación de instancia con datos básicos
   - Test de creación con educaciones, experiencias y resumes
   - Test de método `save()` para nuevo candidato (creación)
   - Test de método `save()` para candidato existente (actualización)
   - Test de manejo de errores de Prisma (P2025, conexión)
   - Verificar estructura de datos enviada a Prisma

#### Frontend (`/frontend/tests/`)
1. **Tests del Componente AddCandidateForm (`AddCandidateForm.test.js`):**
   - Test de renderizado inicial del formulario
   - Test de renderizado de todos los campos del formulario
   - Test de cambio de valores en campos de texto
   - Test de validación de campos requeridos
   - Test de agregar sección de educación
   - Test de eliminar sección de educación
   - Test de agregar sección de experiencia laboral
   - Test de eliminar sección de experiencia laboral
   - Test de cambio de fechas en educaciones
   - Test de cambio de fechas en experiencias
   - Test de upload de CV
   - Test de envío exitoso del formulario (mock de fetch)
   - Test de manejo de error 400 (datos inválidos)
   - Test de manejo de error 500 (error del servidor)
   - Test de mensaje de éxito después de inserción exitosa
   - Test de mensaje de error después de fallo
   - Test de formateo de fechas antes de enviar (YYYY-MM-DD)
   - Test de limpieza del formulario después de éxito (si aplica)

2. **Tests del Servicio candidateService (`candidateService.test.js`):**
   - Test de `sendCandidateData()` con datos válidos
   - Test de `sendCandidateData()` con error de red
   - Test de `sendCandidateData()` con error del servidor
   - Test de `uploadCV()` con archivo válido
   - Test de `uploadCV()` con error de subida
   - Verificar que se hace POST a la URL correcta
   - Verificar headers correctos en las peticiones

### Mocking de Base de Datos

**IMPORTANTE:** Aunque para esta sesión no es necesario implementar los mocks de Prisma, debes tener en cuenta que cuando las pruebas unitarias requieren interacción con base de datos, lo ideal es mockearla para no alterar los datos reales.

Para este caso concreto, puedes encontrar más información sobre cómo mockear Prisma Client en la documentación oficial:
- **Documentación de Prisma sobre Testing:** https://www.prisma.io/blog/testing-series-1-8eRB5p0Y8o#mock-prisma-client

En los tests que requieran interacción con Prisma (como los del modelo `Candidate` y del servicio `candidateService`), deberás:
- Mockear `PrismaClient` y sus métodos (`create`, `update`, `findUnique`)
- Simular respuestas exitosas y errores
- Verificar que se llaman los métodos correctos con los parámetros esperados

### Estructura de Archivos Esperada

```
backend/
  tests/
    candidateController.test.ts
    candidateService.test.ts
    validator.test.ts
    Candidate.test.ts
    __mocks__/
      prisma.ts (opcional, para mocks compartidos)

frontend/
  tests/
    AddCandidateForm.test.js
    candidateService.test.js
```

## Instrucciones Adicionales

1. **Aislamiento:** Cada test debe ser independiente y no depender de otros tests
2. **Nombres descriptivos:** Usa nombres de test que describan claramente qué se está probando
3. **Arrange-Act-Assert:** Sigue el patrón AAA en la estructura de los tests
4. **Cobertura de casos límite:** Incluye tests para casos límite y edge cases
5. **Mocks apropiados:** Usa mocks para dependencias externas (fetch, axios, Prisma)
6. **Assertions claras:** Usa assertions específicas y mensajes de error descriptivos
7. **Setup y Teardown:** Usa `beforeEach` y `afterEach` cuando sea necesario para limpiar estado

## Objetivo Final

Al finalizar, deberías tener una suite completa de tests unitarios que:
- Cubra todos los casos de uso de inserción de candidatos
- Valide tanto el flujo exitoso como los casos de error
- Sea mantenible y fácil de entender
- Siga las mejores prácticas de testing en Jest
- Esté lista para ejecutarse con `npm test` en ambos proyectos
