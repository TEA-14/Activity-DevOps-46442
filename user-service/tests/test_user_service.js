const chai = require('chai');
const chaiHttp = require('chai-http');
const { app, server, users } = require('../app');
const expect = chai.expect;

chai.use(chaiHttp);

describe('User Service API', () => {
    beforeEach(() => { users.length = 0; });
    after(() => { server.close(); });

    it('should register a new user at /register', (done) => {
        chai.request(app)
            .post('/register')
            .send({ username: 'testuser', password: 'password123' })
            .end((err, res) => {
                expect(res).to.have.status(201);
                expect(res.body).to.have.property('username', 'testuser');
                done();
            });
    });

    it('should log in an existing user at /login', (done) => {
        users.push({ id: 1, username: 'testuser', password: 'password123' });
        chai.request(app)
            .post('/login')
            .send({ username: 'testuser', password: 'password123' })
            .end((err, res) => {
                expect(res).to.have.status(200);
                expect(res.body).to.have.property('token', 'fake-jwt-token');
                done();
            });
    });
});