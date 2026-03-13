import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Button from './components/ui/Button/Button.tsx'
import SearchInput from './components/ui/SearchInput/Select.tsx'
import Table from './components/ui/Table/Table.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Table
      columns={[
        {
          header: "User",
          accessor: "user",
        },
        {
          header: "Age",
          accessor: "age",
        },
        {
          header: "Status",
          accessor: "status",
        },
      ]}
      data={[
        {
          user: "as",
          age: "sad",
          status: "As",
        },
      ]}
    />
  </StrictMode>
)
