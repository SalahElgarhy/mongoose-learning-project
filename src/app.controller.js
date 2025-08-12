import connectDB from './DB/connection.js';

import userRouter from './modules/user/user.controller.js';
const bootstrap = async (app, express) => {
    //conection DB
    await connectDB();






    app.use(express.json());

    app.use("/users", userRouter);

};

export default bootstrap;
