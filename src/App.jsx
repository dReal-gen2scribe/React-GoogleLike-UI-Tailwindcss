import Header from "./Header.jsx"
import Search from "./Search.jsx"
import Footer from "./Footer.jsx"

const App = () => {
  return (
    <div className="h-screen flex flex-col">
      <Header/>
      <Search/>
      <Footer/>
    </div>
  )
}

export default App