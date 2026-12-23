import swaggerJsdoc from 'swagger-jsdoc';

const options = {
    definition: {
        
        openapi: '3.0.0',
        info: {
            title: 'Personal Finance Tracker API',
            version: '1.0.0',
            description: 'API documentation for the Personal Finance Tracker'
        },
        
       components: {
    securitySchemes: {
        bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT'
        }
    }
},


        servers: [
            {
                url: 'http://localhost:5000',
                description: 'Local development server'
            }
        ]
    },
    apis: ['./routes/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;