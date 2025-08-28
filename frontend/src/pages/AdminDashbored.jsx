import React from 'react'
import SideNav from '../components/SideNav'
import { Outlet } from 'react-router'

export default function AdminDashbored() {
  return (
    <>
    <div className="flex">
      <div className='side-nav' >
      <SideNav />
      </div>
      <div className="main-box">
        <Outlet />
      </div>
    </div>
    </>
  )
}
