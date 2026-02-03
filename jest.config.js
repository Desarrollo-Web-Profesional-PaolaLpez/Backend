export default {
  // Indica que estamos probando código de Node.js
  testEnvironment: 'node',

  // Directorio donde estarán los tests
  roots: ['<rootDir>/src'],

  // Archivos de test permitidos
  testMatch: ['**/*.test.js', '**/*.spec.js'],

  // Soporte para ES Modules (Node moderno)
  transform: {},

  // Ejecuta una sola vez antes de todos los tests
  globalSetup: '<rootDir>/src/test/globalSetup.js',

  // Ejecuta una sola vez después de todos los tests
  globalTeardown: '<rootDir>/src/test/globalTeardown.js',

  // Limpia mocks entre tests
  clearMocks: true,

  // Muestra información detallada al ejecutar tests
  verbose: true,

  // Extensiones que Jest reconoce
  moduleFileExtensions: ['js', 'json'],
}
