import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import React from "react"

type Props = {
  children?: React.ReactNode
}

const ProtectedRoute = ({ children }: Props) => {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}

export default ProtectedRoute
