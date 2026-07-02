
import { BrowserRouter, Route, Routes } from "react-router-dom"
import ServerError from "./components/ServerError"
import { CustomersProvider } from "./contexts/CustomersContext"
import { DvdsProvider } from "./contexts/DvdsContext"
import { RentalsProvider } from "./contexts/RentalsContext"
import DefaultLayout from './layouts/DefaultLayout'
import Customers from "./pages/Customers"
import DVDs from "./pages/DVDs"
import Rentals from "./pages/Rentals"

function App() {

  return (
    <>
      <RentalsProvider>
        <CustomersProvider>
          <DvdsProvider>
            <BrowserRouter>
              <Routes>
                <Route element={<DefaultLayout />}>
                  <Route path="/" element={<DVDs />}></Route>
                  <Route path="/customers" element={<Customers />}></Route>
                  <Route path="/rentals" element={<Rentals />}></Route>
                  <Route path="*" element={<ServerError error={"The page you are looking for doesn't exist! 404"} />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </DvdsProvider>
        </CustomersProvider>
      </RentalsProvider>
    </>
  )
}

export default App