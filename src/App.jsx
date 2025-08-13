import './App.css'
import {BrowserRouter, Route, Router, Routes} from "react-router";
import Layout from "@/pages/Layout.jsx";
import MySchedulePage from "@/pages/MySchedule.jsx";
import LoginPage from "@/pages/Login.jsx";
import OTPConfirmationPage from "@/pages/OTPConfirmation.jsx";
import HomePage from "@/pages/HomePage.jsx";
import {MySchedule2} from "@/pages/MySchedule2.jsx";

function App() {
  console.log('app')

  return (
<>
  <BrowserRouter >
    <Routes>
        <Route path="login" element={<LoginPage />} />
        <Route path="otp-confirmation" element={<OTPConfirmationPage />} />
      {/* Layout wraps these child routes */}
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} /> {/* "/" */}
        <Route path="schedule" element={<MySchedulePage />} /> {/* "/" */}
        <Route path="schedule2" element={<MySchedule2 />} /> {/* "/" */}
        <Route path="responses" element={<div>responses</div>} />
        {/*<Route path="reports" element={<Reports />} />*/}
        {/*<Route path="*" element={<NotFound />} />*/}
      </Route>
    </Routes>
  </BrowserRouter>

</>
  )
}

export default App
