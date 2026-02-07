import './App.css'
import Header from './components/Header'
import Banners from './components/Banners'

function App() {
  return (
    <>
      {/* full body */}
      <div className='h-screen bg-orange-100'>
      <Header/>
        {/* header */}
        

        {/* main content */}
        <main className='h-screen  bg-zinc-00 border-2 border-red-600 mt-4'>
        {/* banner */}
       <Banners />

        </main>
        <footer className='h-1/4  bg-red-800 border border-pink-800'>
          
        </footer>
      </div>
        
    </>
  )
}

export default App
