import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_CONNECTIONSTRING);
        console.log("Ket noi mongodb thanh cong");
    }
    catch (error) {
        console.error("Loi khi ket noi mongodb", error);
        process.exit(1);
    }
}