import React from 'react'
import SideNav from '../components/SideNav'
import SideNavUser from '../components/SideNavUser'
import { Outlet } from 'react-router'

export default function Dashbored() {
  return (
    <>
    <div className='flex'>
      <div className='side-nav' >
      <SideNavUser/>
      </div>
      <main className="main-box">
      <Outlet/>
      </main>
    </div>

    </>
  )
}
