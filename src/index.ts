import { sequelize } from './models/db';
import { app } from "./routes/index"


const PORT = process.env.PORT || 3000


sequelize.sync({ alter: true }).then(() => {
    console.log('dataBase synced')

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });  
    
}).catch((err) => {
    console.error('Error syncing database:', err)
});
