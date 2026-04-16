import { useState } from "react"
import { Route, createBrowserRouter,createRoutesFromElements, RouterProvider } from "react-router-dom"
// // PAGES
import {
  Home,
  Login,
  Register,
  About,
  Vans,
  VanDetail,
  Income,
  Reviews,
  Dashboard,
  NotFound
} from "./pages"

// Components
// import Header from "./components/ui/Header"
// import Footer from "./components/ui/Footer"
import MainLayout from "./layouts/MainLayout/MainLayout"
import HostLayout from "./layouts/HostLayout/HostLayout"

import { loginAction } from "./actions/login.action"
import loginLoader from "./loaders/login.loader"
import vansLoader from "./loaders/vans.loader"
import vansDetailLoader from "./loaders/van-detail.loader"
import logoutAction from "./actions/logout.action"
import { hostDashboardLoader } from "./loaders/host-dashboard.loader"
import mainLayoutLoader from "./loaders/main-layout.loader"
import { authLoader } from "./loaders/auth.loader"

function App() {

  const router = createBrowserRouter(createRoutesFromElements(
    <Route path="/" 
      element={<MainLayout/>} 
      loader={mainLayoutLoader}
    >
      <Route index element={<Home />}  />
      <Route path="login" element={<Login />} action={loginAction} loader={loginLoader}/>
      <Route path="logout" action={logoutAction}/>
      <Route path="register" element={<Register />}/>
      <Route path="about" element={<About />} />
      <Route path="vans" element={<Vans />} loader={vansLoader}/>
      <Route path="vans/:id" element={<VanDetail />}loader={vansDetailLoader}/>

      <Route
      path="/logout"
      action={logoutAction}/>

      <Route path="/host" element={<HostLayout />}>
        <Route 
          index 
          element={<Dashboard />}
          loader={hostDashboardLoader}
        />

        <Route 
          path="income" 
          element={<Income />}
          loader={authLoader}
        />

        <Route 
          path="reviews" 
          element={<Reviews />}
          loader={authLoader}
        />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Route >
  ))

  return <RouterProvider router={router} />
}
export default App


















// import { useState } from "react"
// import { Route, BrowserRouter, Routes } from "react-router-dom"

// // PAGES
// import {
//   Home,
//   Login,
//   Register,
//   About,
//   Vans,
//   VanDetail,
//   Income,
//   Reviews,
//   Dashboard,
//   NotFound
// } from "./pages"


// Components
// import Header from "./components/ui/Header"
// import Footer from "./components/ui/Footer"

// // Mock data
// import { vansData, usersData } from "./assets/mock-data"

// function App() {
//   const [user] = useState(usersData[0])
//   const [vans] = useState(vansData)
//   const hostVans = vans.filter(van => van.hostId === user.id)

//   return (
//     <BrowserRouter>
//       <div className="site-wrapper">
//         <Header user={user} />
//         <main>
//           <Routes>
//             {/* ROUTE HOME */}
//             <Route path="/" element={<Home />} />

//             {/* ROUTE LOGIN */}
//             <Route path="/login" element={<Login />} />

//             {/* ROUTE REGISTER */}
//             <Route path="/register" element={<Register />} />

//             {/* ROUTE ABOUT */}
//             <Route path="/about" element={<About />} />

//             {/* ROUTE VANS */}
//             <Route path="/vans" element={<Vans vans={vans} />} />

//             {/* ROUTE VAN DETAIL */}
//             <Route path="/vans/:id" element={<VanDetail />} />

//             {/* ROUTE HOST DASHBOARD */}
//             <Route
//               path="/host/dashboard"
//               element={<Dashboard hostVans={hostVans} user={user} />}
//             />

//             {/* ROUTE HOST INCOME */}
//             <Route path="/host/income" element={<Income />} />

//             {/* ROUTE HOST REVIEWS */}
//             <Route path="/host/reviews" element={<Reviews />} />

//             {/* ROUTE PAR DÉFAUT (SI AUCUNE ROUTE NE CORRESPOND) */}
//             <Route path="*" element={<NotFound />} />
//           </Routes>
//         </main>
//         <Footer />
//       </div>
//     </BrowserRouter>
//   )
// }
// export default App
