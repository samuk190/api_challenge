
import express, {Application,Request,Response} from 'express';

const app: Application = express();

app.get('/',(req: Request,res: Response) => {
    res.send("Its working");
})


// app.use('tasks','taskRoutes');

export default app;