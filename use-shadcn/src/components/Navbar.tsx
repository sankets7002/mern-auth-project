import { Button } from "./ui/button"
import { ChevronDown } from "lucide-react"
import { useNavigate } from "react-router-dom"

const Navbar = () => {
  const navigate = useNavigate() 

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

            <Button
              variant="ghost"
              className="text-white hover:bg-white/10 flex items-center gap-1"
            >
              English <ChevronDown className="h-4 w-4" />
            </Button>

            {/* Sign In */}
            <div
              onClick={() => navigate("/")}
              className="group cursor-pointer"
            >
              <span>Sign In</span>
              <div className="h-0.5 w-4 bg-white mt-0.5 scale-x-0 group-hover:scale-x-100 transition origin-left" />
            </div>

            {/* Register */}
              <Button
              onClick={() => navigate("/register")}
              className="rounded-full px-8 bg-white text-black hover:bg-white/90 hover:shadow-lg transition-all duration-200"
            >
              Register
            </Button>


          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
