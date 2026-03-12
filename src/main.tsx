import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Button from './components/ui/button/Button.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Button backgroundColor={'#78796A'} color={'#000000'} title={'AAAAAAAAAA'} />
  </StrictMode>
)
