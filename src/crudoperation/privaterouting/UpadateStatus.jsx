import React from 'react'
import { Navigate } from 'react-router-dom'

const UpadateStatus = ({children}) => {
    const token=JSON.parse(localStorage.getItem("jwt_token"))
  return token? <Navigate to="/dashboard" replace />:children
}

export default UpadateStatus
