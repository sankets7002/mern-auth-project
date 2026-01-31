import { Button } from "./ui/button"
import { ChevronDown } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"


const Navbar = () => {
  const navigate = useNavigate() 
  const { isAuthenticated, logout } = useAuth()


  return (
    <header className="fixed top-0 left-0 w-full z-30">
      {/* Blur background */}
      <div className="absolute inset-x-0 top-0 h-[70%] bg-gradient-to-b from-black/50 via-black/30 to-transparent backdrop-blur-sm" />

      <div className="relative px-10 py-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto text-white">

          {/* LEFT */}
          <nav className="flex gap-8 text-sm font-medium">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Blog</a>
            <a href="#">Pages</a>
            <a href="#">Contact</a>
          </nav>

          {/* RIGHT */}
          <div className="flex items-center gap-6 text-sm font-medium">

            {!isAuthenticated ? (
  <>
    <div onClick={() => navigate("/")} className="cursor-pointer">
      Sign In
    </div>

    <Button onClick={() => navigate("/register")}>
      Register
    </Button>
  </>
) : (
  <Button
    onClick={() => {
      logout()
      navigate("/")
    }}
    className="bg-red-500 text-white"
  >
    Logout
  </Button>
)}



          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
