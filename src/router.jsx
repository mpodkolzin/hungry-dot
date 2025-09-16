import { createBrowserRouter } from 'react-router-dom'
import { ROUTES } from './lib/constants'

// Pages
import LandingPage from './pages/LandingPage'
import AuthPage from './pages/AuthPage'
import NotFound from './pages/NotFound'

// Dashboard pages
import DashboardLayout from './components/layout/DashboardLayout'
import Overview from './pages/Dashboard/Overview'
import Simulations from './pages/Dashboard/Simulations'
import Library from './pages/Dashboard/Library'
import Settings from './pages/Dashboard/Settings'

// Auth guard
import AuthGuard from './components/auth/AuthGuard'
import AdminGuard from './components/auth/AdminGuard'
import AdminConsole from './pages/AdminConsole'
import ParticleSimulation from './pages/ParticleSimulation'
import SimpleParticleTest from './pages/SimpleParticleTest'
import Canvas2DParticles from './pages/Canvas2DParticles' 
import Babylon2DParticles from './pages/Babylon2DParticles'

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <LandingPage />,
    errorElement: <NotFound />
  },
  {
    path: ROUTES.AUTH,
    element: <AuthPage />
  },
  {
    path: ROUTES.ADMIN_CONSOLE,
    element: (
      <AdminGuard>
        <AdminConsole />
      </AdminGuard>
    )
  },
  {
    path: '/simulation',
    element: (
      <AuthGuard>
        <ParticleSimulation />
      </AuthGuard>
    )
  },
  {
    path: '/particles2d',
    element: (
      <AuthGuard>
        <Canvas2DParticles />
      </AuthGuard>
    )
  },
  {
    path: '/test',
    element: (
      <AuthGuard>
        <SimpleParticleTest />
      </AuthGuard>
    )
  },
  {
    path: '/babylon2d',
    element: (
      <AuthGuard>
        <Babylon2DParticles />
      </AuthGuard>
    )
  },
  {
    path: ROUTES.DASHBOARD,
    element: (
      <AuthGuard>
        <DashboardLayout />
      </AuthGuard>
    ),
    children: [
      {
        index: true,
        element: <Overview />
      },
      {
        path: 'simulations',
        element: <Babylon2DParticles />
      },
      {
        path: 'library',
        element: <Library />
      },
      {
        path: 'settings',
        element: <Settings />
      }
    ]
  },
  {
    path: ROUTES.NOT_FOUND,
    element: <NotFound />
  }
])