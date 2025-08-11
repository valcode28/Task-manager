import { Route, Routes } from "react-router-dom"
import LoginForm from "../../features/auth/login"
import RegisterForm from "../../features/auth/register"
import NotFound from "../../pages/not-found"
import Dashboard from "../../features/dashboard"


const AppRouter = () => {
  return (
    <Routes>
        <Route path="/" element={<LoginForm/>}/>
        <Route path="/register" element={<RegisterForm/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="*" element={<NotFound/>}/>
    </Routes>
  )
}

export default AppRouter