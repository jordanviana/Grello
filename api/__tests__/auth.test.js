
const request = require('supertest');
const app = require('../server');
// Note: Você pode precisar do Mongoose e do Model aqui se for limpar o DB após os testes
// Ex: const User = require('../models/User');

// VAMOS TESTAR APENAS O HEALTH CHECK E CADASTRO INICIALMENTE
describe('API Health Check', () => {

    // Teste 1: Verifica se a API está de pé
    it('GET /api/status - deve retornar 200 para health check', async () => {
        const response = await request(app).get('/api/status');
        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('status', 'API rodando');
    });
});

describe('Testes da Rota de Autenticação /api/auth/register', () => {
    
    // Dados para um teste de sucesso (mude o email a cada execução, ou use um DB de teste!)
    const userData = {
        username: "teste_jest",
        email: `teste_jest_${Date.now()}@grello.com`, // Email único para não falhar
        password: "password123",
        confirmPassword: "password123"
    };

    // Teste 2: Cadastro com sucesso
    it('POST /api/auth/register - deve registrar um novo usuário e retornar um token', async () => {
        const response = await request(app)
            .post('/api/auth/register')
            .send(userData)
            .set('Accept', 'application/json');
            
        // Esperamos um status 201 (Created)
        expect(response.statusCode).toBe(201);
        expect(response.body).toHaveProperty('token'); // Verifica se o token JWT foi retornado
        expect(response.body).toHaveProperty('username', userData.username);
    });

    // Teste 3: Deve falhar ao cadastrar usuário sem senha
    it('POST /api/auth/register - deve falhar se faltar a senha', async () => {
        const invalidData = {
            username: 'invalido',
            email: 'invalido@teste.com',
            // password ausente
        };

        const response = await request(app)
            .post('/api/auth/register')
            .send(invalidData)
            .set('Accept', 'application/json');
            
        // Esperamos um status de erro (4xx ou 5xx)
        expect(response.statusCode).toBeGreaterThanOrEqual(400); 
        expect(response.body).toHaveProperty('message');
    });

    // IMPORTANTE: Para que este teste não afete seu DB principal, 
    // você deve configurar um DB de teste no Jest (usando outra MONGO_URI)
});