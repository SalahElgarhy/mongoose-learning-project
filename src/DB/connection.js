import mongoose from 'mongoose';


const connectDB = async () => {
    
    await mongoose.connect('mongodb://127.0.0.1:27017')
        .then(() => { console.log('Connected to MongoDB'); })
        
        .catch((err) => {console.error('Error connecting to MongoDB:', err);});     

   
}

export default connectDB;