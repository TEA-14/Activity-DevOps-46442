const chai = require('chai');
const chaiHttp = require('chai-http');
const { app, server, catalog } = require('../app');
const expect = chai.expect;

chai.use(chaiHttp);

describe('Catalog Service API', () => {
    after(() => {
        server.close(); // Close server after tests
    });

    it('should get all books at /books', (done) => {
        chai.request(app)
            .get('/books')
            .end((err, res) => {
                expect(res).to.have.status(200);
                expect(res.body).to.be.an('array');
                expect(res.body.length).to.equal(2); // From pre-populated data
                done();
            });
    });

    it('should get a single book by ID at /books/:id', (done) => {
        chai.request(app)
            .get('/books/1')
            .end((err, res) => {
                expect(res).to.have.status(200);
                expect(res.body).to.be.an('object');
                expect(res.body).to.have.property('title', 'The Hobbit');
                done();
            });
    });
    
    it('should return 404 for a non-existent book ID', (done) => {
        chai.request(app)
            .get('/books/99')
            .end((err, res) => {
                expect(res).to.have.status(404);
                done();
            });
    });

    it('should add a new book at /books', (done) => {
        const newBook = { title: '1984', author: 'George Orwell', price: 12.99 };
        chai.request(app)
            .post('/books')
            .send(newBook)
            .end((err, res) => {
                expect(res).to.have.status(201);
                expect(res.body).to.have.property('id', '3'); // Since 2 books already exist
                expect(res.body).to.have.property('title', '1984');
                expect(catalog.size).to.equal(3); // Check in-memory store
                done();
            });
    });
});