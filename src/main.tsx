import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Use01 from './use/use01.tsx'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <Use01 />
    </StrictMode>,
)
