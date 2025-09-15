import express from "express";
import router from "./router.js";
import db from "./config/db.js";
import colors from "colors";
import swaggerUi from "swagger-ui-express";
import swaggerSpec, {swaggerUiOptions} from "./config/swagger.js";
import path from "path";
import cors ,{ CorsOptions } from "cors";
import morgan from "morgan";


export const connectDB = async () => {
  try {

    await db.authenticate();
    await db.sync();
    // console.log(colors.blue('Database connected successfully'));

  } catch (error) {
    // console.log(error);
    console.log(colors.red.bold('Hubo un error al conectar a la BD'), error);
  }
};

connectDB();

const server = express();

// [Permitir las conexiones]

const corsOptions : CorsOptions = {
  origin : function(origin, callback) {
    if(origin === process.env.FRONTEND_URL){
      callback(null, true)
    }else{
      callback(new Error('Error de CORS'))
    }
  }
}

server.use(cors(corsOptions))


// 

server.use(express.static(path.join(process.cwd(), "public")));

server.use(express.json());

server.use(morgan('dev'))

server.get('/api/health', async (req, res) => {
  try {
    // Verificar conexión a la base de datos
    await db.authenticate();
    
    res.status(200).json({
      status: "OK",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      database: "connected"
    });
  } catch (error) {
    res.status(500).json({
      status: "ERROR",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      database: "disconnected",
      error: error.message
    });
  }
});

server.use("/api/products", router);

server.get('/api/swagger.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
});

server.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));

export default server;
