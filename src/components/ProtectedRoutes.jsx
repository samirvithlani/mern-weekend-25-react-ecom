import React, { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

const ProtectedRoutes = ({children,roles}) => {
    console.log(roles)
    const [isLoaggedin, setisLoaggedin] = useState(true)
    const [isLaoding, setisLaoding] = useState(false)
    const [role, setrole] = useState("admin")
    const location = useLocation()

    if(isLaoding) return <h1>Loading.....</h1>
    if(!isLoaggedin){
        return <Navigate to ="/login" state={{from:location}} replace></Navigate>
    }
    if(roles && !roles.includes(role)){
        return <Navigate to="/login" replace/>
    }
    


  return children
}
export default ProtectedRoutes
