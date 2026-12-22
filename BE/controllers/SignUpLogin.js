import {user} from '../models/SignUpLogin.js';
import bcrypt from 'bcryptjs';
export const SignUp = async (req, res) => {
    try {

        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng điền đầy đủ họ tên, email và mật khẩu!',
            })
        };
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                success: false,
                message: 'Mật khẩu phải từ 6 ký tự, gồm ít nhất 1 chữ hoa, 1 chữ thường và 1 chữ số!',
            });
        };
        const hashedPassword = await bcrypt.hash(password, 10);
        const ExistingUser = await user.findOne({ email });
        if (ExistingUser) {
            return res.status(400).json({
                success: false,
                message: 'Email này đã được đăng ký, vui lòng dùng email khác!',
            });
        }
        const NewUser = await user.create({ name, email, password });
        return res.status(201).json({
            success: true,
            message: 'Đăng ký tài khoản thành công!',
            user: {
                id: NewUser._id,
                name: NewUser.name,
                email: NewUser.email,
                password: hashedPassword
            },
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Lỗi server: ' + error.message,
        });


    };
};
export const Login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng nhập email và mật khẩu!',
            });
        };
        const User = await User.findOne({ email });
        if (!User) {
            return res.status(400).json({
                success: false,
                message: 'Không tìm thấy tài khoản!',
            })
        }
        const isMatch = await bcrypt.compare(password, User.password);
        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: 'Sai mật khẩu!',
            });
        }
        //     if (User.password !== password) {
        //     return res.status(400).json({
        //         success: false,
        //         message: 'Sai mật khẩu!',
        //     });
        // }
    } catch(error) {
        console.log('Lỗi tại authController:', error.message); // In ra khung đen Terminal để bạn nhìn
    return res.status(500).json({
        success: false,
        message: 'Lỗi hệ thống, vui lòng thử lại sau!',
    });
     }
}