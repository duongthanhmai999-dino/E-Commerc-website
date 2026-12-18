import mongoose from 'mongoose';
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Vui lòng nhập họ tên'],
            trim: true,
        },
        email: {
            type: String,
            required: [true, 'Vui lòng nhập email'],
            unique: true, 
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: [true, 'Vui lòng nhập mật khẩu'],
        },
    },
    { timestamps: true } 
);

export const user = mongoose.model('User', userSchema);
