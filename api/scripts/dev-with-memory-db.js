const { MongoMemoryServer } = require('mongodb-memory-server');

async function start() {
    const mongo = await MongoMemoryServer.create();
    process.env.MONGO_URI = mongo.getUri();
    process.env.JWT_SECRET = process.env.JWT_SECRET || 'grello-dev-secret';
    process.env.PORT = process.env.PORT || '5000';
    process.env.NODE_ENV = 'development';

    console.log(`MongoDB em memória: ${process.env.MONGO_URI}`);

    require('../server');
}

start().catch((error) => {
    console.error('Falha ao iniciar ambiente de desenvolvimento:', error);
    process.exit(1);
});
