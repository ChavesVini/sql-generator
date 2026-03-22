import './App.css'
import { Slide, ToastContainer } from "react-toastify";
import UploadSampleTable from './pages/uploadSampleTable/pageUploadSampleTable'
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <>
      <ToastContainer 
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable={false}
        pauseOnHover
        theme="dark"
        transition={Slide}
      />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<UploadSampleTable />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App