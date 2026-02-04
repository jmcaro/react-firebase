import { Route, Routes } from "react-router"
import RootLayout from "./layouts/root.layout"
import AdminLayout from "./layouts/admin.layout"
import AuthLayout from "./layouts/auth.layout"
import PublicLayout from "./layouts/public.layout"
import DashboardPage from "./pages/admin/dashboard.page"
import ChatPage from "./pages/admin/chat.page"
import ProfilePage from "./pages/admin/profile.page"
import LoginPage from "./pages/auth/login.page"
import RegisterPage from "./pages/auth/register.page"
import HomePage from "./pages/public/home.page"
import NotFoundPage from "./pages/public/not-found.page"
import TaskPage from "./pages/admin/task.page"


const App = () => {

  return (
    <Routes>
      <Route element={<RootLayout/>}>
        <Route path="admin" element={<AdminLayout/>}>
          <Route index element={<DashboardPage/>}/>
          <Route path="chat" element={<ChatPage/>} />
          <Route path="profile" element={<ProfilePage/>} />
          <Route path="tasks" element={<TaskPage/>} />

        </Route>
        <Route path="auth" element={<AuthLayout/>}>
          <Route path="login" element={<LoginPage/>} />
          <Route path="register" element={<RegisterPage/>} />

        </Route>
        <Route element={<PublicLayout/>}>
          <Route index element={<HomePage/>}/>
          <Route path="not-found" element={<NotFoundPage/>} />

        </Route>

      </Route>
    </Routes>
  )
}
export default App