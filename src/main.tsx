import { createRoot } from 'react-dom/client'

import { AppProvider } from '@/providers/app-provider.tsx'
import App from './App.tsx'
import { Navbar } from './components/navbar.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <AppProvider>
    <Navbar />
    <App />
  </AppProvider>
)
