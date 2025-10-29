import React from 'react'
import {Route,Routes} from 'react-router-dom'
import Login from '../components/SignupLogin/Login'
import LoginForgotPwd from '../components/SignupLogin/LoginForgotPwd'
import LoginPwdChange from '../components/SignupLogin/LoginPwdChange'
import LoginPwdChanged from '../components/SignupLogin/LoginPwdChanged'
const LoginPage = () => {
  return (
    <Routes>
        <Route path="" element={<Login/>}></Route>
        <Route path="forgot-password" element={<LoginForgotPwd/>}></Route>
        <Route path="loginpwdchange" element={<LoginPwdChange/>}></Route>
        <Route path="loginpwdchanged" element={<LoginPwdChanged/>}></Route>
    </Routes>
  )
}

export default LoginPage
