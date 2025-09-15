import swaggerJSDoc from "swagger-jsdoc";
import { SwaggerUiOptions } from "swagger-ui-express";


const options: swaggerJSDoc.Options = {
    definition: {
        openapi: "3.0.2",
        tags: [
            {
                name: 'Products',
                description: 'API operations related to products'
            }
        ],
        info: {
            title: 'REST API Node.js / Express / TypeScript',
            version: "1.0.0",
            description: "API Docs for Products"
        },
        servers: [
            {
                url: "http://localhost:4000",
                description: "Development server"
            }
        ]
    },
    apis: ['./src/router.ts']
};

const swaggerSpec = swaggerJSDoc(options);

const swaggerUiOptions : SwaggerUiOptions = {
    customCss: `
        .topbar-wrapper .link {
            content: url('/logo.png');
            height: auto;
            width: auto;
        }
    `
}
export default swaggerSpec;

export {
    swaggerUiOptions
}