import './Auth.css';
import TopHeader from '../components/TopHeader';
import MainHeader from '../components/MainHeader';
import imgAuth from '../Public/image/imgAuth.png';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import axios from 'axios';
import httpRequest from '../services/httpRequest.js'





const Auth = () => {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(false);
    const [name,setname] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [notice, setNotice] = useState({text:'', type:''});
    // const HandleSignUp = async (e) => {
    //     try {
    //         e.preventDefault();
    //         const signUpData = {
    //             name: e.target.name.value,
    //             email: e.target.email.value,
    //             password: e.target.password.value,
    //         };
    //         const res = await httpRequest.post('/router/signup', signUpData);
    //         alert(res.data.message);
    //     } catch (error) {
    //         alert(error.response?.data?.message || 'Có lỗi xảy ra, vui lòng kiểm tra lại!');
    //           console.log("LỖI THẬT SỰ Ở ĐÂY:", error); 

    //     }

    // };
    const handlesignup = async () => {
        try{
        const res = await httpRequest.post('/router/signup', {name,
                email,
                password,});
          setNotice({text:res.data.message, type:'success'});
        } catch (error){
             setNotice({text: error.response?.data?.message || 'Có lỗi xảy ra, vui lòng kiểm tra lại!',
                type:'error'
});
        }
    }; 
    const HandleLogin = async () =>{
        try{
             setNotice({ text: '', type: '' });
            const res = await httpRequest.post('/router/login', {
                email,
                password,
            });
            localStorage.setItem('user', JSON.stringify(res.data.user));
            setEmail('');
            setPassword('');
            navigate('/');
        } catch(error){
             setNotice({
                text: error.response?.data?.message || 'Sai email hoặc mật khẩu!',
                type: 'error',
            });
        };
    };
    return (
        <>
            <TopHeader />
            <MainHeader />

            <div className="auth-wrap">
                <div className="auth-illustration">
                    <img src={imgAuth} alt="Shopping cart and phone" className="auth-illustration-img" />
                </div>

                <div className="auth-form-box">
                    <h1>Create an account</h1>
                    <p className="auth-subtitle">Enter your details below</p>

                    <form >
                        {!isLogin && (
                        <div className="auth-field">
                            <input type="text" onChange={(e)=> {setname(e.target.value)}} name="name" placeholder="Name" required />
                        </div>
                  )}
                      <div className="auth-field">
                            <input type="email" name="email" onChange={(e)=>{setEmail(e.target.value)}} placeholder="Email or Phone Number" required />
                        </div>
                        <div className="auth-field">
                            <input type="password"  name="password" onChange={(e)=>{setPassword(e.target.value)}} placeholder="Password" required />
                        </div> 
                  
                  
                 
                        {notice.type&& ( <div className={`auth-notice ${notice.type}`}>
                    {notice.text}
                </div>)}
                        <button type="button" onClick={isLogin? HandleLogin :  handlesignup }  className="auth-submit-btn">{isLogin? 'Log In': 'Sign Up'}</button>

                        <button type="button" className="auth-google-btn">
                            <svg width="20" height="20" viewBox="0 0 48 48">
                                <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l6-6C34.6 5.1 29.6 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21 21-9.4 21-21c0-1.2-.1-2.4-.4-3.5z" />
                                <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.9 18.9 13 24 13c3.1 0 5.8 1.1 8 3l6-6C34.6 5.1 29.6 3 24 3 16 3 9.1 7.6 6.3 14.7z" />
                                <path fill="#4CAF50" d="M24 45c5.5 0 10.4-2.1 14.1-5.5l-6.5-5.5c-2 1.5-4.6 2.5-7.6 2.5-5.3 0-9.7-3.4-11.3-8.1l-6.6 5.1C9 39.4 15.9 45 24 45z" />
                                <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4.1 5.6l6.5 5.5C39.7 37 43 31.4 43 24c0-1.2-.1-2.4-.4-3.5z" />
                            </svg>
                            {isLogin? 'Log In with Google': ' Sign up with Google' }
                        </button>
                    </form>

                    <p className="auth-switch-note">
                        {isLogin ? "Don't have an account? " : "Already have account? "}
                    <button onClick={()=>setIsLogin(!isLogin)}>{isLogin? 'Sign Up':'Log In '} </button>
                    </p>
                </div>
            </div>

            <Footer />
        </>
    )
}

export default Auth
