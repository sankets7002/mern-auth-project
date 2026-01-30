import Navbar from "../components/Navbar"
import { RegisterForm } from "../components/RegisterForm"

const RegisterPage = () => {
  return (
    <div className="relative h-screen w-full flex items-center justify-center md:justify-end pt-28 overflow-hidden">

      <Navbar />

      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="login.png"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Right Section – SAME POSITION AS LOGIN */}
      <div className="w-full md:w-1/2 flex items-center justify-center h-[calc(100vh-7rem)]">
        <RegisterForm />
      </div>

    </div>
  )
}

export default RegisterPage
