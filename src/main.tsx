import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from './components/layouts/MainLayout.tsx'
import { Provider } from 'react-redux'
import ReduxStore from './redux/store.tsx'
import Splash from './app/Splash.tsx'
import Home from './app/Home.tsx'
import Error from './app/Error.tsx'
import Refer from './app/Refer.tsx'
import { Toaster } from 'react-hot-toast'
import Login from './admin/Login.tsx'
import AdminLayout from './components/layouts/AdminLayout.tsx'
import AdminProtector from './utils/AdminProtector.tsx'
import UserManagement from './admin/UserManagement.tsx'
import TaskManagement from './admin/TaskManagement.tsx'
import Task from './app/Task.tsx'
import RouteProtector from './utils/RouteProtector.tsx'
import { TonConnectUIProvider } from '@tonconnect/ui-react'
import Wallet from './app/Wallet.tsx'


const route = createBrowserRouter([
  {
    path: '/splash',
    element: <Splash />,
    errorElement: <Error />
  }, {
    path: '/auth/0/admin',
    element: <AdminLayout />,
    children: [
      {
        path: 'login',
        element: <Login />
      }, {
        index: true,
        // element: <AdminProtector><Dashboard /></AdminProtector>
        element: <AdminProtector><UserManagement /></AdminProtector>
      },
      {
        path: 'task',
        element: <TaskManagement />
      }
    ]
  },
  {
    path: '/',
    errorElement: <Error />,
    element: <RouteProtector><MainLayout /></RouteProtector>,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        index: true,
        element: <Home />
      },
      {
        path: 'refer',
        element: <Refer />,
      },
      {
        path: '/task',
        element: <Task />
      },
      {
        path: '/wallet',
        element: <Wallet />
      }
    ]
  }
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <TonConnectUIProvider
      actionsConfiguration={{
        twaReturnUrl: 'https://t.me/Mrwilson_bot'
      }}
      manifestUrl="https://api.eqcoin.cc/manifest">
      <div className="bg-[#061509]" data-theme="dark">
        <Provider store={ReduxStore}>
          <RouterProvider router={route} />
          <Toaster />
        </Provider>
      </div>
    </TonConnectUIProvider>
  </React.StrictMode>,
)
