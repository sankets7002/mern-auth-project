import { useState } from "react"
import axios from "axios" 
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { useNavigate } from "react-router-dom"

export const RegisterForm = () => {
  const navigate = useNavigate()
  const [name, setName] = useState<string>("")
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>("")
const handleRegister = async () => {

  setError("")

  if (!name || !email || !password) {
    setError("Name, email, and password are required")
    return
  }

  setLoading(true)

    try {
await axios.post("http://localhost:5000/api/auth/register", {
  name,
  email,
  password,
})


      alert("Registered successfully ✅")

    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed")
    }

    setLoading(false)
  }

  return (
    <div className="w-full max-w-md bg-white/15 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 space-y-6">
      <div className="text-center text-white">
        <p className="text-3xl font-extrabold">Hello!</p>
        <p className="text-3xl font-extrabold">Welcome Back</p>
      </div>

      <div className="space-y-4">
        <Input
          type="name"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="h-12 rounded-xl bg-white/90"
        />
        <Input
          type="email"
          placeholder="Email ID"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-12 rounded-xl bg-white/90"
        />

        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="h-12 rounded-xl bg-white/90"
        />

        {error && (
          <p className="text-sm text-red-400 text-center">{error}</p>
        )}

        <Button
          onClick={handleRegister}
          disabled={loading}
          className="w-full h-12 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold"
        >
          {loading ? "Creating..." : "Create Account"}
        </Button>
      </div>

      <div className="text-center text-sm text-gray-300">
        Or continue with
      </div>

      <div className="flex gap-3 justify-center">
        <Button variant="outline">Google</Button>
        <Button variant="outline">Apple</Button>
        <Button variant="outline">Facebook</Button>
      </div>

      <div className="text-center text-sm text-gray-300">
        Don’t have an account?
        <span 
        onClick={() => navigate("/")}
        className="text-white ml-1 cursor-pointer">
            Sign In
        </span>
      </div>
    </div>
  )
}

