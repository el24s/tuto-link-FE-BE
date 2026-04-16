import "./MainLayout.css"
import { Outlet, useLoaderData } from "react-router-dom"
import Footer from "/src/components/ui/Footer"
import  Header  from "/src/components/ui/Header"

export default function MainLayout() {
  const { user } = useLoaderData()
  return (
    <div className="site-wrapper">
      <Header user={user}/>
      <main>
        <Outlet/>
      </main>
      <Footer />
    </div>
  )
}


// probleme axios -> fetch reg