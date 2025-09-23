import { createBrowserRouter } from 'react-router-dom';
import { lazy } from 'react';
import ProtectedRoute from '@/component/ProtectedRoute';
import { RegisterForm } from '@/pages/RegisterForm';

const RootLayout = lazy(() => import('@/layouts/RootLayout'));
const Home = lazy(() => import('@/pages/Home'));
const Login = lazy(() => import('@/pages/Login'));
const ErrorPage = lazy(() => import('@/pages/ErrorPage'));
const Todos = lazy(() => import('@/pages/Todos'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: 'login', element: <Login /> },
      {
        path: 'todos',
        element: (
          <ProtectedRoute>
            <Todos />
          </ProtectedRoute>
        ),
      },
      {
        path: 'register',
        element: (
          <ProtectedRoute>
            <RegisterForm />
          </ProtectedRoute>
        ),
      }
    ],
  },
]);
