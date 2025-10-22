import { Router } from 'express';
import express from 'express';
import path from 'path';
import swaggerUi from 'swagger-ui-express';

import ListPublicFilesController from '../app/Http/Controllers/ListPublicFilesController.js';
import swaggerGenerate from '../Core/SwaggerCore/swaggerGenerate.js';
import UserViewController from '../app/Http/Controllers/User/UserViewController.js';
import ViewProductController from '../app/Http/Controllers/Product/ViewProductController.js';

export default (function () {
    const router = Router();

    // ✅ Rota de usuários (opcional)
    router.get('/users', UserViewController);

    // ✅ Rota de produtos para renderizar EJS
    router.get('/products', ViewProductController);

    // ✅ Servir arquivos estáticos da pasta 'public'
    router.use(express.static(path.join(process.cwd(), 'resources/public')));

    // Rota raiz para listar arquivos públicos
    router.get('/', ListPublicFilesController);

    // Documentação Swagger
    router.use('/docs', swaggerUi.serve, swaggerGenerate);

    return router;
})();

