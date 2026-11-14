import React from 'react'
import { Outlet } from 'react-router'

function ServiceLayout() {
      return (
            <div>
                  <p>Service Layout</p>
                  <Outlet/>
            </div>
      )
  }

export default ServiceLayout
