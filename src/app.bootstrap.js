 import express from 'express';
 import { UserModel } from './DB/model/index.js';
import { PORT } from '../config/config.service.js';
import { userRouter} from './modules/index.js';
import { connectDB } from './DB/connection.db.js';
async function bootstrap() {
const app = express();
const port = 3000;
await connectDB();
// await UserModel.sync({ alter: true ,force:false , match:/^test_*/});
app.use(express.json());
app.use('/user', userRouter)


app.use((error, req, res, next) => {
 const status = error.statusCode || error.status || 500;

  return res.status(status).json({
    message:
      status === 500
        ? 'Something went wrong on the server'
        : error.message,
    stack: process.env.NODE_ENV === 'development'
      ? error.stack
      : undefined
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
} 
export default bootstrap;