import React from 'react'
import { Outlet } from 'react-router-dom'

export const HeaderComponnet = () => {
  return (
    <div>
        <h1>HEADER</h1>
        <Outlet/>
    </div>
  )
}
