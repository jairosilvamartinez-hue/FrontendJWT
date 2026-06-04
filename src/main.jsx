import { createRoot } from 'react-dom/client'
import './index.css'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { AuthProvider } from './Context/AuthProvider'
import { RouterProvider } from '@tanstack/react-router'
import router from './routes.jsx'

// Crear el cliente de React Query
const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
    <QueryClientProvider client={queryClient}>
        <AuthProvider>
            <RouterProvider router={router} />
        </AuthProvider>
    </QueryClientProvider>
)