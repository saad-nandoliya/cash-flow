import React from 'react';
import MainAr from "./routes/index"
import MainAmr from "./routes/memberdashboard/index"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BorrowProvider } from './context/BorrowProvider';
import { FundProvider } from './context/FundProvider';
import { SearchProvider } from './context/SearchProvider';


const App = () => {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        toastStyle={{
          fontSize: "14px",
          fontWeight: "500",
          backgroundColor: "#5D6DFD",
          color: "#fff",
          borderRadius: "10px",
          boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
        }}
      />
      <BorrowProvider>
        <FundProvider>
          <SearchProvider>
            <MainAr />
            <MainAmr />
          </SearchProvider>
        </FundProvider>
      </BorrowProvider>

    </>
  );
};

export default App;